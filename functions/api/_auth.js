const COOKIE_NAME = 'alt_cms_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function timingSafeEqual(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) {
    diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  }
  return diff === 0;
}

async function hmacSign(secret, payload) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toHex(sig);
}

function getSecret(env) {
  return env.SESSION_SECRET || (env.ADMIN_PASSWORD ? `alt-cms::${env.ADMIN_PASSWORD}` : '');
}

export async function createSessionCookie(env, request) {
  const secret = getSecret(env);
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const jti = crypto.randomUUID().replace(/-/g, '');
  const payload = `admin.${exp}.${jti}`;
  const sig = await hmacSign(secret, payload);
  const token = `${payload}.${sig}`;
  const isHttps = new URL(request.url).protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  return `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`;
}

export function clearSessionCookie(request) {
  const isHttps = new URL(request.url).protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  return `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secureFlag}`;
}

function extractToken(request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));
  return match ? match.slice(COOKIE_NAME.length + 1) : '';
}

export async function revokeSession(request, env) {
  if (!env?.DB) return;
  const token = extractToken(request);
  if (!token) return;
  const parts = token.split('.');
  const jti = parts.length === 4 ? parts[2] : '';
  const exp = Number(parts[1] || 0);
  if (!jti) return;
  try {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS revoked_sessions (
         jti TEXT PRIMARY KEY,
         exp INTEGER NOT NULL
       )`
    ).run();
    await env.DB.prepare(
      'INSERT OR REPLACE INTO revoked_sessions (jti, exp) VALUES (?, ?)'
    )
      .bind(jti, Number.isFinite(exp) ? exp : Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS)
      .run();
    // Opportunistically clean up expired revocations
    await env.DB.prepare('DELETE FROM revoked_sessions WHERE exp < ?')
      .bind(Math.floor(Date.now() / 1000))
      .run();
  } catch (_) {}
}

export async function isAuthenticated(request, env) {
  const secret = getSecret(env);
  if (!secret) return false;

  const token = extractToken(request);
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 4 && parts.length !== 3) return false;

  const role = parts[0];
  const expStr = parts[1];
  const jti = parts.length === 4 ? parts[2] : '';
  const sig = parts.length === 4 ? parts[3] : parts[2];
  const payload = parts.length === 4 ? `${role}.${expStr}.${jti}` : `${role}.${expStr}`;

  const exp = Number(expStr);
  if (role !== 'admin' || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expected = await hmacSign(secret, payload);
  if (!timingSafeEqual(sig, expected)) return false;

  if (env?.DB && jti) {
    try {
      const revoked = await env.DB.prepare('SELECT 1 FROM revoked_sessions WHERE jti = ?')
        .bind(jti)
        .first();
      if (revoked) return false;
    } catch (_) {}
  }

  return true;
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}
