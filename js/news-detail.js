(() => {
  'use strict';

  // ?id= picks from js/news-data.js, ?cms= fetches the exact article from D1 CMS
  const ALL = window.ALT_NEWS || [];
  const params = new URLSearchParams(location.search);
  const wanted = params.get('id');
  const cmsId = params.get('cms');
  let NEWS = cmsId ? null : (ALL.find((n) => n.id === wanted) || ALL[0]);

  const EVENT_INFO = {
    '20260604': { date: { ja: '2026年6月26日', en: 'June 26, 2026', th: '26 มิถุนายน 2026' } },
  };

  const UI_STRINGS = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_about: '私たちについて',
      nav_company: '会社概要',
      nav_message: '代表ご挨拶',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '制作実績',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_members: 'コアメンバー',
      nav_contact: 'お問い合わせ',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
    },
    en: {
      nav_tagline: 'Tokyo × Bangkok Business Design Partner',
      nav_about: 'About Us',
      nav_company: 'Company',
      nav_message: 'Message',
      nav_service: 'Service',
      nav_process: 'Process',
      nav_works: 'Works',
      nav_voice: 'Voice',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_members: 'Core Members',
      nav_contact: 'Contact',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ พาร์ทเนอร์ออกแบบธุรกิจไทย–ญี่ปุ่น',
      nav_about: 'เกี่ยวกับเรา',
      nav_company: 'ข้อมูลบริษัท',
      nav_message: 'สารจากผู้บริหาร',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'ความคิดเห็นจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงานหลัก',
      nav_contact: 'ติดต่อเรา',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI_STRINGS[saved]) currentLang = saved;
  } catch (_) {}

  const renderNews = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    if (!NEWS) return;
    const t = NEWS[currentLang] || NEWS.ja;
    document.title = `${t.title} | NEWS | ALT Design Office`;

    const bcEl = document.getElementById('ndBreadcrumbTitle');
    if (bcEl) bcEl.textContent = t.title;
    const catEl = document.getElementById('ndCategory');
    if (catEl) catEl.textContent = (({ NEWS: { ja: 'ニュース', en: 'NEWS', th: 'ข่าวสาร' }, SEMINAR: { ja: 'セミナー', en: 'SEMINAR', th: 'สัมมนา' }, MEDIA: { ja: 'メディア', en: 'MEDIA', th: 'สื่อ' } })[NEWS.category] || {})[currentLang] || NEWS.category;
    const dateEl = document.getElementById('ndDate');
    if (dateEl) {
      dateEl.textContent = NEWS.date;
      dateEl.setAttribute('datetime', NEWS.date.replace(/\./g, '-'));
    }
    const titleEl = document.getElementById('ndTitle');
    if (titleEl) titleEl.textContent = t.title;
    // full-width opening brackets carry a blank half-em on the left: pull the title back so it lines up
    if (titleEl) titleEl.style.marginLeft = /^[【「『（〈《［]/.test(t.title) ? '-0.5em' : '';

    const pWrap = document.getElementById('ndParagraphs');
    if (pWrap) pWrap.innerHTML = t.body;
    // this article only: body lines up with the title on the left
    const layout = document.querySelector('.art-layout');
    if (layout) layout.classList.add('is-left');

    // EVENT INFO box: only for articles listed in EVENT_INFO
    const info = EVENT_INFO[NEWS.id];
    const side = document.getElementById('ndSidebar');
    if (side) side.hidden = !info;
    if (layout) layout.classList.toggle('is-single', !info);
    if (info) document.getElementById('ndInfoDate').textContent = info.date[currentLang];

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  };

  const translatedLangs = {};
  const ensureNewsTranslation = (lang) => {
    if (!cmsId || !NEWS || (lang !== 'en' && lang !== 'th')) return;
    if (translatedLangs[lang]) return;
    const t = NEWS[lang];
    if (t && t.title && t.title !== NEWS.ja.title) {
      translatedLangs[lang] = true;
      return;
    }
    translatedLangs[lang] = true;
    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: cmsId, lang }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.ok && res.i18n) {
          NEWS[lang] = {
            title: res.i18n.title || NEWS.ja.title,
            body: formatCmsBody(res.i18n.body || NEWS.ja.body),
          };
          if (currentLang === lang) renderNews();
        }
      })
      .catch(() => { translatedLangs[lang] = false; });
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI_STRINGS[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderNews();
      ensureNewsTranslation(currentLang);
    });
  });

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact CTA
  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });

  const formatCmsBody = (raw) => {
    const str = String(raw || '').trim();
    if (!str) return '';
    if (/<[a-z][\s\S]*>/i.test(str)) return str;
    return str
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br />')}</p>`)
      .join('');
  };

  if (cmsId) {
    renderNews();
    fetch('/api/items?type=news')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list = Array.isArray(data) ? data : (data?.items || []);
        const row = list.find((r) => String(r.id) === String(cmsId));
        if (row) {
          let extra = {};
          try { extra = JSON.parse(row.extra_json || '{}'); } catch (_) {}
          const i18n = extra.i18n || {};
          const staticMatch = ALL.find((n) => n.id === String(row.id) || `news-${n.id}` === String(row.id));
          const titleJa = row.title || '';
          const bodyJa = row.body || '';
          const titleEn = i18n.en?.title || staticMatch?.en?.title || titleJa;
          const bodyEn = i18n.en?.body || staticMatch?.en?.body || bodyJa;
          const titleTh = i18n.th?.title || staticMatch?.th?.title || titleJa;
          const bodyTh = i18n.th?.body || staticMatch?.th?.body || bodyJa;
          NEWS = {
            id: String(row.id),
            category: String(row.category || 'NEWS').toUpperCase(),
            date: String(row.published_date || '').replace(/-/g, '.'),
            ja: { title: titleJa, body: formatCmsBody(bodyJa) },
            en: { title: titleEn, body: formatCmsBody(bodyEn) },
            th: { title: titleTh, body: formatCmsBody(bodyTh) },
          };
        } else {
          NEWS = ALL[0] || null;
        }
        renderNews();
        ensureNewsTranslation(currentLang);
      })
      .catch(() => {
        NEWS = ALL[0] || null;
        renderNews();
        ensureNewsTranslation(currentLang);
      });
  } else {
    renderNews();
  }
})();
