import { isAuthenticated, jsonResponse } from './_auth.js';
import { isAllowedOrigin, validateImageMagicBytes } from './_security.js';

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_BYTES = 1.5 * 1024 * 1024; // 1.5 MB max after client-side compression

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

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const mimeType = String(body?.mimeType || '');
  const dataBase64 = String(body?.dataBase64 || '');
  if (!ALLOWED_MIME.has(mimeType) || !dataBase64) {
    return jsonResponse({ error: 'Unsupported image type or empty image.' }, 400);
  }
  if (!validateImageMagicBytes(mimeType, dataBase64)) {
    return jsonResponse({ error: 'Invalid image file signature.' }, 400);
  }

  const approxBytes = Math.floor((dataBase64.length * 3) / 4);
  if (approxBytes > MAX_BYTES) {
    return jsonResponse({ error: 'Image is too large (max 1.5 MB).' }, 413);
  }

  const id = crypto.randomUUID();
  try {
    await env.DB.prepare(
      'INSERT INTO cms_media (id, mime_type, data_base64, size_bytes) VALUES (?, ?, ?, ?)'
    )
      .bind(id, mimeType, dataBase64, approxBytes)
      .run();

    return jsonResponse({ ok: true, id, url: `/api/media/${id}` }, 201);
  } catch (err) {
    return jsonResponse({ error: 'Failed to store image' }, 500);
  }
}
