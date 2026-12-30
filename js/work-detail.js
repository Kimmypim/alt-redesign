(() => {
  'use strict';

  // Content of each work comes from js/work-data.js; ?id= picks the work
  const WORKS = window.ALT_WORKS || [];
  // ids used by older links on the home and service pages
  const ALIAS = { sansan: 'work-1945', recruit: 'hamanetsu', jetro_dx: 'work-1829', backdrop: 'jetro-bangkok-event-space-design',
    techsauce: 'tokyo-fukuoka-city-jetro', asew: 'jetro-bangkok', tour: 'jetro-bangkok-startup-business-tour-in-japan' };
  const wanted = new URLSearchParams(location.search).get('id') || '';
  const WORK = WORKS.find((w) => w.id === (ALIAS[wanted] || wanted)) || WORKS.find((w) => w.id === 'work-1829');
  const escapeHtml = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // the three nearest works, those sharing a tag first
  const related = WORKS.filter((w) => w !== WORK)
    .sort((a, b) => Number(b.tags.some((t) => WORK.tags.includes(t))) - Number(a.tags.some((t) => WORK.tags.includes(t))))
    .slice(0, 3);

  const UI = {
    ja: {
      nav_tagline: '日本とタイでビジネスをデザインする',
      nav_about: 'オルトについて',
      nav_company: '会社概要',
      nav_message: '代表メッセージ',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '実績',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_members: 'メンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      related_sub: '— この分野の実績',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
    },
    en: {
      nav_tagline: 'Designing businesses in Japan and Thailand',
      nav_about: 'About ALT',
      nav_company: 'Company',
      nav_message: 'From our founder',
      nav_service: 'Services',
      nav_process: 'Process',
      nav_works: 'Our work',
      nav_voice: 'Client stories',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_members: 'Our team',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      related_sub: 'More in this field',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
    },
    th: {
      nav_tagline: 'ออกแบบธุรกิจในไทยและญี่ปุ่น',
      nav_about: 'รู้จัก ALT',
      nav_company: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้ก่อตั้ง',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'เสียงจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงาน',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      related_sub: '— ผลงานในสาขานี้',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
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
    document.title = { ja: `${t.title}｜オルトの実績`, en: `${t.title} – ALT Design Office`, th: `${t.title} – ผลงานของ ALT` }[currentLang];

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

    // English: one heading instead of the same words twice
    const relHead = document.getElementById('relatedWorksHeading');
    const relSub = document.querySelector('[data-i18n="related_sub"]');
    if (relHead && relSub) {
      relSub.hidden = currentLang === 'en';
      relHead.textContent = currentLang === 'en' ? ui.related_sub : 'Related works';
    }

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
        (w) => { const card = { href: `work-detail.html?id=${encodeURIComponent(w.id)}`, image: w.image, tags: w.tags, client: escapeHtml((currentLang === 'th' && w.th && w.th.company) || w[lang].company), title: escapeHtml((w[currentLang] || w[lang]).card) }; return `
          <a href="${card.href}" class="wd-rel-card">
            <div class="wd-rel-thumb">
              <img src="${card.image}" alt="${card.title.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <div class="wd-rel-body">
              <div class="wd-rel-meta">
                <span class="wd-rel-tags">${card.tags.map((tg) => `<span class="wd-rel-tag">${tg}</span>`).join('')}</span>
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
})();
