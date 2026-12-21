import { jsonResponse } from './_auth.js';

async function translatePlainText(text, targetLang) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ja&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
  const res = await fetch(url);
  if (!res.ok) return clean;
  const data = await res.json();
  if (!Array.isArray(data?.[0])) return clean;
  return data[0].map((part) => (Array.isArray(part) ? part[0] : '')).join('');
}

// Translate HTML while preserving all tags (<p>, <h2>, <ul>, <li>, <img>, <a>, etc.)
async function translateHtmlContent(html, targetLang) {
  const raw = String(html || '').trim();
  if (!raw) return '';
  if (!/<[a-z][\s\S]*>/i.test(raw)) {
    return translatePlainText(raw, targetLang);
  }
  const tokens = raw.split(/(<[^>]+>)/g);
  const textIndices = [];
  const textSegments = [];
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok || tok.startsWith('<')) continue;
    if (!tok.trim()) continue;
    textIndices.push(i);
    textSegments.push(tok);
  }
  if (!textSegments.length) return raw;

  // Batch segments into chunks <= 1200 chars separated by a unique marker
  const SEP = '\n[[[ALT_SEP]]]\n';
  const chunks = [];
  let cur = [];
  let curLen = 0;
  for (const seg of textSegments) {
    if (cur.length && curLen + seg.length > 1200) {
      chunks.push(cur);
      cur = [];
      curLen = 0;
    }
    cur.push(seg);
    curLen += seg.length + SEP.length;
  }
  if (cur.length) chunks.push(cur);

  const translatedAll = [];
  for (const chunk of chunks) {
    const joined = chunk.join(SEP);
    const translated = await translatePlainText(joined, targetLang);
    const parts = translated.split(/\s*\[\[\[ALT_SEP\]\]\]\s*/);
    if (parts.length === chunk.length) {
      translatedAll.push(...parts);
    } else {
      // Fallback: translate each segment individually if marker count drifted
      for (const seg of chunk) {
        translatedAll.push(await translatePlainText(seg, targetLang));
      }
    }
  }

  for (let i = 0; i < textIndices.length; i++) {
    tokens[textIndices[i]] = translatedAll[i] ?? tokens[textIndices[i]];
  }
  return tokens.join('');
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jsonResponse({ error: 'DB not configured' }, 500);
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

    const [tTitle, tSub, tBody] = await Promise.all([
      translatePlainText(row.title || '', lang),
      translatePlainText(row.subtitle || '', lang),
      translateHtmlContent(row.body || '', lang),
    ]);

    const translated = { title: tTitle || row.title || '', subtitle: tSub || row.subtitle || '', body: tBody || row.body || '' };
    extra.i18n[lang] = translated;

    await env.DB.prepare('UPDATE cms_items SET extra_json = ? WHERE id = ?')
      .bind(JSON.stringify(extra), id)
      .run();

    return jsonResponse({ ok: true, cached: false, i18n: translated }, 200);
  } catch (err) {
    return jsonResponse({ error: 'Translation failed', detail: String(err?.message || err) }, 500);
  }
}
