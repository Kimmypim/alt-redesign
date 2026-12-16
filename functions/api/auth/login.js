import { createSessionCookie, jsonResponse, timingSafeEqual } from '../_auth.js';

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) {
    return jsonResponse(
      { error: 'ADMIN_PASSWORD is not configured in Cloudflare Environment Variables.' },
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password || !timingSafeEqual(password, env.ADMIN_PASSWORD)) {
    return jsonResponse({ error: 'パスワードが正しくありません。' }, 401);
  }

  const cookie = await createSessionCookie(env, request);
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': cookie });
}
