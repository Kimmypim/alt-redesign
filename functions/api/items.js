import { isAuthenticated, jsonResponse } from './_auth.js';
import { isAllowedOrigin, sanitizeHtml } from './_security.js';

const VALID_TYPES = new Set(['news', 'blog', 'work', 'voice', 'member', 'service']);

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ items: [], warning: 'D1 database binding (DB) not configured.' }, 200);
  }

  const url = new URL(request.url);
  const type = url.searchParams.get('type');

  try {
    let stmt;
    if (type && VALID_TYPES.has(type)) {
      const orderClause =
        type === 'member' || type === 'service'
          ? 'ORDER BY sort_order ASC, created_at ASC'
          : type === 'news' || type === 'blog'
            ? 'ORDER BY published_date DESC, created_at DESC'
            : 'ORDER BY created_at DESC';
      stmt = env.DB.prepare(
        `SELECT id, type, category, title, subtitle, body, published_date, image_url, extra_json, sort_order, created_at, updated_at
         FROM cms_items
         WHERE type = ?
         ${orderClause}`
      ).bind(type);
    } else {
      stmt = env.DB.prepare(
        `SELECT id, type, category, title, subtitle, body, published_date, image_url, extra_json, sort_order, created_at, updated_at
         FROM cms_items
         ORDER BY created_at DESC`
      );
    }
    const { results } = await stmt.all();
    return jsonResponse({ items: results || [] }, 200, {
      'Cache-Control': 'public, max-age=30',
    });
  } catch (err) {
    return jsonResponse({ error: 'Database query failed' }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }
  if (!(await isAuthenticated(request, env))) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) not configured.' }, 500);
  }

  let data;
  try {
    data = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const type = String(data?.type || '');
  const title = String(data?.title || '').trim();
  if (!VALID_TYPES.has(type) || !title) {
    return jsonResponse({ error: 'type and title are required' }, 400);
  }

  const id = crypto.randomUUID();
  const category = String(data?.category || '').trim();
  const subtitle = String(data?.subtitle || '').trim();
  const body = sanitizeHtml(String(data?.body || '').trim());
  const publishedDate = String(data?.published_date || '').trim();
  const imageUrl = String(data?.image_url || '').trim();
  const imageSizeKb = Number.isFinite(Number(data?.image_size_kb)) ? Math.max(0, Math.round(Number(data.image_size_kb))) : 0;
  let sortOrder = Number.isFinite(Number(data?.sort_order)) ? Number(data.sort_order) : 10;
  if (type === 'member' && data?.sort_order === undefined) {
    try {
      const maxRow = await env.DB.prepare("SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM cms_items WHERE type = 'member'").first();
      sortOrder = Number(maxRow?.max_order || 0) + 1;
    } catch (_) {
      sortOrder = 999;
    }
  }
  const extraJson = typeof data?.extra_json === 'string'
    ? data.extra_json
    : JSON.stringify(data?.extra || {});

  try {
    await env.DB.prepare(
      `INSERT INTO cms_items (id, type, category, title, subtitle, body, published_date, image_url, image_size_kb, extra_json, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(id, type, category, title, subtitle, body, publishedDate, imageUrl, imageSizeKb, extraJson, sortOrder)
      .run();

    return jsonResponse({ ok: true, id }, 201);
  } catch (err) {
    return jsonResponse({ error: 'Failed to create item' }, 500);
  }
}
