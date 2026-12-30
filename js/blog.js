(() => {
  'use strict';

  // ?id= picks the post from js/blog-data.js
  const ALL = window.ALT_BLOG || [];
  const wanted = new URLSearchParams(location.search).get('id');
  const POST = ALL.find((p) => p.id === wanted) || ALL[0];
  const CATS = { COLUMN: 'Perspectives', CONFERENCE: 'Conference papers' };

  const UI_STRINGS = {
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
      toc_title: 'この記事の内容',
      related_sub: '— あわせて読みたい記事',
      related_all: 'ブログ一覧へ',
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
      toc_title: 'In this article',
      related_sub: 'Related articles',
      related_all: 'All articles',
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
      toc_title: 'เนื้อหาในบทความ',
      related_sub: '— บทความที่เกี่ยวข้อง',
      related_all: 'ดูบทความทั้งหมด',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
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
    document.title = { ja: `${t.title}｜オルトのブログ`, en: `${t.title} – ALT Blog`, th: `${t.title} – บล็อกของ ALT` }[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    // English: one heading instead of the same words twice
    const relHead = document.getElementById('relatedHeading');
    const relSub = document.querySelector('[data-i18n="related_sub"]');
    if (relHead && relSub) {
      relSub.hidden = currentLang === 'en';
      relHead.textContent = currentLang === 'en' ? ui.related_sub : 'Related articles';
    }

    document.getElementById('artBreadcrumbTitle').textContent = t.title;
    const dateEl = document.getElementById('artDate');
    dateEl.textContent = POST.date;
    dateEl.setAttribute('datetime', POST.date.replace(/\./g, '-'));
    document.getElementById('artCategory').textContent = CATS[POST.category];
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
        const title = (p[currentLang] || p.ja).card;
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

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI_STRINGS[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderArticle();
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
})();
