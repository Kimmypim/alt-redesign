export async function onRequestGet({ env, params }) {
  if (!env.DB) return new Response('Not configured', { status: 404 });
  const id = String(params?.id || '').trim();
  if (!id) return new Response('Not found', { status: 404 });

  try {
    const row = await env.DB.prepare(
      'SELECT mime_type, data_base64 FROM cms_media WHERE id = ?'
    )
      .bind(id)
      .first();

    if (!row) return new Response('Not found', { status: 404 });

    const binaryStr = atob(row.data_base64);
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }

    return new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': row.mime_type,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (_) {
    return new Response('Error loading image', { status: 500 });
  }
}
