const ALLOWED_HOSTS = new Set([
  'alt-redesign.pages.dev',
  'alt-design.tech',
  'www.alt-design.tech',
  'localhost',
  '127.0.0.1',
]);

function isAllowedHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  return ALLOWED_HOSTS.has(host) || host.endsWith('.alt-redesign.pages.dev');
}

/**
 * Strictly validates that the request originates from an allowed domain.
 * Checks Origin first, then falls back to Referer. Rejects requests with neither.
 */
export function isAllowedOrigin(request) {
  const origin = request.headers.get('Origin');
  const referer = request.headers.get('Referer');
  const source = origin || referer;
  if (!source) return false;
  try {
    const host = new URL(source).hostname;
    return isAllowedHost(host);
  } catch (_) {
    return false;
  }
}

const DANGEROUS_TAG_RE =
  /<\s*\/?\s*(script|style|iframe|object|embed|link|meta|base|form|input|button|textarea|select|svg|math)\b[^>]*>/gi;
const DANGEROUS_BLOCK_RE =
  /<\s*(script|style|iframe|object|embed|svg|math)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;

/**
 * Server-side HTML sanitizer for CMS rich-text content.
 * Strips dangerous tags, event handlers (on*), and unsafe URI schemes.
 */
export function sanitizeHtml(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let clean = raw;

  // Remove dangerous elements with their inner content first
  clean = clean.replace(DANGEROUS_BLOCK_RE, '');
  // Remove any remaining opening/closing/self-closing dangerous tags
  clean = clean.replace(DANGEROUS_TAG_RE, '');

  // Strip event handler attributes (on*="...", on*='...', on*=...) and dangerous attributes
  clean = clean.replace(
    /\s+(?:on[a-z0-9_-]+|srcdoc|formaction|xlink:href)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
    ''
  );

  // Neutralize unsafe href/src protocols (javascript:, vbscript:, data: except safe base64 images)
  clean = clean.replace(
    /\s+(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (match, attr, dq, sq, bare) => {
      const val = (dq ?? sq ?? bare ?? '').trim();
      const normalized = val.replace(/[\u0000-\u0020]+/g, '');
      const isSrc = attr.toLowerCase() === 'src';
      if (/^(https?:\/\/|mailto:|\/|#)/i.test(normalized)) {
        return ` ${attr}="${val.replace(/"/g, '&quot;')}"`;
      }
      if (isSrc && /^data:image\/(jpeg|png|webp|gif);base64,/i.test(normalized)) {
        return ` ${attr}="${val.replace(/"/g, '&quot;')}"`;
      }
      return '';
    }
  );

  return clean.trim();
}

/**
 * Validates that the decoded base64 header bytes match the declared image MIME type.
 */
export function validateImageMagicBytes(mimeType, dataBase64) {
  if (!dataBase64 || typeof dataBase64 !== 'string') return false;
  try {
    // Decode only the first 24 base64 chars (18 bytes) to inspect magic headers
    const head = dataBase64.slice(0, 24);
    const bin = atob(head);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

    if (mimeType === 'image/jpeg') {
      return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    }
    if (mimeType === 'image/png') {
      return (
        bytes.length >= 8 &&
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    }
    if (mimeType === 'image/gif') {
      const sig = String.fromCharCode(...bytes.slice(0, 6));
      return sig === 'GIF87a' || sig === 'GIF89a';
    }
    if (mimeType === 'image/webp') {
      const riff = String.fromCharCode(...bytes.slice(0, 4));
      const webp = String.fromCharCode(...bytes.slice(8, 12));
      return bytes.length >= 12 && riff === 'RIFF' && webp === 'WEBP';
    }
    return false;
  } catch (_) {
    return false;
  }
}
