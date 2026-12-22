import { isAuthenticated, jsonResponse } from './_auth.js';

function isAllowedOrigin(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    return (
      host === 'alt-redesign.pages.dev' ||
      host.endsWith('.alt-redesign.pages.dev') ||
      host === 'alt-design.tech' ||
      host === 'www.alt-design.tech' ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch (_) {
    return false;
  }
}

async function translateWithGemini(apiKey, row, targetLang) {
  const langName = targetLang === 'th' ? 'natural, professional Thai' : 'natural, professional English';
  const prompt = `Translate the following Japanese CMS article into ${langName}.
RULES:
- Preserve ALL HTML tags, attributes, links, and image src URLs exactly as they are (e.g., <p>, <h2>, <h3>, <ul>, <li>, <strong>, <a>, <img>).
- Return ONLY a valid JSON object with exact keys: {"title":"...","subtitle":"...","body":"..."}.
- Do NOT wrap in markdown code fences.

INPUT JSON:
${JSON.stringify({ title: row.title || '', subtitle: row.subtitle || '', body: row.body || '' })}`;

  const models = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        },
      }),
    });
    if (!res.ok) continue;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
    if (!raw) continue;
    try {
      const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed && parsed.title && parsed.title !== row.title) {
        return {
          title: String(parsed.title || row.title || ''),
          subtitle: String(parsed.subtitle || row.subtitle || ''),
          body: String(parsed.body || row.body || ''),
        };
      }
    } catch (_) {}
  }
  return null;
}

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request)) return jsonResponse({ error: 'Forbidden origin' }, 403);
  if (!env.DB) return jsonResponse({ error: 'DB not configured' }, 500);
  if (!env.GEMINI_API_KEY) return jsonResponse({ error: 'GEMINI_API_KEY not configured' }, 500);

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON' }, 400);
  }

  const id = String(body?.id || '').trim();
  const lang = body?.lang === 'th' ? 'th' : body?.lang === 'en' ? 'en' : '';
  if (!id || !lang) {
    return jsonResponse({ error: 'Missing id or lang (en/th)' }, 400);
  }

  try {
    const row = await env.DB.prepare(
      'SELECT id, title, subtitle, body, extra_json FROM cms_items WHERE id = ?'
    )
      .bind(id)
      .first();
    if (!row) return jsonResponse({ error: 'Item not found' }, 404);

    let extra = {};
    try { extra = JSON.parse(row.extra_json || '{}'); } catch (_) {}
    if (!extra.i18n || typeof extra.i18n !== 'object') extra.i18n = {};

    const existing = extra.i18n[lang];
    if (existing && existing.title && existing.title !== row.title) {
      return jsonResponse({ ok: true, cached: true, i18n: existing }, 200);
    }

    // Rate-limit unauthenticated calls to 1 attempt per (id, lang) every 10 minutes
    const isAdmin = await isAuthenticated(request, env);
    const attemptKey = `${id}:${lang}`;
    const nowMs = Date.now();
    if (!isAdmin) {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS translate_attempts (
           attempt_key TEXT PRIMARY KEY,
           last_ts INTEGER DEFAULT 0
         )`
      ).run();
      const prev = await env.DB.prepare('SELECT last_ts FROM translate_attempts WHERE attempt_key = ?')
        .bind(attemptKey)
        .first();
      if (prev && nowMs - Number(prev.last_ts || 0) < 10 * 60 * 1000) {
        return jsonResponse({ error: 'Translation recently attempted; please try again later.' }, 429);
      }
      await env.DB.prepare(
        `INSERT INTO translate_attempts (attempt_key, last_ts) VALUES (?, ?)
         ON CONFLICT(attempt_key) DO UPDATE SET last_ts = excluded.last_ts`
      )
        .bind(attemptKey, nowMs)
        .run();
    }

    const translated = await translateWithGemini(env.GEMINI_API_KEY, row, lang);
    if (!translated) {
      return jsonResponse({ error: 'Translation unavailable' }, 503);
    }

    extra.i18n[lang] = translated;
    await env.DB.prepare('UPDATE cms_items SET extra_json = ? WHERE id = ?')
      .bind(JSON.stringify(extra), id)
      .run();

    return jsonResponse({ ok: true, cached: false, i18n: translated }, 200);
  } catch (_) {
    return jsonResponse({ error: 'Translation failed' }, 500);
  }
}
