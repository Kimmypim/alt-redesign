(() => {
  'use strict';

  // Content of each work comes from js/work-data.js; ?id= picks the work
  const WORKS = window.ALT_WORKS || [];
  // ids used by older links on the home and service pages
  const ALIAS = { sansan: 'work-1945', recruit: 'hamanetsu', jetro_dx: 'work-1829', backdrop: 'jetro-bangkok-event-space-design',
    techsauce: 'tokyo-fukuoka-city-jetro', asew: 'jetro-bangkok', tour: 'jetro-bangkok-startup-business-tour-in-japan' };
  const params = new URLSearchParams(location.search);
  const wanted = params.get('id') || '';
  const cmsId = params.get('cms') || '';
  let WORK = WORKS.find((w) => w.id === (ALIAS[wanted] || wanted)) || WORKS.find((w) => w.id === 'work-1829');
  const escapeHtml = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // the three nearest works, those sharing a tag first
  const related = WORKS.filter((w) => w !== WORK)
    .sort((a, b) => Number(b.tags.some((t) => WORK.tags.includes(t))) - Number(a.tags.some((t) => WORK.tags.includes(t))))
    .slice(0, 3);

  const UI = {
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
      related_sub: '— 関連実績',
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
      related_sub: '— Related Projects',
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
      related_sub: '— ผลงานที่เกี่ยวข้อง',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    const lang = currentLang === 'ja' ? 'ja' : 'en'; // the source site has no Thai
    // Thai: company / location / business are translated; title and article stay English
    const t = currentLang === 'th' && WORK.th ? Object.assign({}, WORK.en, WORK.th) : WORK[lang];

    document.documentElement.lang = currentLang;
    document.title = `${t.title} | ALT Design Office`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    const bcEl = document.getElementById('wdBreadcrumbTitle');
    if (bcEl) bcEl.textContent = t.title;

    const catEl = document.getElementById('wdCategory');
    if (catEl) catEl.textContent = WORK.tags.join(' · ');

    const titleEl = document.getElementById('wdTitle');
    if (titleEl) titleEl.textContent = t.title;

    const mainImg = document.getElementById('wdMainImage');
    if (mainImg) {
      mainImg.src = WORK.image;
      mainImg.alt = t.title;
    }

    const galImg = document.getElementById('wdGallery1');
    if (galImg) galImg.parentElement.hidden = true; // photos now sit inside the article body

    const ovWrap = document.getElementById('wdOverview');
    if (ovWrap) ovWrap.innerHTML = t.body;

    const setInfo = (id, html) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = html;
      el.parentElement.hidden = !html;
    };
    setInfo('wdInfoCompany', escapeHtml(t.company));
    setInfo('wdInfoLocation', escapeHtml(t.location));
    // the source site often fills this field in one language only, so take whichever is a real address
    const site = [t.site, WORK.ja.site, WORK.en.site].find((v) => /^https?:\/\//.test(v || ''));
    setInfo('wdInfoWebsite', site
      ? `<a href="${escapeHtml(site)}" target="_blank" rel="noopener noreferrer">${escapeHtml(site.split('?')[0])} ↗</a>`
      : '');
    // one item per line: no blank gaps; several items become a tidy list
    const bizItems = String(t.business || '').split(/\r?\n/).map((x) => x.replace(/^\s*[・\-–•]\s*/, '').trim()).filter(Boolean);
    setInfo('wdInfoBusiness', bizItems.length > 1
      ? `<ul class="wd-biz-list">${bizItems.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`
      : escapeHtml(bizItems[0] || ''));
    // same headings as alt-design.tech
    const INFO_LABELS = {
      ja: ['会社名', '制作サイト', '所在地', '事業内容'],
      en: ['Company Name', 'Website', 'Location', 'Our Services'],
      th: ['ชื่อบริษัท', 'เว็บไซต์ผลงาน', 'ที่ตั้ง', 'ลักษณะธุรกิจ'],
    }[currentLang];
    ['wdInfoCompany', 'wdInfoWebsite', 'wdInfoLocation', 'wdInfoBusiness'].forEach((id, i) => {
      const label = document.getElementById(id)?.previousElementSibling;
      if (label) label.textContent = INFO_LABELS[i];
    });

    // Related works (3 exact Figma cards, all linking to work-detail.html)
    const relGrid = document.getElementById('wdRelatedGrid');
    if (relGrid) {
      relGrid.innerHTML = related.map(
        (w) => { const card = { href: `work-detail.html?id=${encodeURIComponent(w.id)}`, image: w.image, tags: w.tags, client: escapeHtml((currentLang === 'th' && w.th && w.th.company) || w[lang].company), title: escapeHtml((currentLang === 'th' && w.th && w.th.title) || w[lang].title) }; return `
          <a href="${card.href}" class="wd-rel-card">
            <div class="wd-rel-thumb">
              <img src="${card.image}" alt="${card.title.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <div class="wd-rel-body">
              <div class="wd-rel-meta">
                ${card.tags.map((tg) => `<span class="wd-rel-tag">${tg}</span>`).join('')}
                <span class="wd-rel-client">${card.client}</span>
              </div>
              <h3 class="wd-rel-title">${card.title}</h3>
              <div class="wd-rel-foot">
                <span class="wd-rel-arrow" aria-hidden="true">→</span>
              </div>
            </div>
          </a>`; }
      ).join('');
    }
  };

  const translatedLangs = {};
  const ensureWorkTranslation = (lang) => {
    if (!cmsId || !WORK || (lang !== 'en' && lang !== 'th')) return;
    if (translatedLangs[lang]) return;
    const t = WORK[lang];
    if (t && t.title && t.title !== WORK.ja.title) {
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
          WORK[lang] = {
            ...WORK[lang],
            title: res.i18n.title || WORK.ja.title,
            body: res.i18n.body || WORK.ja.body,
            company: res.i18n.subtitle || WORK[lang].company || WORK.ja.company,
          };
          if (currentLang === lang) render();
        }
      })
      .catch(() => { translatedLangs[lang] = false; });
  };

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      render();
      ensureWorkTranslation(currentLang);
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

  render();

  if (cmsId) {
    fetch('/api/items?type=work', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rows = Array.isArray(data?.items) ? data.items : [];
        const found = rows.find((r) => r.id === cmsId);
        if (!found) return;
        let extra = {};
        try { extra = JSON.parse(found.extra_json || '{}'); } catch (_) {}
        const i18n = extra.i18n || {};
        const slug = cmsId.replace(/^work-/, '');
        const fallback = WORKS.find((w) => w.id === slug);
        const jaContent = {
          title: found.title || (fallback?.ja?.title || ''),
          body: found.body || (fallback?.ja?.body || ''),
          company: found.subtitle || (fallback?.ja?.company || ''),
          location: extra.location || (fallback?.ja?.location || ''),
          business: extra.services || (fallback?.ja?.business || ''),
        };
        const buildLang = (l) => ({
          title: i18n[l]?.title || fallback?.[l]?.title || jaContent.title,
          body: i18n[l]?.body || fallback?.[l]?.body || jaContent.body,
          company: i18n[l]?.subtitle || fallback?.[l]?.company || jaContent.company,
          location: fallback?.[l]?.location || jaContent.location,
          business: fallback?.[l]?.business || jaContent.business,
        });
        WORK = {
          id: found.id,
          tags: [found.category || 'website'],
          image: found.image_url || (fallback?.image || ''),
          website: extra.website || (fallback?.website || ''),
          ja: jaContent,
          en: buildLang('en'),
          th: buildLang('th'),
        };
        render();
        ensureWorkTranslation(currentLang);
      })
      .catch(() => {});
  }
})();
