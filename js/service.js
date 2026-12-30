(() => {
  'use strict';

  const SERVICES = [
    {
      id: 'consulting',
      kicker: '01 · BUSINESS CONSULTING',
      image: '../assets/images/home-v2/153a0.jpg',
      ja: {
        title: 'ビジネスコンサルティング',
        desc: '市場調査、フィージビリティスタディ、市場参入戦略の策定、および専門家との連携調整を支援します。',
      },
      en: {
        title: 'Business Consulting',
        desc: 'Market research, feasibility studies, entry strategy and specialist coordination.',
      },
      th: {
        title: 'ที่ปรึกษาธุรกิจ',
        desc: 'วิจัยตลาด ศึกษาความเป็นไปได้ วางกลยุทธ์การเข้าสู่ตลาด และประสานงานผู้เชี่ยวชาญ',
      },
    },
    {
      id: 'bd',
      kicker: '02 · JAPAN–THAILAND BUSINESS DEVELOPMENT',
      image: '../assets/images/home-v2/32a19.jpg',
    },
    {
      id: 'design',
      kicker: '03 · DESIGN & MARKETING',
      image: '../assets/images/home-v2/def64.jpg',
    },
    {
      id: 'tech',
      kicker: '04 · TECHNOLOGY & AI',
      image: '../assets/images/home-v2/a7694.jpg',
    },
    {
      id: 'events',
      kicker: '05 · EVENTS & EXHIBITIONS',
      image: '../assets/images/home-v2/f0934.jpg',
    },
    {
      id: 'research',
      kicker: '06 · RESEARCH & INNOVATION',
      image: '../assets/images/home-v2/c0985.jpg',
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
      hero_sub: 'サービス',
      hero_lead: '6つの専門領域を統合したアプローチ。<br />タイと日本における市場理解から現地実行まで一貫してご支援します。',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス・事例資料（PDF）',
      pf_recruit: '募集職種を見る',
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
      hero_sub: 'Our Services',
      hero_lead: 'Six capabilities. One integrated approach.<br />From market understanding to execution in Thailand and Japan.',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Services and case studies (PDF)',
      pf_recruit: 'See open positions',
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
      hero_sub: 'บริการของเรา',
      hero_lead: 'แนวทางบูรณาการครบ 6 ด้านความเชี่ยวชาญ<br />สนับสนุนตั้งแต่การเข้าใจตลาดจนถึงการลงมือปฏิบัติจริงทั้งในไทยและญี่ปุ่น',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'เอกสารบริการและผลงาน (PDF)',
      pf_recruit: 'ดูตำแหน่งที่เปิดรับ',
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
      const copy = (window.SERVICE_COPY || {})[s.id];
      const c = copy && (copy[currentLang] || copy.ja);
      const t = c ? { title: c.name, desc: c.card } : s[currentLang] || s.ja;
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
