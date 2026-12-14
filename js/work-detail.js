(() => {
  'use strict';

  // Unified Work Detail Content (Figma 1707:19290) — shown for every Work item clicked
  const UNIFIED_WORK = {
    category: 'EVENT',
    mainImage: '../assets/images/work-detail/hero.png',
    galleryImage: '../assets/images/work-detail/gallery.png',
    website: 'https://www.jetro-dx.com',
    ja: {
      title: '「製造業向けDX・AIセミナー＆商談会 2025」（企画・人選・企業選定支援・動線・デザイン・運営）',
      overview:
        '日本企業のタイ進出・事業拡大を支援するために、情報提供・マッチング・制度活用支援を行っている公的機関。具体的には、タイ市場・制度・産業動向の調査と発信や、日系企業とタイ企業・政府機関の橋渡し、セミナーや商談会の企画・運営、投資・進出・DX・人材育成などの実務支援を通じて、日タイ間のビジネスを円滑につなぐ役割を担っている。',
      company: '日本貿易振興機構 バンコク事務所',
      location: '127 Gaysorn Tower, 29th Floor, Ratchadamri Road, Lumphini, Pathumwan, Bangkok 10330, Thailand',
    },
    en: {
      title: 'Manufacturing DX & AI Seminar & Business Matching 2025 (Planning, Curation, Flow, Design & Operations)',
      overview:
        'A public organization supporting Japanese enterprises entering and expanding in Thailand through market intelligence, B2B matchmaking, and institutional support—bridging Japanese companies with Thai enterprises and government agencies via seminars, matching forums, DX, and talent development.',
      company: 'JETRO Bangkok Office',
      location: '127 Gaysorn Tower, 29th Floor, Ratchadamri Road, Lumphini, Pathumwan, Bangkok 10330, Thailand',
    },
    th: {
      title: 'งานสัมมนาและจับคู่ธุรกิจ Manufacturing DX & AI 2025 (วางแผน คัดเลือกองค์กร ออกแบบ และดำเนินงาน)',
      overview:
        'หน่วยงานภาครัฐที่สนับสนุนองค์กรญี่ปุ่นในการเข้าสู่และขยายตลาดในประเทศไทย ผ่านการให้ข้อมูลเชิงลึก การจับคู่ธุรกิจ B2B และเชื่อมโยงองค์กรญี่ปุ่นกับภาคธุรกิจและภาครัฐของไทยผ่านงานสัมมนา การเจรจาธุรกิจ DX และการพัฒนาบุคลากร',
      company: 'องค์การส่งเสริมการค้าต่างประเทศของญี่ปุ่น (JETRO กรุงเทพฯ)',
      location: '127 Gaysorn Tower, 29th Floor, Ratchadamri Road, Lumphini, Pathumwan, Bangkok 10330, Thailand',
    },
  };

  const RELATED_CARDS = [
    {
      href: 'work-detail.html',
      image: '../assets/images/work-detail/rel-1.png',
      tags: ['Event'],
      client: 'JETRO Bangkok Office',
      title: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
    },
    {
      href: 'work-detail.html',
      image: '../assets/images/work-detail/rel-2.png',
      tags: ['Event', 'Startup Support'],
      client: 'JETRO Bangkok Office',
      title: 'Business Pitching Event “Sushi Pitch” by JETRO Bangkok',
    },
    {
      href: 'work-detail.html',
      image: '../assets/images/work-detail/rel-3.png',
      tags: ['Event'],
      client: 'Caltex Thailand',
      title: 'Produced a public event as an immersive experience that attracted visitors, supporting everything from spatial design to event operations.',
    },
  ];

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
      nav_policy: 'ポリシー',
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
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      related_sub: '— Related Projects',
      contact_cta: 'Get in Touch for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our 2026 Corporate Profile & case study deck',
      pf_recruit: 'Collaborating across Bangkok and Tokyo',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ พาร์ทเนอร์ออกแบบธุรกิจไทย–ญี่ปุ่น',
      nav_about: 'เกี่ยวกับเรา',
      nav_company: 'ข้อมูลบริษัท',
      nav_message: 'สารจากผู้บริหาร',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'เสียงจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      related_sub: '— ผลงานที่เกี่ยวข้อง',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสาร Corporate Profile 2026 และกรณีศึกษา',
      pf_recruit: 'ร่วมงานและสร้างความร่วมมือทั้งในกรุงเทพฯ และโตเกียว',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    const t = UNIFIED_WORK[currentLang] || UNIFIED_WORK.ja;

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
    if (catEl) catEl.textContent = UNIFIED_WORK.category;

    const titleEl = document.getElementById('wdTitle');
    if (titleEl) titleEl.textContent = t.title;

    const mainImg = document.getElementById('wdMainImage');
    if (mainImg) {
      mainImg.src = UNIFIED_WORK.mainImage;
      mainImg.alt = t.title;
    }

    const galImg = document.getElementById('wdGallery1');
    if (galImg) {
      galImg.src = UNIFIED_WORK.galleryImage;
      galImg.alt = t.title;
    }

    const ovWrap = document.getElementById('wdOverview');
    if (ovWrap) {
      ovWrap.innerHTML = `<p>${t.overview}</p>`;
    }

    const compEl = document.getElementById('wdInfoCompany');
    if (compEl) compEl.textContent = t.company;

    const locEl = document.getElementById('wdInfoLocation');
    if (locEl) locEl.textContent = t.location;

    const webEl = document.getElementById('wdInfoWebsite');
    if (webEl) {
      webEl.innerHTML = `<a href="${UNIFIED_WORK.website}" target="_blank" rel="noopener noreferrer">${UNIFIED_WORK.website}</a>`;
    }

    // Related works (3 exact Figma cards, all linking to work-detail.html)
    const relGrid = document.getElementById('wdRelatedGrid');
    if (relGrid) {
      relGrid.innerHTML = RELATED_CARDS.map(
        (card) => `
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
          </a>`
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
