/* =========================================================
   ALT Design Office — Works Archive Engine (works.js)
   ========================================================= */
(() => {
  let currentLang = 'ja';

  // 1. Mobile drawer
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = !drawer.classList.contains('open');
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a, button').forEach((el) =>
      el.addEventListener('click', () => drawer.classList.remove('open'))
    );
  }

  // 2. Category Pill Filter + Pagination (All + 7 Categories)
  const pills = document.querySelectorAll('#wkFilters .wk-pill');
  const cards = Array.from(document.querySelectorAll('#wkGrid .wk-card'));
  const countEl = document.getElementById('wkCount');
  const paginationEl = document.getElementById('wkPagination');
  const PAGE_SIZE = 9;
  let activeCat = 'all';
  let currentPage = 1;

  const renderGridPage = () => {
    const matched = cards.filter((card) => {
      const cats = (card.dataset.cats || '').split(' ');
      return activeCat === 'all' || cats.includes(activeCat);
    });
    const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    cards.forEach((c) => {
      c.classList.add('is-hidden');
      c.classList.remove('is-anim-in');
    });
    matched.slice(start, end).forEach((c, idx) => {
      c.classList.remove('is-hidden');
      c.style.setProperty('--card-delay', `${idx * 80}ms`);
      void c.offsetWidth;
      c.classList.add('is-anim-in');
    });

    if (countEl) countEl.textContent = `${String(matched.length).padStart(2, '0')} PROJECTS`;

    if (paginationEl) {
      const visualPages = Math.max(2, totalPages);
      let html = '';
      for (let i = 1; i <= visualPages; i++) {
        html += `<button type="button" class="wk-page-btn${i === currentPage ? ' is-active' : ''}" data-page="${i}">${i}</button>`;
      }
      html += `<button type="button" class="wk-page-btn" data-page="next" aria-label="Next page">→</button>`;
      paginationEl.innerHTML = html;
      paginationEl.querySelectorAll('.wk-page-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.page;
          currentPage = val === 'next' ? (currentPage % visualPages) + 1 : Number(val);
          if (currentPage <= totalPages) {
            renderGridPage();
          } else {
            paginationEl.querySelectorAll('.wk-page-btn[data-page]').forEach((b) => {
              b.classList.toggle('is-active', Number(b.dataset.page) === currentPage);
            });
          }
          document.querySelector('.wk-filter-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCat = pill.dataset.cat;
      currentPage = 1;
      pills.forEach((p) => p.classList.toggle('is-active', p === pill));
      renderGridPage();
    });
  });

  renderGridPage();

  // 3. Work Detail Data & Modal
  const works = {
    sansan: {
      img: '../../assets/images/home-v2/332eb.jpg',
      tags: ['Website'],
      meta: ['Client: Sansan Global', '2026', 'LP Design & Development'],
      title: {
        ja: 'Sansan Global 2026年 海外ビジネス戦略LP',
        en: 'Sansan Global 2026 Overseas Business Strategy LP',
        th: 'Sansan Global 2026 Overseas Business Strategy LP',
      },
      desc: {
        ja: '海外ビジネス展開に向けたカンファレンス・戦略施策のランディングページを企画・デザイン・実装。視認性の高い情報設計とモバイル最適化により、ターゲット層からの登録・問い合わせ獲得を支援しました。',
        en: 'Planned, designed, and developed a high-conversion landing page for Sansan Global’s 2026 overseas business conference and expansion campaign, optimized for both desktop and mobile audiences.',
        th: 'ออกแบบและพัฒนา Landing Page สำหรับแคมเปญกลยุทธ์ธุรกิจต่างประเทศปี 2026 ของ Sansan Global โดยเน้นโครงสร้างข้อมูลที่ชัดเจนและการรองรับมือถือเพื่อเพิ่มยอดลงทะเบียน',
      },
    },
    recruit: {
      img: '../../assets/images/home-v2/3e747.jpg',
      tags: ['Website'],
      meta: ['HAMANETSU Co., Ltd.', 'UI/UX & Brand Storytelling', 'JP / EN'],
      title: {
        ja: '企業情報だけでなく「人」と「働くカルチャー」を伝える採用サイト',
        en: 'A recruitment site that conveys not only the company profile, but also the people and the workplace culture',
        th: 'เว็บไซต์รับสมัครงานที่ถ่ายทอดทั้งข้อมูลองค์กร ผู้คน และวัฒนธรรมการทำงาน',
      },
      desc: {
        ja: '企業のスペック情報にとどまらず、現場メンバーの人柄や日々のカルチャーが伝わるストーリー設計とビジュアル表現を採用。求職者との本質的なミスマッチを防ぎ、共感度の高い応募につなげました。',
        en: 'Designed a recruitment site that highlights real team members and workplace culture alongside corporate credentials—attracting aligned candidates through authentic storytelling.',
        th: 'ออกแบบเว็บไซต์รับสมัครงานที่เน้นเรื่องราวของทีมงานและวัฒนธรรมองค์กรจริง ควบคู่กับข้อมูลบริษัท เพื่อดึงดูดผู้สมัครที่มีวิสัยทัศน์ตรงกัน',
      },
    },
    backdrop: {
      img: '../../assets/images/home-v2/f9f4f.jpg',
      tags: ['Event'],
      meta: ['JETRO Bangkok', 'Spatial & Backdrop Design', 'Conference Production'],
      title: {
        ja: '空間と調和するシンプルで機能的なイベントバックドロップ・会場設計',
        en: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
        th: 'ออกแบบฉากเวทีและพื้นที่อีเวนต์ที่เรียบง่าย ใช้งานได้จริง และกลมกลืนกับสถานที่',
      },
      desc: {
        ja: '大規模カンファレンスおよびビジネスイベントにおいて、会場の建築空間と調和しながら登壇者・ブランドメッセージを際立たせるシンプルかつ機能的なバックドロップと空間導線を設計しました。',
        en: 'Created a clean, functional stage backdrop and spatial layout tailored to harmonize with the venue architecture while elevating speaker presence and brand visibility.',
        th: 'ออกแบบฉากเวทีและผังพื้นที่สำหรับงานสัมมนาธุรกิจขนาดใหญ่ ให้กลมกลืนกับสถาปัตยกรรมของสถานที่พร้อมชูแบรนด์และผู้บรรยายอย่างโดดเด่น',
      },
    },
    sync: {
      img: '../../assets/images/works-stage.jpg',
      tags: ['Event', 'Startup Support'],
      meta: ['26 June 2026', 'Bangkok · SITE 2026', 'NIKKEI BP · FOURDIGIT · NIA'],
      title: {
        ja: 'SYNC Design & Innovation at SITE 2026 — 日タイ共創プラットフォーム',
        en: 'SYNC Design & Innovation at SITE 2026 — Japan–Thailand Co-Creation Platform',
        th: 'SYNC Design & Innovation at SITE 2026 — แพลตฟอร์ม Co-creation ไทย–ญี่ปุ่น',
      },
      desc: {
        ja: '主催：NIKKEI BP／共催：FOURDIGIT・NIA。日タイのビジネス・デザイン・テクノロジーのリーダーが集う共創プラットフォーム、在タイ日本国大使公邸レセプション、デザイン企業ミートアップを推進しました。',
        en: 'Co-delivered a flagship Japan–Thailand co-creation platform in Bangkok with NIKKEI BP, FOURDIGIT, and NIA, alongside the Ambassador’s residence reception and Design Company Meetup.',
        th: 'ร่วมจัดแพลตฟอร์ม Co-creation เชื่อมผู้นำด้านธุรกิจ ดีไซน์ และเทคโนโลยีไทย–ญี่ปุ่น ณ กรุงเทพฯ ร่วมกับ NIKKEI BP, FOURDIGIT และ NIA พร้อมงานเลี้ยงรับรอง ณ ทำเนียบทูตญี่ปุ่นฯ',
      },
    },
    techsauce: {
      img: '../../assets/images/about-japan-pavilion.jpg',
      tags: ['Exhibition', 'Startup Support'],
      meta: ['13 Startups', 'Tokyo · Fukuoka · JETRO', 'Sushi Pitch'],
      title: {
        ja: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch（13社出展）',
        en: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch (13 Startups)',
        th: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch (13 สตาร์ทอัพ)',
      },
      desc: {
        ja: '東京都・福岡市・JETROの計13社の日本スタートアップが出展するジャパンパビリオンの企画設計・施工管理・Sushi Pitch演出・B2B商談マッチングを一気通貫で統括しました。',
        en: 'Unified pavilion concept design, construction management, Sushi Pitch stage production, exhibitor support, and B2B matching for 13 Japanese startups from Tokyo, Fukuoka, and JETRO.',
        th: 'ดูแลครบวงจรตั้งแต่คอนเซปต์ ออกแบบ ก่อสร้าง Japan Pavilion ผลิตเวที Sushi Pitch และจับคู่ธุรกิจ B2B ให้ 13 สตาร์ทอัพจากโตเกียว ฟุกุโอกะ และ JETRO',
      },
    },
    jetro_dx: {
      img: '../../assets/images/about-expo.jpg',
      tags: ['Event', 'Interpretation'],
      meta: ['JETRO Bangkok', '03 Events (2026)', '11 Pitching Companies', 'Glowfish Sathorn'],
      title: {
        ja: 'JETROバンコク「タイ製造業DX・AI」2026連続マッチングシリーズ（全3回）',
        en: 'JETRO Bangkok Manufacturing DX & AI 2026 Series (3 Events)',
        th: 'JETRO กรุงเทพฯ ซีรีส์ Manufacturing DX & AI 2026 (จัดต่อเนื่อง 3 ครั้ง)',
      },
      desc: {
        ja: 'Glowfish Sathornにて全3回にわたり開催。日本企業11社のピッチ運営、タイ製造業へのアウトリーチ、日タイ通訳、B2B商談マッチングから事後フォローまで現場主導で完遂しました。',
        en: 'Led planning, local outreach, 11 Japanese company pitches, bilingual interpretation, B2B matching, and follow-up across all three 2026 editions at Glowfish Sathorn.',
        th: 'บริหารงานครบวงจรทั้ง 3 ครั้ง ณ Glowfish Sathorn ครอบคลุมการพิตช์ของ 11 บริษัทญี่ปุ่น การติดต่อภาคการผลิตไทย ล่ามไทย–ญี่ปุ่น การจับคู่ธุรกิจ และติดตามผล',
      },
    },
    asew: {
      img: '../../assets/images/about-expo.jpg',
      tags: ['Exhibition', 'Sustainability'],
      meta: ['JETRO Bangkok', '09 Exhibitors', 'Decarbonization Pavilion'],
      title: {
        ja: 'Asia Sustainable Energy Week 2025 — 脱炭素ジャパンパビリオン（9社）',
        en: 'Asia Sustainable Energy Week 2025 — Decarbonization Japan Pavilion (9 Exhibitors)',
        th: 'Asia Sustainable Energy Week 2025 — พาวิลเลียนด้านลดคาร์บอน (9 บริษัท)',
      },
      desc: {
        ja: '脱炭素・クリーンエネルギー分野の日本企業9社が出展するJETROジャパンパビリオンの空間設計、施工管理、出展社サポート、現地企業とのマッチングを統括しました。',
        en: 'Managed exhibition concept, booth design, construction supervision, exhibitor operations, and business outreach for 9 Japanese decarbonization exhibitors at ASEW 2025.',
        th: 'ออกแบบและคุมงานก่อสร้าง Japan Pavilion สำหรับ 9 บริษัทญี่ปุ่นด้านพลังงานสะอาดและลดคาร์บอน พร้อมสนับสนุนผู้จัดแสดงและนัดหมายธุรกิจในงาน ASEW 2025',
      },
    },
    tour: {
      img: '../../assets/images/tokyo-skyline.jpg',
      tags: ['Business Tour', 'Sustainability'],
      meta: ['JETRO Bangkok', 'TAT License No. 11/14322', 'Japan Corporate Visits'],
      title: {
        ja: 'JETROバンコク Japan Business Tour — タイ企業向け脱炭素・日本視察ミッション',
        en: 'JETRO Bangkok Japan Business Tour — Decarbonization Mission to Japan',
        th: 'JETRO กรุงเทพฯ Japan Business Tour — คณะดูงานด้านลดคาร์บอน ณ ประเทศญี่ปุ่น',
      },
      desc: {
        ja: 'タイ旅行業ライセンス（TAT 11/14322）を保有する体制のもと、タイ企業・スタートアップ向けの日本企業視察ツアーおよび脱炭素分野でのビジネスマッチングを企画運営しました。',
        en: 'Planned and operated corporate visits and decarbonization-focused business matching in Japan for Thai companies and startups under our TAT License (No. 11/14322).',
        th: 'วางแผนและนำคณะบริษัทและสตาร์ทอัพไทยเดินทางดูงานองค์กรชั้นนำในญี่ปุ่นพร้อมจับคู่ธุรกิจด้าน Decarbonization ภายใต้ใบอนุญาต TAT License No. 11/14322',
      },
    },
    interp: {
      img: '../../assets/images/service-networking.jpg',
      tags: ['Interpretation', 'Business Tour'],
      meta: ['JP / TH / EN', 'Executive B2B', 'On-site Coordination'],
      title: {
        ja: '日タイ経営層ピッチ・B2B商談マッチング通訳および現地視察コーディネート',
        en: 'Bilingual Executive Pitch, B2B Matching Interpretation & Local Coordination',
        th: 'บริการล่ามระดับผู้บริหาร การจับคู่ธุรกิจ B2B และการประสานงานดูงานในพื้นที่',
      },
      desc: {
        ja: '単なる逐語訳にとどまらず、日タイ双方の商習慣や業界文脈を踏まえたビジネス通訳、経営層ミーティング進行、現地視察のアレンジメントまで一貫してサポートします。',
        en: 'Context-aware Japanese–Thai–English business interpretation, executive pitch facilitation, and corporate visit coordination grounded in deep local industry knowledge.',
        th: 'บริการล่ามธุรกิจไทย–ญี่ปุ่น–อังกฤษที่เข้าใจบริบทอุตสาหกรรม การดำเนินเวทีพิตช์ผู้บริหาร และการจัดตารางดูงานองค์กรในพื้นที่อย่างมืออาชีพ',
      },
    },
  };

  const workModal = document.getElementById('workModal');
  const wmImg = document.getElementById('wmImg');
  const wmTags = document.getElementById('wmTags');
  const wmTitle = document.getElementById('wmTitle');
  const wmMeta = document.getElementById('wmMeta');
  const wmDesc = document.getElementById('wmDesc');

  const openWork = (key) => {
    const w = works[key];
    if (!w || !workModal) return;
    wmImg.src = w.img;
    wmImg.alt = w.title[currentLang] || w.title.ja;
    wmTags.innerHTML = w.tags.map((t) => `<span class="wk-tag">${t}</span>`).join('');
    wmTitle.textContent = w.title[currentLang] || w.title.ja;
    wmMeta.innerHTML = w.meta.map((m) => `<span class="wk-meta-pill">${m}</span>`).join('');
    wmDesc.textContent = w.desc[currentLang] || w.desc.ja;
    workModal.classList.add('open');
    workModal.setAttribute('aria-hidden', 'false');
  };
  const closeWork = () => {
    workModal?.classList.remove('open');
    workModal?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-work').forEach((card) =>
    card.addEventListener('click', () => {
      const key = card.dataset.work || 'sync';
      window.location.href = `work-detail.html?id=${encodeURIComponent(key)}`;
    })
  );
  document.getElementById('closeWorkModal')?.addEventListener('click', closeWork);
  document.getElementById('closeWorkBtn')?.addEventListener('click', closeWork);
  workModal?.addEventListener('click', (e) => { if (e.target === workModal) closeWork(); });

  // 4. Contact Modal
  const contactModal = document.getElementById('contactModal');
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('formSuccess');
  const openContact = () => { contactModal.classList.add('open'); contactModal.setAttribute('aria-hidden', 'false'); };
  const closeContact = () => { contactModal.classList.remove('open'); contactModal.setAttribute('aria-hidden', 'true'); };

  document.querySelectorAll('.js-open-contact').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'contact.html'; }));
  document.querySelector('.js-wm-contact')?.addEventListener('click', () => { closeWork(); openContact(); });
  document.getElementById('closeContactModal')?.addEventListener('click', closeContact);
  document.getElementById('resetContactModal')?.addEventListener('click', () => { form.reset(); form.hidden = false; successBox.hidden = true; closeContact(); });
  contactModal?.addEventListener('click', (e) => { if (e.target === contactModal) closeContact(); });
  form?.addEventListener('submit', (e) => { e.preventDefault(); form.hidden = true; successBox.hidden = false; });

  // 5. Trilingual i18n
  const i18n = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援', nav_about: '私たちについて',
      nav_company: '会社概要',
      nav_message: '代表ご挨拶', nav_service: 'サービス',
      nav_process: '作業の流れ', nav_works: '制作実績', nav_voice: 'お客様の声', nav_members: 'コアメンバー',
      nav_policy: 'ポリシー', nav_contact: 'お問い合わせ',
      wk_sub: 'Web制作・展示会パビリオン・スタートアップ支援・ビジネスツアーなど、日タイ越境プロジェクトの主な実績一覧。',
      w0_t: 'Sansan Global 2026年 海外ビジネス戦略LP',
      w1_t: '企業情報だけでなく「人」と「働くカルチャー」を伝える採用サイト',
      w2_t: '空間と調和するシンプルで機能的なイベントバックドロップ・会場設計',
      w3_t: 'SYNC Design & Innovation at SITE 2026 — 日タイ共創プラットフォーム',
      w4_t: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch（13社出展）',
      w5_t: 'JETROバンコク「タイ製造業DX・AI」2026連続マッチングシリーズ（全3回）',
      w6_t: 'Asia Sustainable Energy Week 2025 — 脱炭素ジャパンパビリオン（9社）',
      w7_t: 'JETROバンコク Japan Business Tour — タイ企業向け脱炭素・日本視察ミッション',
      w8_t: '日タイ経営層ピッチ・B2B商談マッチング通訳および現地視察コーディネート',
      cta_h_html: '類似プロジェクトのご相談や<br />実績資料のご請求はこちらから。',
      contact_cta: 'お問い合わせ・無料相談はこちら', pf_media: 'タイ進出・現地ビジネスの最新情報を発信', pf_doc: 'サービス概要・支援事例資料ダウンロード', pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中', to_voice: 'お客様の声を見る →',
      wm_cta: 'この実績について相談する', wm_close: '閉じる',
    },
    en: {
      nav_tagline: 'Tokyo × Bangkok · Japan–Thailand Business Design', nav_about: 'About Us',
      nav_company: 'Company',
      nav_message: 'Message', nav_service: 'Services',
      nav_process: 'Process', nav_works: 'Works', nav_voice: 'Voices', nav_members: 'Core Members',
      nav_policy: 'Policy', nav_contact: 'Contact Us',
      wk_sub: 'Selected Japan–Thailand projects across websites, events, startup support, business tours, sustainability, exhibitions, and interpretation.',
      w0_t: 'Sansan Global 2026 Overseas Business Strategy LP',
      w1_t: 'A recruitment site that conveys not only the company profile, but also the people and the workplace culture',
      w2_t: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
      w3_t: 'SYNC Design & Innovation at SITE 2026 — Japan–Thailand Co-Creation Platform',
      w4_t: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch (13 Startups)',
      w5_t: 'JETRO Bangkok Manufacturing DX & AI 2026 Series (3 Events)',
      w6_t: 'Asia Sustainable Energy Week 2025 — Decarbonization Japan Pavilion (9 Exhibitors)',
      w7_t: 'JETRO Bangkok Japan Business Tour — Decarbonization Mission to Japan',
      w8_t: 'Bilingual Executive Pitch, B2B Matching Interpretation & Local Coordination',
      cta_h_html: 'Planning a similar project?<br />Request our full portfolio or consult with us.',
      contact_cta: 'Contact Us for a Free Consultation', pf_media: 'Latest insights on Thailand market entry & local business', pf_doc: 'Download our service overview & case study deck', pf_recruit: 'Join our Tokyo & Bangkok cross-border team', to_voice: 'View Client Voices →',
      wm_cta: 'Discuss a Similar Project', wm_close: 'Close',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ · พันธมิตรธุรกิจไทย–ญี่ปุ่น', nav_about: 'เกี่ยวกับเรา',
      nav_company: 'ข้อมูลบริษัท',
      nav_message: 'สารจากผู้บริหาร', nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน', nav_works: 'ผลงาน', nav_voice: 'เสียงลูกค้า', nav_members: 'ทีมผู้บริหาร', nav_contact: 'ติดต่อเรา',
      wk_sub: 'รวมผลงานโปรเจกต์ไทย–ญี่ปุ่น ทั้งงานเว็บไซต์ อีเวนต์ พาวิลเลียน สนับสนุนสตาร์ทอัพ คณะดูงานธุรกิจ และล่ามผู้บริหาร',
      w0_t: 'Sansan Global 2026 — Overseas Business Strategy Landing Page',
      w1_t: 'เว็บไซต์รับสมัครงานที่ถ่ายทอดทั้งข้อมูลองค์กร ผู้คน และวัฒนธรรมการทำงาน',
      w2_t: 'ออกแบบฉากเวทีและพื้นที่อีเวนต์ที่เรียบง่าย ใช้งานได้จริง และกลมกลืนกับสถานที่',
      w3_t: 'SYNC Design & Innovation at SITE 2026 — แพลตฟอร์ม Co-creation ไทย–ญี่ปุ่น',
      w4_t: 'Techsauce Global Summit 2025 — Japan Pavilion & Sushi Pitch (13 สตาร์ทอัพ)',
      w5_t: 'JETRO กรุงเทพฯ ซีรีส์ Manufacturing DX & AI 2026 (จัดต่อเนื่อง 3 ครั้ง)',
      w6_t: 'Asia Sustainable Energy Week 2025 — พาวิลเลียนด้านลดคาร์บอน (9 บริษัท)',
      w7_t: 'JETRO กรุงเทพฯ Japan Business Tour — คณะดูงานด้านลดคาร์บอน ณ ประเทศญี่ปุ่น',
      w8_t: 'บริการล่ามระดับผู้บริหาร การจับคู่ธุรกิจ B2B และการประสานงานดูงานในพื้นที่',
      cta_h_html: 'สนใจปรึกษาโปรเจกต์ลักษณะนี้<br />หรือขอรับเอกสารผลงานเพิ่มเติม',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี', pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด', pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา', pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา', to_voice: 'ดูเสียงตอบรับจากลูกค้า →',
      wm_cta: 'ปรึกษาโปรเจกต์ลักษณะนี้', wm_close: 'ปิด',
    },
  };

  const applyLang = (lang) => {
    const dict = i18n[lang];
    if (!dict) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem('alt_lang', lang); } catch (_) { }
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (!dict[k]) return;
      const firstSpan = el.querySelector('span:first-child');
      if (firstSpan && el.classList.contains('btn')) firstSpan.textContent = dict[k];
      else el.textContent = dict[k];
    });
    const cEl = document.querySelector('.wk-cta h2');
    if (cEl && dict.cta_h_html) cEl.innerHTML = dict.cta_h_html;
  };

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && i18n[saved] && saved !== 'ja') applyLang(saved);
  } catch (_) { }
})();
