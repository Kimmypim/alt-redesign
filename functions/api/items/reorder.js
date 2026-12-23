import { isAuthenticated, jsonResponse } from '../_auth.js';
import { isAllowedOrigin } from '../_security.js';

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

  const ids = Array.isArray(data?.ids)
    ? data.ids.map((v) => String(v || '').trim()).filter(Boolean)
    : [];
  if (!ids.length) {
    return jsonResponse({ error: 'ids array is required' }, 400);
  }

  try {
    const stmts = ids.map((id, idx) =>
      env.DB.prepare("UPDATE cms_items SET sort_order = ?, updated_at = datetime('now') WHERE id = ?").bind(
        idx + 1,
        id
      )
    );
    await env.DB.batch(stmts);
    return jsonResponse({ ok: true, count: ids.length }, 200);
  } catch (err) {
    return jsonResponse({ error: 'Failed to reorder items' }, 500);
  }
}
