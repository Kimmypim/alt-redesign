(() => {
  'use strict';

  const TR_CACHE_PREFIX = 'alt_cms_tr_v1:';

  async function translateJa(text, targetLang) {
    const clean = String(text || '').trim();
    if (!clean || targetLang === 'ja') return clean;

    const cacheKey = `${TR_CACHE_PREFIX}${targetLang}:${clean}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return cached;
    } catch (_) {}

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ja&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return clean;
      const data = await res.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part) => part?.[0] || '').join('').trim()
        : '';
      if (translated) {
        try { localStorage.setItem(cacheKey, translated); } catch (_) {}
        return translated;
      }
    } catch (_) {}

    return clean;
  }

  async function localize(jaText) {
    const ja = String(jaText || '').trim();
    if (!ja) return { ja: '', en: '', th: '' };
    const [en, th] = await Promise.all([translateJa(ja, 'en'), translateJa(ja, 'th')]);
    return { ja, en, th };
  }

  function fmtDateDot(isoDate) {
    if (!isoDate) return '';
    return String(isoDate).slice(0, 10).replace(/-/g, '.');
  }

  async function fetchType(type) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4000);
      const res = await fetch(`/api/items?type=${encodeURIComponent(type)}`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      return Array.isArray(data?.items) && data.items.length ? data.items : null;
    } catch (_) {
      return null;
    }
  }

  function parseExtra(raw) {
    try { return JSON.parse(raw || '{}') || {}; } catch (_) { return {}; }
  }

  async function localizeField(jaText, i18n, field) {
    const base = { ja: jaText || '', en: i18n?.en?.[field] || '', th: i18n?.th?.[field] || '' };
    if (base.en && base.th) return base;
    const auto = await localize(jaText);
    return { ja: jaText || '', en: base.en || auto.en, th: base.th || auto.th };
  }

  async function fetchNews() {
    const rows = await fetchType('news');
    if (!rows) return null;
    return Promise.all(
      rows.map(async (r) => {
        const extra = parseExtra(r.extra_json);
        return {
          id: r.id,
          category: r.category || 'EVENT',
          date: fmtDateDot(r.published_date) || '2026.12.16',
          href: 'news-detail.html?cms=' + encodeURIComponent(r.id),
          ...(await localizeField(r.title, extra.i18n, 'title')),
        };
      })
    );
  }

  async function fetchBlogs() {
    const rows = await fetchType('blog');
    if (!rows) return null;
    return Promise.all(
      rows.map(async (r) => {
        const extra = parseExtra(r.extra_json);
        return {
          id: r.id,
          category: r.category || 'Co-Creation',
          tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
          date: fmtDateDot(r.published_date) || '2026.12.16',
          image: r.image_url || '../assets/images/blog/live/0927c2ae00.jpg',
          href: 'blog.html?cms=' + encodeURIComponent(r.id),
          ...(await localizeField(r.title, extra.i18n, 'title')),
        };
      })
    );
  }

  async function fetchWorks() {
    const rows = await fetchType('work');
    if (!rows) return null;
    return Promise.all(
      rows.map(async (r) => {
        const extra = parseExtra(r.extra_json);
        return {
          id: r.id,
          cat: r.category || 'website',
          client: r.subtitle || '',
          website: extra.website || '',
          location: extra.location || '',
          services: extra.services ? await localize(extra.services) : null,
          image: r.image_url || '../assets/images/works-stage.jpg',
          imagePosX: extra.imagePosX !== undefined ? Number(extra.imagePosX) : 50,
          imagePosY: extra.imagePosY !== undefined ? Number(extra.imagePosY) : 50,
          title: await localizeField(r.title, extra.i18n, 'title'),
          body: r.body ? await localizeField(r.body, extra.i18n, 'body') : null,
        };
      })
    );
  }

  async function fetchVoices() {
    const rows = await fetchType('voice');
    if (!rows) return null;
    return Promise.all(
      rows.map(async (r) => {
        const extra = parseExtra(r.extra_json);
        return {
          id: r.id,
          cat: r.category || 'web',
          company: r.subtitle || '',
          website: extra.website || '',
          location: extra.location || '',
          services: extra.services ? await localize(extra.services) : null,
          image: r.image_url || '../assets/images/voice/tmcl-face.jpg',
          imagePosX: extra.imagePosX !== undefined ? Number(extra.imagePosX) : 50,
          imagePosY: extra.imagePosY !== undefined ? Number(extra.imagePosY) : 50,
          headline: await localizeField(r.title, extra.i18n, 'title'),
          body: await localizeField(r.body, extra.i18n, 'body'),
        };
      })
    );
  }

  async function fetchMembers() {
    const rows = await fetchType('member');
    if (!rows) return null;
    const grouped = { bangkok: [], partners: [], advisors: [], strategic: [] };
    const mapped = await Promise.all(
      rows.map(async (r) => {
        const g = grouped[r.category] ? r.category : 'bangkok';
        let extra = {};
        try { extra = JSON.parse(r.extra_json || '{}'); } catch (_) {}
        const name = await localize(r.title);
        if (extra.nameEn) name.en = extra.nameEn;
        const role = await localize(r.subtitle);
        const bio = await localize(r.body);
        const initials = (name.en || name.ja || 'AL').slice(0, 2).toUpperCase();
        return {
          group: g,
          item: {
            id: r.id,
            initials,
            loc: g === 'partners' ? 'Tokyo' : 'Bangkok',
            photo: r.image_url || '',
            imagePosX: extra.imagePosX !== undefined ? Number(extra.imagePosX) : 50,
          imagePosY: extra.imagePosY !== undefined ? Number(extra.imagePosY) : 50,
            name,
            role,
            bio,
            tags: [],
          },
        };
      })
    );
    mapped.forEach(({ group, item }) => grouped[group].push(item));
    return grouped;
  }

  window.AltCMS = {
    fetchNews,
    fetchBlogs,
    fetchWorks,
    fetchVoices,
    fetchMembers,
  };
})();
