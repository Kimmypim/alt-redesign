(() => {
  'use strict';

  // ?id= picks the post from js/blog-data.js
  const ALL = window.ALT_BLOG || [];
  const params = new URLSearchParams(location.search);
  const wanted = params.get('id');
  const cmsId = params.get('cms');
  let POST = ALL.find((p) => p.id === wanted) || ALL[0];
  const CATS = { COLUMN: 'Column', CONFERENCE: 'Conference Presentations' };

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
      toc_title: '目次',
      related_sub: '— 関連記事',
      related_all: '記事一覧へ',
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
      toc_title: 'Table of Contents',
      related_sub: '— Related Insights',
      related_all: 'All Articles',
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
      toc_title: 'สารบัญบทความ',
      related_sub: '— บทความที่เกี่ยวข้อง',
      related_all: 'ดูบทความทั้งหมด',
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

  const renderArticle = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const t = POST[currentLang] || POST.ja;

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

    document.getElementById('artBreadcrumbTitle').textContent = t.title;
    const dateEl = document.getElementById('artDate');
    dateEl.textContent = POST.date;
    dateEl.setAttribute('datetime', POST.date.replace(/\./g, '-'));
    document.getElementById('artCategory').textContent = CATS[POST.category] || POST.category || 'Column';
    document.getElementById('artTitle').textContent = t.title;
    const heroEl = document.getElementById('artHero');
    if (heroEl) {
      const heroImg = document.getElementById('artHeroImg');
      heroImg.src = POST.image || '';
      heroImg.alt = t.title;
      heroEl.hidden = !POST.image;
    }

    const body = document.getElementById('ndParagraphs');
    body.innerHTML = t.body;

    // index built from the headings of the post
    const heads = [...body.querySelectorAll('h2,h3,h4')]; // same levels as alt-design.tech
    const toc = document.getElementById('artTocList');
    toc.innerHTML = '';
    heads.forEach((h, i) => {
      h.id = `sec-${i + 1}`;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#sec-${i + 1}`;
      a.className = 'art-toc-link';
      const num = document.createElement('span');
      num.className = 'art-toc-num';
      num.textContent = String(i + 1).padStart(2, '0');
      const label = document.createElement('span');
      label.className = 'art-toc-label';
      label.textContent = h.textContent;
      a.append(num, label);
      li.appendChild(a);
      toc.appendChild(li);
    });
    const hasToc = heads.length > 0;
    document.getElementById('artSidebar').hidden = !hasToc;
    document.getElementById('artLayout').classList.toggle('is-single', !hasToc);
    document.getElementById('artLayout').classList.toggle('is-left', !hasToc);

    const relatedGrid = document.getElementById('artRelatedGrid');
    if (relatedGrid) {
      relatedGrid.innerHTML = ALL.filter((p) => p !== POST).slice(0, 3).map((p) => {
        const title = (p[currentLang] || p.ja).title;
        return `
          <a href="blog.html?id=${encodeURIComponent(p.id)}" class="rel-card">
            <div class="rel-card-thumb">
              <img src="${p.image}" alt="${title.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <div class="rel-card-body">
              <h3 class="rel-card-title">${title}</h3>
              <div class="rel-card-meta">
                <time class="rel-card-date" datetime="${p.date.replace(/\./g, '-')}">${p.date}</time>
                <span class="art-cat-pill">${CATS[p.category]}</span>
              </div>
              <div class="rel-card-foot"><span class="rel-card-arrow" aria-hidden="true">→</span></div>
            </div>
          </a>`;
      }).join('');
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  };

  const translatedLangs = {};
  const ensureBlogTranslation = (lang) => {
    if (!cmsId || !POST || (lang !== 'en' && lang !== 'th')) return;
    if (translatedLangs[lang]) return;
    const t = POST[lang];
    if (t && t.title && t.title !== POST.ja.title) {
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
          POST[lang] = { title: res.i18n.title || POST.ja.title, body: res.i18n.body || POST.ja.body };
          if (currentLang === lang) renderArticle();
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
      renderArticle();
      ensureBlogTranslation(currentLang);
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

  renderArticle();

  if (cmsId) {
    fetch('/api/items?type=blog', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rows = Array.isArray(data?.items) ? data.items : [];
        const found = rows.find((r) => r.id === cmsId);
        if (!found) return;
        let extra = {};
        try { extra = JSON.parse(found.extra_json || '{}'); } catch (_) {}
        const i18n = extra.i18n || {};
        const fmtDate = (found.published_date || '').replace(/-/g, '.') || '2026.12.16';
        const jaContent = { title: found.title || '', body: found.body || '' };
        const staticMatch = ALL.find((p) => p.id === found.id || `blog-${p.id}` === found.id);
        POST = {
          id: found.id,
          category: found.category || 'COLUMN',
          date: fmtDate,
          image: found.image_url || '',
          ja: jaContent,
          en: {
            title: i18n.en?.title || staticMatch?.en?.title || jaContent.title,
            body: i18n.en?.body || staticMatch?.en?.body || jaContent.body,
          },
          th: {
            title: i18n.th?.title || staticMatch?.th?.title || jaContent.title,
            body: i18n.th?.body || staticMatch?.th?.body || jaContent.body,
          },
        };
        renderArticle();
        ensureBlogTranslation(currentLang);
      })
      .catch(() => {});
  }
})();
