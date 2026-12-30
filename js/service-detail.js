(() => {
  'use strict';

  const SERVICES = {
    bd: {
      id: 'bd',
      num: '01',
      enLabel: 'JAPAN–THAILAND BUSINESS DEVELOPMENT',
      image: '../assets/images/home-v2/32a19.jpg',
      caseWork: 'work-1829',
      relatedWorks: ['work-1806', 'jetro-bangkok-startup-business-tour-in-japan', 'business-pitching-event'],
    },

    design: {
      id: 'design',
      num: '02',
      enLabel: 'DESIGN & MARKETING',
      image: '../assets/images/home-v2/def64.jpg',
      caseWork: 'scoutasia',
      relatedWorks: ['globalangle', 'hamanetsu', 'pola-sustainability-report-design'],
    },

    tech: {
      id: 'tech',
      num: '03',
      enLabel: 'TECHNOLOGY & AI',
      image: '../assets/images/home-v2/a7694.jpg',
      relatedWorks: ['work-1945', 'kohannosato', 'work-1800'],
    },

    events: {
      id: 'events',
      num: '04',
      enLabel: 'EVENTS & EXHIBITIONS',
      image: '../assets/images/home-v2/f0934.jpg',
      caseWork: 'tokyo-fukuoka-city-jetro',
      relatedWorks: ['jetro-bangkok-event-space-design', 'sumitomo', 'work-1358'],
    },

    research: {
      id: 'research',
      num: '05',
      enLabel: 'RESEARCH & INNOVATION',
      image: '../assets/images/home-v2/c0985.jpg',
      relatedWorks: ['work-1829', 'dx', 'greencarbon'],
    },

    wellness: {
      id: 'wellness',
      num: '06',
      enLabel: 'HEALTHCARE & WELLNESS',
      image: '../assets/images/works/live/belix-dental.jpg?v=134',
      caseWork: 'belix-dental',
      caseImage: '../assets/images/works/live/body/deb0e943d2.jpg?v=134',
      relatedWorks: ['pola-inc', 'pola-sustainability-report-design', 'baby-lease'],
    },
  };

  const WORKS_BRIEF = {
    sync: {
      id: 'sync',
      img: '../assets/images/works-stage.jpg',
      cat: 'CO-CREATION',
      client: 'NIKKEI BP / FOURDIGIT / NIA',
      title: {
        ja: 'SYNC Design & Innovation at SITE 2026',
        en: 'SYNC Design & Innovation at SITE 2026',
        th: 'SYNC Design & Innovation at SITE 2026',
      },
    },
    jetro_dx: {
      id: 'jetro_dx',
      img: '../assets/images/about-expo.jpg',
      cat: 'EVENT · DX & AI',
      client: 'JETRO Bangkok Office',
      title: {
        ja: 'JETROバンコク「タイ製造業DX・AI」2026連続マッチングシリーズ',
        en: 'JETRO Bangkok Manufacturing DX & AI 2026 Series',
        th: 'JETRO กรุงเทพฯ ซีรีส์ Manufacturing DX & AI 2026',
      },
    },
    techsauce: {
      id: 'techsauce',
      img: '../assets/images/service-rel-3.png',
      cat: 'EXHIBITION',
      client: '東京都・福岡市・JETRO',
      title: {
        ja: '東南アジア最大級ITイベント「Techsauce」の企画・設計・施工・PR・運営',
        en: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch',
        th: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch',
      },
    },
    asew: {
      id: 'asew',
      img: '../assets/images/service-rel-1.png',
      cat: 'SUSTAINABILITY',
      client: 'JETRO Bangkok',
      title: {
        ja: 'Asia Sustainable Energy Week 2025 脱炭素ジャパンパビリオン',
        en: 'Asia Sustainable Energy Week 2025 — Decarbonization Pavilion',
        th: 'Asia Sustainable Energy Week 2025 — พาวิลเลียนลดคาร์บอน',
      },
    },
    sansan: {
      id: 'sansan',
      img: '../assets/images/service-rel-2.png',
      cat: 'WEBSITE',
      client: 'Sansan Global',
      title: {
        ja: '視認性・可読性を重視したCV最大化の海外ビジネス戦略LP',
        en: 'Sansan Global 2026 Overseas Business Strategy LP',
        th: 'Sansan Global 2026 Overseas Business Strategy LP',
      },
    },
    recruit: {
      id: 'recruit',
      img: '../assets/images/hero-office.jpg',
      cat: 'WEBSITE',
      client: 'Enterprise Client (JP / TH)',
      title: {
        ja: '「人」と「働くカルチャー」を伝える採用サイト構築',
        en: 'Recruitment Website Highlighting People & Workplace Culture',
        th: 'เว็บไซต์รับสมัครงานที่ถ่ายทอดผู้คนและวัฒนธรรมองค์กร',
      },
    },
    backdrop: {
      id: 'backdrop',
      img: '../assets/images/service-stage.jpg',
      cat: 'EVENT',
      client: 'Corporate Conference (Bangkok)',
      title: {
        ja: '空間と調和するイベントバックドロップ・会場設計',
        en: 'Harmonious Stage Backdrop & Conference Space Design',
        th: 'ออกแบบฉากเวทีและพื้นที่อีเวนต์ที่กลมกลืนกับสถานที่',
      },
    },
    tour: {
      id: 'tour',
      img: '../assets/images/tokyo-skyline.jpg',
      cat: 'BUSINESS TOUR',
      client: 'JETRO Bangkok Office',
      title: {
        ja: 'タイ・スタートアップの日本脱炭素ビジネスマッチング＆企業訪問ツアー',
        en: 'Japan Business Tour & Decarbonization Matching for Thai Startups',
        th: 'Japan Business Tour คณะดูงานด้านลดคาร์บอน ณ ประเทศญี่ปุ่น',
      },
    },
    interp: {
      id: 'interp',
      img: '../assets/images/service-networking.jpg',
      cat: 'INTERPRETATION',
      client: 'JP / TH Executive Programs',
      title: {
        ja: '日タイ経営層ピッチ・B2B商談マッチング通訳および現地コーディネート',
        en: 'Bilingual Executive Pitch & B2B Matching Interpretation',
        th: 'บริการล่ามระดับผู้บริหารและการจับคู่ธุรกิจ B2B',
      },
    },
  };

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
      nav_members: 'メンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      cta_consult: 'このサービスについて相談する',
      strengths_sub: '— オルトの強み',
      support_sub: '— ご依頼いただけること',
      case_sub: '— プロジェクト事例',
      case_challenge: 'ご相談の背景',
      case_scope: 'オルトが担当したこと',
      mid_cta_title: '何から始めるべきか、一緒に整理いたします。',
      mid_cta_desc: 'タイ市場開拓・Web制作・展示会など、まずはお気軽にご相談ください。',
      mid_cta_btn: 'お問い合わせする（無料）',
      works_sub: '— 関連する実績',
      faq_sub: 'よくあるご質問',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
      modal_title: 'お問い合わせ・無料相談',
      modal_desc: 'タイ進出・展示会・Web制作など、お気軽にご相談ください。1営業日以内に担当者よりご連絡いたします。',
      modal_submit: '送信する →',
      deliver: 'お渡しするものの例',
      all_services: 'サービス一覧へ',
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
      nav_members: 'Our team',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      cta_consult: 'Consult on This Service',
      strengths_sub: '— Our strengths',
      support_sub: '— What we do',
      case_sub: '— Case study',
      case_challenge: 'The challenge',
      case_scope: 'ALT’s role',
      mid_cta_title: 'Let’s clarify where to start together.',
      mid_cta_desc: 'Reach out anytime for Thailand market entry, web localization, or exhibitions.',
      mid_cta_btn: 'Contact Us (Free Consultation)',
      works_sub: '— Related work',
      faq_sub: 'Common questions',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
      modal_title: 'Contact & Free Consultation',
      modal_desc: 'Reach out for Thailand market entry, exhibitions, UX design, or AI development. We reply within 1 business day.',
      modal_submit: 'Send Message →',
      deliver: 'Sample deliverables',
      all_services: 'All services',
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
      nav_members: 'ทีมงาน',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      cta_consult: 'ปรึกษาบริการนี้',
      strengths_sub: '— จุดเด่นของ ALT',
      support_sub: '— ขอบเขตงาน',
      case_sub: '— กรณีศึกษา',
      case_challenge: 'ที่มาของโจทย์',
      case_scope: 'สิ่งที่ ALT รับผิดชอบ',
      mid_cta_title: 'เริ่มต้นจากจุดไหนดี? ให้ทีมงานช่วยวางแผนไปด้วยกัน',
      mid_cta_desc: 'ปรึกษาเรื่องการขยายตลาดไทย ทำเว็บไซต์ หรือออกบูธแสดงสินค้าได้ฟรี',
      mid_cta_btn: 'ติดต่อปรึกษาทีมงาน (ฟรี)',
      works_sub: '— ผลงานที่เกี่ยวข้อง',
      faq_sub: 'คำถามที่พบบ่อย',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
      deliver: 'ตัวอย่างสิ่งที่ส่งมอบ',
      all_services: 'ดูบริการทั้งหมด',
    },
  };

  const ID_ALIAS = {
    consulting: 'bd', // old links: market research and entry are now part of business development
    bizdev: 'bd',
    ai: 'tech',
  };
  const params = new URLSearchParams(window.location.search);
  const rawId = (params.get('id') || '').toLowerCase();
  const normalizedId = ID_ALIAS[rawId] || rawId;
  const serviceId = SERVICES[normalizedId] ? normalizedId : 'bd';
  const service = SERVICES[serviceId];

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) { }

  const bcEl = document.getElementById('sdBreadcrumb');
  const eyebrowEl = document.getElementById('sdEyebrow');
  const titleEl = document.getElementById('sdTitle');
  const leadEl = document.getElementById('sdLead');
  const descEl = document.getElementById('sdDesc');
  const heroImgEl = document.getElementById('sdHeroImg');
  const strengthsGridEl = document.getElementById('sdStrengthsGrid');
  const supportGridEl = document.getElementById('sdSupportGrid');
  const caseGridEl = document.getElementById('sdCaseGrid');
  const worksGridEl = document.getElementById('sdWorksGrid');
  const faqListEl = document.getElementById('sdFaqList');

  const COPY = window.SERVICE_COPY[serviceId];
  const esc = (text) => String(text).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  // names and sizes that must not break in the middle
  const keep = (text) => esc(text).replace(/ScoutAsia|800 ?× ?800|Techsauce 2025|DX・AI/g, '<span class="sd-keep">$&</span>');
  const MID_TITLE = { ja: 'ご相談の前に', en: 'Where to start', th: 'ก่อนปรึกษาเรา' };
  const SECTION_EN = { strengths_sub: 'Strengths', support_sub: 'Support', case_sub: 'Case study', works_sub: 'Related works' };

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    const copy = COPY[currentLang];
    document.documentElement.lang = currentLang;
    document.title = copy.pageTitle;
    const metaEl = document.querySelector('meta[name="description"]');
    if (metaEl) metaEl.content = copy.pageDesc;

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
    Object.entries(SECTION_EN).forEach(([key, heading]) => {
      const sub = document.querySelector(`.sd-sec-sub[data-i18n="${key}"]`);
      if (!sub) return;
      sub.hidden = currentLang === 'en';
      sub.parentElement.querySelector('h2').textContent = currentLang === 'en' ? ui[key].replace('— ', '') : heading;
    });
    document.querySelector('.sd-mid-cta-desc').textContent = copy.ctaDesc;
    document.querySelector('.sd-mid-cta-btn span').textContent = copy.ctaBtn;
    document.querySelector('.sd-mid-cta-title').textContent = MID_TITLE[currentLang];

    // Hero
    bcEl.textContent = service.enLabel;
    eyebrowEl.textContent = `${service.num} · ${currentLang === 'en' ? 'SERVICE' : service.enLabel}`;
    titleEl.textContent = copy.title;
    leadEl.textContent = copy.lead || '';
    descEl.textContent = copy.desc;
    heroImgEl.src = service.image;
    heroImgEl.alt = copy.title;

    // Strengths (3 cards)
    strengthsGridEl.innerHTML = copy.strengths
      .map(
        (item, idx) => `
          <article class="sd-what-card">
            <span class="sd-what-num">0${idx + 1}</span>
            <h3 class="sd-what-title">${item.title}</h3>
            <p class="sd-what-desc">${item.desc}</p>
          </article>
        `
      )
      .join('');

    // Support Contents (2-col numbered 01..07)
    supportGridEl.innerHTML = copy.support
      .map(
        (item, idx) => `
          <article class="sd-support-item">
            <span class="sd-support-num">0${idx + 1}</span>
            <div class="sd-support-body">
              <h3 class="sd-support-title">${item.title}</h3>
              <p class="sd-support-desc">${item.desc}</p>
            </div>
          </article>
        `
      )
      .join('');
    supportGridEl.insertAdjacentHTML('beforeend', `
          <div class="sd-deliver">
            <h3 class="sd-support-title">${esc(ui.deliver)}</h3>
            <p class="sd-support-desc">${esc(copy.deliver)}</p>
          </div>`);

    // Case Study: picture (link to the project) and text; without a project, two columns of text
    const ALL_WORKS = window.ALT_WORKS || [];
    const caseWork = ALL_WORKS.find((x) => x.id === service.caseWork);
    const cs = copy.case;
    const caseIntro = `
        <h3 class="sd-case-title">${keep(cs.title)}</h3>
        <p class="sd-case-text">${esc(cs.overview)}</p>`;
    const caseDetail = `
        <h4 class="sd-case-subhead">${ui.case_challenge}</h4>
        <p class="sd-case-text">${esc(cs.challenge)}</p>
        <h4 class="sd-case-subhead">${ui.case_scope}</h4>
        <p class="sd-case-text">${esc(cs.scope)}</p>`;
    if (!caseWork) {
      caseGridEl.innerHTML = `
      <div class="sd-case-body sd-intro">${caseIntro}
        ${cs.news ? `<a class="sd-more" href="news-detail.html?id=260501">${esc(cs.news)} →</a>` : ''}
      </div>
      <div class="sd-case-body">${caseDetail}</div>`;
    } else {
      const src = new URL(service.caseImage || caseWork.image, window.location.href).href;
      const img = `<img src="${src}" alt="${esc(cs.title)}" loading="lazy" />`;
      const bg = `style="--case-bg:url('${src}')"`;
      caseGridEl.innerHTML = `
      <a class="sd-case-media is-${serviceId}" ${bg} href="work-detail.html?id=${caseWork.id}">${img}</a>
      <div class="sd-case-body">${caseIntro}${caseDetail}</div>`;
    }

    // Related Works (3 cards)
    worksGridEl.innerHTML = service.relatedWorks
      .map((wid) => ALL_WORKS.find((x) => x.id === wid))
      .filter(Boolean)
      .map((w) => {
        const d = w[currentLang] || w.en || w.ja;
        const wTitle = d.card;
        const tagsHtml = (w.tags || []).map((tg) => `<span class="sd-work-cat">${tg}</span>`).join('');
        return `
          <a href="work-detail.html?id=${w.id}" class="sd-work-card">
            <div class="sd-work-thumb">
              <img src="${w.image}" alt="${wTitle.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <div class="sd-work-body">
              <div class="sd-work-meta">
                <span class="sd-work-tags">${tagsHtml}</span>
                <span class="sd-work-client">${d.company || ''}</span>
              </div>
              <h3 class="sd-work-title">${wTitle}</h3>
              <div class="sd-work-foot"><span class="sd-work-arrow" aria-hidden="true">→</span></div>
            </div>
          </a>
        `;
      })
      .join('');

    // FAQs Accordion (all closed by default)
    const { faqs } = copy;
    const wasOpen = Array.from(faqListEl.querySelectorAll('.sd-faq-item')).map((el) => el.classList.contains('is-open'));
    faqListEl.innerHTML = faqs
      .map(
        (faq, idx) => `
          <div class="sd-faq-item${wasOpen[idx] ? ' is-open' : ''}">
            <button type="button" class="sd-faq-trigger" aria-expanded="${Boolean(wasOpen[idx])}" aria-controls="sdFaq${idx + 1}">
              <span class="sd-faq-q-mark" aria-hidden="true">Q</span>
              <span class="sd-faq-q-text">${faq.q}</span>
              <span class="sd-faq-toggle" aria-hidden="true">${wasOpen[idx] ? '−' : '+'}</span>
            </button>
            <div class="sd-faq-panel" id="sdFaq${idx + 1}"${wasOpen[idx] ? '' : ' inert'}>
              <div class="sd-faq-panel-inner">
                <p class="sd-faq-answer">${faq.a}</p>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    let allEl = document.getElementById('sdAllServices');
    if (!allEl) {
      allEl = document.createElement('a');
      allEl.id = 'sdAllServices';
      allEl.className = 'sd-more';
      allEl.href = 'service.html';
      document.querySelector('.sd-faq-left').appendChild(allEl);
    }
    allEl.textContent = `← ${ui.all_services}`;

    faqListEl.querySelectorAll('.sd-faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.sd-faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        item.querySelector('.sd-faq-panel').inert = !isOpen;
        const toggleEl = btn.querySelector('.sd-faq-toggle');
        if (toggleEl) toggleEl.textContent = isOpen ? '−' : '+';
      });
    });
  };

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) { }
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

  // Contact Modal & Redirect
  const modal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeContactModal');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const resetModalBtn = document.getElementById('resetContactModal');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = `contact.html?topic=${encodeURIComponent(serviceId)}`;
    });
  });
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (resetModalBtn) {
    resetModalBtn.addEventListener('click', () => {
      closeModal();
      if (contactForm) {
        contactForm.hidden = false;
        contactForm.reset();
      }
      if (formSuccess) formSuccess.hidden = true;
    });
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  render();
})();
