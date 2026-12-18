import { isAuthenticated, jsonResponse } from './_auth.js';

async function ensureTable(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS site_views (
       day_key TEXT NOT NULL,
       path TEXT NOT NULL,
       views INTEGER DEFAULT 0,
       PRIMARY KEY (day_key, path)
     )`
  ).run();
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jsonResponse({ ok: false }, 200);
  let path = '/';
  try {
    const body = await request.json();
    path = String(body?.path || '/').slice(0, 120);
  } catch (_) {}
  if (path.startsWith('/admin') || path.startsWith('/api')) {
    return jsonResponse({ ok: true, skipped: true }, 200);
  }
  const dayKey = new Date().toISOString().slice(0, 10);
  try {
    await ensureTable(env);
    await env.DB.prepare(
      `INSERT INTO site_views (day_key, path, views)
       VALUES (?, ?, 1)
       ON CONFLICT(day_key, path)
       DO UPDATE SET views = views + 1`
    )
      .bind(dayKey, path)
      .run();
    return jsonResponse({ ok: true }, 200);
  } catch (_) {
    return jsonResponse({ ok: false }, 200);
  }
}

export async function onRequestGet({ request, env }) {
  if (!(await isAuthenticated(request, env))) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) not configured.' }, 500);
  }

  try {
    await ensureTable(env);
    const todayKey = new Date().toISOString().slice(0, 10);

    const [totalRow, todayRow, dailyRes, topRes] = await Promise.all([
      env.DB.prepare('SELECT COALESCE(SUM(views), 0) AS total FROM site_views').first(),
      env.DB.prepare('SELECT COALESCE(SUM(views), 0) AS today FROM site_views WHERE day_key = ?')
        .bind(todayKey)
        .first(),
      env.DB.prepare(
        `SELECT day_key, SUM(views) AS views
         FROM site_views
         GROUP BY day_key
         ORDER BY day_key DESC
         LIMIT 7`
      ).all(),
      env.DB.prepare(
        `SELECT path, SUM(views) AS views
         FROM site_views
         GROUP BY path
         ORDER BY views DESC
         LIMIT 6`
      ).all(),
    ]);

    const dailyMap = new Map((dailyRes?.results || []).map((r) => [r.day_key, Number(r.views || 0)]));
    const last7Days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      last7Days.push({ day: d, views: dailyMap.get(d) || 0 });
    }

    let aiTodayUsed = 0;
    let aiTotalUsed = 0;
    try {
      const aiTodayRow = await env.DB.prepare(
        'SELECT COALESCE(SUM(count), 0) AS used FROM chat_rate_limits WHERE day_key = ?'
      )
        .bind(todayKey)
        .first();
      const aiAllRow = await env.DB.prepare(
        'SELECT COALESCE(SUM(count), 0) AS total FROM chat_rate_limits'
      ).first();
      aiTodayUsed = Number(aiTodayRow?.used || 0);
      aiTotalUsed = Number(aiAllRow?.total || 0);
    } catch (_) {}

    return jsonResponse({
      totalViews: Number(totalRow?.total || 0),
      todayViews: Number(todayRow?.today || 0),
      last7Days,
      topPages: (topRes?.results || []).map((r) => ({ path: r.path, views: Number(r.views || 0) })),
      aiQuota: {
        todayUsed: aiTodayUsed,
        dailyLimit: 500,
        totalUsed: aiTotalUsed,
      },
    });
  } catch (err) {
    return jsonResponse({ error: 'Failed to load analytics', detail: String(err?.message || err) }, 500);
  }
}
