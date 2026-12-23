import { isAuthenticated, jsonResponse } from '../_auth.js';
import { isAllowedOrigin, sanitizeHtml } from '../_security.js';

export async function onRequestPut({ request, env, params }) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }
  if (!(await isAuthenticated(request, env))) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) not configured.' }, 500);
  }

  const id = String(params?.id || '').trim();
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);

  let data;
  try {
    data = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const title = String(data?.title || '').trim();
  if (!title) return jsonResponse({ error: 'title is required' }, 400);

  const category = String(data?.category || '').trim();
  const subtitle = String(data?.subtitle || '').trim();
  const body = sanitizeHtml(String(data?.body || '').trim());
  const publishedDate = String(data?.published_date || '').trim();
  const imageUrl = String(data?.image_url || '').trim();
  const imageSizeKb = Number.isFinite(Number(data?.image_size_kb)) ? Math.max(0, Math.round(Number(data.image_size_kb))) : 0;
  const sortOrder = Number.isFinite(Number(data?.sort_order)) ? Number(data.sort_order) : 10;
  const extraJson = typeof data?.extra_json === 'string'
    ? data.extra_json
    : JSON.stringify(data?.extra || {});

  try {
    await env.DB.prepare(
      `UPDATE cms_items
       SET category = ?, title = ?, subtitle = ?, body = ?, published_date = ?, image_url = ?, image_size_kb = ?, extra_json = ?, sort_order = ?, updated_at = datetime('now')
       WHERE id = ?`
    )
      .bind(category, title, subtitle, body, publishedDate, imageUrl, imageSizeKb, extraJson, sortOrder, id)
      .run();

    return jsonResponse({ ok: true, id }, 200);
  } catch (err) {
    return jsonResponse({ error: 'Failed to update item' }, 500);
  }
}

export async function onRequestDelete({ request, env, params }) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }
  if (!(await isAuthenticated(request, env))) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding (DB) not configured.' }, 500);
  }

  const id = String(params?.id || '').trim();
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);

  try {
    await env.DB.prepare('DELETE FROM cms_items WHERE id = ?').bind(id).run();
    return jsonResponse({ ok: true, id }, 200);
  } catch (err) {
    return jsonResponse({ error: 'Failed to delete item' }, 500);
  }
}
