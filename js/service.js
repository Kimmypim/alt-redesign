(() => {
  'use strict';

  const SERVICES = [
    {
      id: 'bd',
      kicker: '01 · JAPAN–THAILAND BUSINESS DEVELOPMENT',
      image: '../assets/images/home-v2/32a19.jpg',
    },
    {
      id: 'design',
      kicker: '02 · DESIGN & MARKETING',
      image: '../assets/images/home-v2/def64.jpg',
    },
    {
      id: 'tech',
      kicker: '03 · TECHNOLOGY & AI',
      image: '../assets/images/home-v2/a7694.jpg',
    },
    {
      id: 'events',
      kicker: '04 · EVENTS & EXHIBITIONS',
      image: '../assets/images/home-v2/f0934.jpg',
    },
    {
      id: 'research',
      kicker: '05 · RESEARCH & INNOVATION',
      image: '../assets/images/home-v2/c0985.jpg',
    },
    {
      id: 'wellness',
      kicker: '06 · HEALTHCARE & WELLNESS',
      image: '../assets/images/works/live/belix-dental.jpg?v=134',
    },
  ];

  const UI = {
    ja: {
      nav_tagline: '日本とタイでビジネスをデザインする',
      nav_works: '実績',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_company: '会社概要',
      nav_about: 'オルトについて',
      nav_message: '代表メッセージ',
      nav_members: 'メンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      hero_sub: '6つのサービス',
      hero_lead: '日タイの販路開拓、Web制作、システム開発、展示会の運営、共同研究、タイFDAへの申請支援。各分野の事例と、依頼できる仕事をご紹介します。',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
    },
    en: {
      nav_tagline: 'Designing businesses in Japan and Thailand',
      nav_works: 'Our work',
      nav_service: 'Services',
      nav_process: 'Process',
      nav_voice: 'Client stories',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_company: 'Company',
      nav_about: 'About ALT',
      nav_message: 'From our founder',
      nav_members: 'Our team',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      hero_sub: 'Our six services',
      hero_lead: 'Explore our work in business development, web design, software, exhibitions, research and healthcare, including support with Thai FDA applications.',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
    },
    th: {
      nav_tagline: 'ออกแบบธุรกิจในไทยและญี่ปุ่น',
      nav_works: 'ผลงาน',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_voice: 'เสียงจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_company: 'เกี่ยวกับเรา',
      nav_about: 'รู้จัก ALT',
      nav_message: 'สารจากผู้ก่อตั้ง',
      nav_members: 'ทีมงาน',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      hero_sub: 'บริการทั้งหกของเรา',
      hero_lead: 'ดูขอบเขตงานและตัวอย่างการหาคู่ค้า ออกแบบเว็บไซต์ พัฒนาระบบ จัดงานแสดงสินค้า ทำวิจัยร่วม และช่วยเตรียมคำขอเพื่อยื่นต่อ อย. ไทย',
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
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (ui[key]) el.textContent = ui[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (ui[key]) el.innerHTML = ui[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    const gridEl = document.getElementById('svGrid');
    if (!gridEl) return;

    gridEl.innerHTML = SERVICES.map((s, idx) => {
      const c = window.SERVICE_COPY[s.id][currentLang];
      const t = { title: c.name, desc: c.card };
      const kicker = currentLang === 'en' ? `${s.kicker.slice(0, 2)} · SERVICE` : s.kicker;
      return `
        <a href="service-detail.html?id=${s.id}" class="sv-card" aria-label="${t.title.replace(/"/g, '&quot;')}" aria-describedby="svDesc${idx}" style="animation-delay: ${idx * 75}ms">
          <div class="sv-media">
            <img src="${s.image}" alt="${t.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="sv-body">
            <p class="sv-kicker">${kicker}</p>
            <h2 class="sv-card-title">${t.title}</h2>
            <div class="sv-row">
              <p class="sv-desc" id="svDesc${idx}">${t.desc}</p>
              <span class="sv-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  };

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

  render();
})();
