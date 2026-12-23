import { createSessionCookie, jsonResponse, timingSafeEqual } from '../_auth.js';
import { isAllowedOrigin } from '../_security.js';

const MAX_FAILS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

async function sha256Hex(str) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403);
  }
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

  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const ipHash = await sha256Hex(`login:${clientIp}:${env.SESSION_SECRET || 'alt'}`);
  const nowMs = Date.now();

  if (env.DB) {
    try {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS login_attempts (
           ip_hash TEXT PRIMARY KEY,
           fails INTEGER DEFAULT 0,
           locked_until INTEGER DEFAULT 0
         )`
      ).run();
      const row = await env.DB.prepare('SELECT fails, locked_until FROM login_attempts WHERE ip_hash = ?')
        .bind(ipHash)
        .first();
      if (row && Number(row.locked_until || 0) > nowMs) {
        const mins = Math.max(1, Math.ceil((Number(row.locked_until) - nowMs) / 60000));
        return jsonResponse(
          { error: `ログイン試行回数が上限に達しました。${mins}分後に再度お試しください。` },
          429
        );
      }
    } catch (_) {}
  }

  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  const userOk = !env.ADMIN_USERNAME || (Boolean(username) && timingSafeEqual(username, env.ADMIN_USERNAME));
  const passOk = Boolean(password) && timingSafeEqual(password, env.ADMIN_PASSWORD);

  if (!userOk || !passOk) {
    if (env.DB) {
      try {
        const row = await env.DB.prepare('SELECT fails FROM login_attempts WHERE ip_hash = ?')
          .bind(ipHash)
          .first();
        const nextFails = Number(row?.fails || 0) + 1;
        const lockedUntil = nextFails >= MAX_FAILS ? nowMs + LOCKOUT_MS : 0;
        await env.DB.prepare(
          `INSERT INTO login_attempts (ip_hash, fails, locked_until) VALUES (?, ?, ?)
           ON CONFLICT(ip_hash) DO UPDATE SET fails = excluded.fails, locked_until = excluded.locked_until`
        )
          .bind(ipHash, nextFails, lockedUntil)
          .run();
      } catch (_) {}
    }
    return jsonResponse({ error: 'ユーザー名またはパスワードが正しくありません。' }, 401);
  }

  if (env.DB) {
    try {
      await env.DB.prepare('DELETE FROM login_attempts WHERE ip_hash = ?').bind(ipHash).run();
    } catch (_) {}
  }

  const cookie = await createSessionCookie(env, request);
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': cookie });
}
