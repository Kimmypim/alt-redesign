import { clearSessionCookie, jsonResponse, revokeSession } from '../_auth.js';
import { isAllowedOrigin } from '../_security.js';

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }
  await revokeSession(request, env);
  return jsonResponse({ ok: true }, 200, {
    'Set-Cookie': clearSessionCookie(request),
  });
}
