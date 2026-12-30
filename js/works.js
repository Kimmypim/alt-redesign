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

  // 2. Category Pill Filter + Search + Pagination (All + 7 Categories)
  const pills = document.querySelectorAll('#wkFilters .wk-pill');
  const searchInput = document.getElementById('wkSearch');
  const cards = Array.from(document.querySelectorAll('#wkGrid .wk-card'));
  const countEl = document.getElementById('wkCount');
  const paginationEl = document.getElementById('wkPagination');
  const PAGE_SIZE = 9;
  let activeCat = 'all';
  let searchQuery = '';
  let currentPage = 1;
  const place = window.altPlace;
  const back = place && place.saved();
  if (back) {
    activeCat = back.cat || 'all';
    searchQuery = back.q || '';
    currentPage = back.page || 1;
    if (searchInput) searchInput.value = searchQuery;
  }
  const syncPills = () => pills.forEach((p) => {
    p.classList.toggle('is-active', p.dataset.cat === activeCat);
    p.setAttribute('aria-pressed', String(p.dataset.cat === activeCat));
  });
  let emptyBox = null;
  const showEmpty = (on) => {
    if (!place) return;
    if (on && !emptyBox) {
      emptyBox = place.emptyBox(() => {
        activeCat = 'all'; searchQuery = ''; currentPage = 1;
        if (searchInput) searchInput.value = '';
        syncPills();
        renderGridPage();
      });
      document.getElementById('wkGrid').appendChild(emptyBox);
    }
    if (emptyBox) emptyBox.hidden = !on;
  };

  const CAT_LABELS = {
    ja: { catalog: '企業カタログ', all: 'すべて', website: 'ウェブサイト', event: 'イベント', startup: 'スタートアップ支援', tour: 'ビジネス視察', sustainability: 'サステナビリティ', exhibition: '展示会', interpretation: '通訳' },
    en: { catalog: 'Company Catalog', all: 'All', website: 'Website', event: 'Event', startup: 'Startup Support', tour: 'Business Tour', sustainability: 'Sustainability', exhibition: 'Exhibition', interpretation: 'Interpretation' },
    th: { catalog: 'แคตตาล็อกองค์กร', all: 'ทั้งหมด', website: 'เว็บไซต์', event: 'อีเวนต์', startup: 'สตาร์ทอัพ', tour: 'ทัวร์ธุรกิจ', sustainability: 'ความยั่งยืน', exhibition: 'นิทรรศการ', interpretation: 'ล่าม' },
  };
  const SEARCH_PH = {
    ja: '実績・クライアント名で探す',
    en: 'Search works or clients',
    th: 'ค้นหาผลงานหรือชื่อลูกค้า',
  };

  const renderGridPage = () => {
    const q = searchQuery.trim().toLowerCase();
    const matched = cards.filter((card) => {
      const cats = (card.dataset.cats || '').toLowerCase().split(/\s+/);
      const catOk = activeCat === 'all' || cats.includes(activeCat);
      if (!catOk) return false;
      if (!q) return true;
      return (card.dataset.search || card.textContent || '').toLowerCase().includes(q);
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

    showEmpty(!matched.length);
    if (countEl) countEl.textContent = `${String(matched.length).padStart(2, '0')} PROJECTS`;

    if (paginationEl) {
      const visualPages = totalPages;
      paginationEl.hidden = totalPages < 2;
      let html = '';
      for (let i = 1; i <= visualPages; i++) {
        html += `<button type="button" class="wk-page-btn${i === currentPage ? ' is-active' : ''}" data-page="${i}"${i === currentPage ? ' aria-current="page"' : ''}>${i}</button>`;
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
      syncPills();
      renderGridPage();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value || '';
      currentPage = 1;
      renderGridPage();
    });
  }

  syncPills();
  renderGridPage();
  if (place) {
    place.track(() => ({ cat: activeCat, q: searchQuery, page: currentPage }));
    if (back) place.scrollBack(back.y);
  }

  // 3. Work Detail Data & Modal
  const works = {
    sansan: {
      img: '../assets/images/home-v2/332eb.jpg',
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
      img: '../assets/images/home-v2/3e747.jpg',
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
      img: '../assets/images/home-v2/f9f4f.jpg',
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
      img: '../assets/images/works-stage.jpg',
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
      img: '../assets/images/about-japan-pavilion.jpg',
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
      img: '../assets/images/about-expo.jpg',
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
      img: '../assets/images/service-group.jpg',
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
      img: '../assets/images/tokyo-skyline.jpg',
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
      img: '../assets/images/service-networking.jpg',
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

  // 4. Contact: header buttons and the work popup CTA go to the contact page
  document.querySelectorAll('.js-open-contact').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'contact.html'; }));
  document.querySelector('.js-wm-contact')?.addEventListener('click', () => { window.location.href = 'contact.html'; });

  // 5. Trilingual i18n
  const i18n = {
    ja: {
      nav_tagline: '日本とタイでビジネスをデザインする', nav_about: 'オルトについて',
      nav_company: '会社概要',
      nav_message: '代表メッセージ', nav_service: 'サービス',
      nav_process: '作業の流れ', nav_works: '実績', nav_voice: 'お客様の声', nav_members: 'メンバー',
      nav_policy: 'ポリシー', nav_contact: 'お問い合わせ',
      wk_sub: 'Web制作・展示会パビリオン・スタートアップ支援・ビジネスツアーなど、日タイ越境プロジェクトの主な実績一覧。',
      w0_t: 'Sansan Global 2026年 海外ビジネス戦略LP',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: '制度や実績だけでは見えない、人の魅力と社風が伝わる採用サイト',
      w1_c: '株式会社ハマネツ',
      w2_t: 'サステナブルに調和するシンプルかつ機能的なイベント空間を実現',
      w2_c: '日本貿易振興機構 バンコク事務所',
      w3_t: '「製造業向けDX・AIセミナー＆商談会 2025」（企画・人選・企業選定支援・動線・デザイン・運営）',
      w3_c: '日本貿易振興機構 バンコク事務所',
      w4_t: 'タイの財閥企業を引率し日本企業視察・ビジネスマッチングツアーを実施（企画・デザイン・ツアー運営）',
      w4_c: '日本貿易振興機構 バンコク事務所',
      w5_t: '製造業向けDX・AIセミナー＆商談会の集客用ウェブサイト制作',
      w5_c: '日本貿易振興機構 バンコク事務所',
      w6_t: '2025年最新トレンドで魅せる、成果につながるウェブデザイン',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'バンコクの成長を意識した、三井住友銀行バンコック支店 × SBCS社 連続セミナー用バックドロップ',
      w7_c: '三井住友銀行 バンコック支店',
      w8_t: 'ASEW 2025：東南アジア最大級のエネルギー展・JETROジャパンパビリオン企画・運営',
      w8_c: '日本貿易振興機構 バンコク事務所',
      w9_t: '国際スタートアップ ピッチイベント「Sushi Pitch」の企画・デザイン・施工・PR・運営',
      w9_c: '日本貿易振興機構 バンコク事務所',
      w10_t: '東南アジア最大級 IT展示会「Techsauce」ジャパンパビリオンの企画・デザイン・施工・PR・運営',
      w10_c: '東京都・福岡市・JETRO',
      w11_t: '来場者を惹きつける体験型の公開イベントを、空間演出から運営までトータルでサポート',
      w11_c: 'カルテックス（タイランド）',
      w12_t: 'タイのスタートアップによる脱炭素分野 日本企業視察・ビジネスマッチングツアー（企画・運営・引率）',
      w12_c: '日本貿易振興機構 バンコク事務所',
      w13_t: '複数事業を視覚的に整理、ブランド統一感ある展示バナー',
      w13_c: '日本貿易振興機構 バンコク事務所',
      w14_t: 'リフィル容器やD&Iなど、ESGの具体例をわかりやすく表現した誌面を制作',
      w14_c: '株式会社 ポーラ',
      w15_t: 'ESGの取り組みを分かりやすく伝える誌面構成',
      w15_c: '株式会社 ポーラ',
      w16_t: '“伝わる”をかたちにした、ToC向けデザイン',
      w16_c: '道の駅 湖畔の里福富',
      w17_t: 'クレジット創出・登録・申請・販売までを一気通貫で支援するプラットフォーム',
      w17_c: 'GreenCarbon 株式会社',
      w18_t: '読みやすさと信頼感を両立した紙面設計をUI/UX視点で実現',
      w18_c: '飯田グループホールディングス',
      w19_t: '技術と成長を伝える、戦略的デザインの実践',
      w19_c: '株式会社ロビット',
      w20_t: 'ペーパーレスや多様性などのESG施策を整理し、伝わりやすく',
      w20_c: '株式会社 インフォマート',
      w21_t: '視認性と可読性を追求し、コンバージョン率を最大化するサイト設計',
      w21_c: '株式会社 日本経済新聞社',
      w22_t: '顧客の3C分析と市場調査を実施。 コンバージョンの大幅アップを狙ったサイト設計',
      w22_c: '株式会社 オリックス',
      w23_t: 'シンプルで分かりやすい構成とライティングにて、 営業活動の武器となるサイトを実現',
      w23_c: '株式会社 大広',
      w24_t: 'SEO施策とSNS連携で、お問い合わせが10倍増加。売り上げも約3倍アップ',
      w24_c: '株式会社 伊藤ミカン園',
      w25_t: '子育ての先輩ママの声を集め、ニーズ分析を実施。 ユーザー層に寄り添った構成にて、高いCVRを実現！',
      w25_c: '株式会社 ベビーリース (ナイスベビー)',
      w26_t: 'アクセシビリティを意識した直感的なナビゲーション',
      w26_c: 'チューリッヒ生命保険株式会社',
      w27_t: 'クリーンでミニマルなコンセプトを維持することで、クリニックのブランディングにマッチした設計を実現',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: '類似プロジェクトのご相談や<br />実績資料のご請求はこちらから。',
      contact_cta: 'お問い合わせ・無料相談はこちら', pf_media: 'タイ進出・現地ビジネスの最新情報を発信', pf_doc: 'サービス・事例資料（PDF）', pf_recruit: '募集職種を見る', to_voice: 'お客様の声を見る →',
      wm_cta: 'この実績について相談する', wm_close: '閉じる',
    },
    en: {
      nav_tagline: 'Designing businesses in Japan and Thailand', nav_about: 'About ALT',
      nav_company: 'Company',
      nav_message: 'From our founder', nav_service: 'Services',
      nav_process: 'Process', nav_works: 'Our work', nav_voice: 'Client stories', nav_members: 'Our team',
      nav_policy: 'Policy', nav_contact: 'Contact',
      wk_sub: 'Selected Japan–Thailand projects across websites, events, startup support, business tours, sustainability, exhibitions, and interpretation.',
      w0_t: 'Sansan Global 2026 Overseas Business Strategy LP',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: 'A recruitment site that conveys not only the company profile, but also the people and the workplace culture',
      w1_c: 'HAMANETSU Co., Ltd',
      w2_t: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
      w2_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w3_t: 'Manufacturing DX & AI Seminar & Business Matching 2025 (Planning, Curation, Flow, Design & Operations)',
      w3_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w4_t: 'Led a Japan business tour and matchmaking program for Thai conglomerates (planning, design, and operations).',
      w4_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w5_t: 'Built a lead-generation website for a manufacturing DX & AI seminar and business matching event.',
      w5_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w6_t: 'Cutting-edge 2025 trend-driven web design that delivers measurable results',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'Backdrop Design for the Joint Seminar of SMBC Bangkok Branch × SBCS, Inspired by Bangkok’s Future',
      w7_c: 'Sumitomo Mitsui Banking Corporation, Bangkok',
      w8_t: 'ASEW 2025 : JETRO Japan Pavilion at Southeast Asia’s Largest Energy Exhibition',
      w8_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w9_t: 'Business Pitching Event “Sushi Pitch” by JETRO Bangkok',
      w9_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w10_t: 'Planning, Design, Construction, PR, and Management of ”Techsauce”, one of Southeast Asia’s largest IT exhibitions',
      w10_c: 'Tokyo, Fukuoka-City, JETRO',
      w11_t: 'Produced a public event as an immersive experience that attracted visitors, supporting everything from spatial design to event operations.',
      w11_c: 'Caltex Thailand',
      w12_t: 'Thai Startups’ Japan Decarbonization Business Matching & Corporate Visit Tour',
      w12_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w13_t: 'Visually organized activities related to sustainability and digital transformation (DX) projects, creating exhibition banners with a unified brand identity.',
      w13_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w14_t: 'Designed a clear layout showcasing ESG efforts like refillable containers and D&I.',
      w14_c: 'Pola Inc.',
      w15_t: 'Created a publication layout that clearly communicates ESG initiatives, including refillable containers and diversity & inclusion (D&I) measures',
      w15_c: 'Pola Inc.',
      w16_t: 'Design that brings “communication” to life for consumers',
      w16_c: 'Roadside Station Kohan-no-Sato Fukutomi',
      w17_t: 'End-to-end platform for credit creation, registration, application, and sales with seamless UI/UX design.',
      w17_c: 'GreenCarbon Co., Ltd.',
      w18_t: 'Achieved a layout design that balances readability and trustworthiness from a UI/UX perspective.',
      w18_c: 'Iida Group Holdings',
      w19_t: 'Strategic Design for Brand Value and Growth',
      w19_c: 'Robit Inc.',
      w20_t: 'Organized ESG initiatives such as paperless operations and diversity, achieving a clear and effective publication layout.',
      w20_c: 'Infomart Corporation',
      w21_t: 'A website design that prioritizes visibility and readability to maximize conversion rates.',
      w21_c: 'Nikkei Inc. Nikkei Scout Asia Group',
      w22_t: 'Conducted customer 3C analysis and market research. Designed the website aiming for a significant increase in conversions.',
      w22_c: 'ORIX Corporation',
      w23_t: 'Creating a website with a simple and easy-to-understand structure and writing, serving as a powerful tool for sales activities.',
      w23_c: 'Daiko Advertising Inc.',
      w24_t: 'With SEO measures and SNS integration, inquiries increased tenfold, and sales grew approximately threefold.',
      w24_c: 'Ito Mikan Orchard',
      w25_t: 'Collected feedback from experienced mothers and conducted needs analysis. Designed with a user-centric structure to achieve a high conversion rate (CVR)!',
      w25_c: 'Baby Lease Co., Ltd. (Nice Baby)',
      w26_t: 'Navigation designed intuitively with a strong emphasis on accessibility.',
      w26_c: 'Zurich Life Insurance Co., Ltd.',
      w27_t: 'We achieve a design that perfectly matches the clinic\'s branding by maintaining a clean and minimalist concept',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: 'Planning a similar project?<br />Request our full portfolio or consult with us.',
      contact_cta: 'Contact Us for a Free Consultation', pf_media: 'Latest insights on Thailand market entry & local business', pf_doc: 'Services and case studies (PDF)', pf_recruit: 'See open positions', to_voice: 'View Client Voices →',
      wm_cta: 'Discuss a Similar Project', wm_close: 'Close',
    },
    th: {
      nav_tagline: 'ออกแบบธุรกิจในไทยและญี่ปุ่น', nav_about: 'รู้จัก ALT',
      nav_company: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้ก่อตั้ง', nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน', nav_works: 'ผลงาน', nav_voice: 'เสียงจากลูกค้า', nav_members: 'ทีมงาน', nav_contact: 'ติดต่อเรา',
      wk_sub: 'รวมผลงานโปรเจกต์ไทย–ญี่ปุ่น ทั้งงานเว็บไซต์ อีเวนต์ พาวิลเลียน สนับสนุนสตาร์ทอัพ คณะดูงานธุรกิจ และล่ามผู้บริหาร',
      w0_t: 'Sansan Global 2026 Overseas Business Strategy LP',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: 'เว็บไซต์รับสมัครงานที่ถ่ายทอดทั้งข้อมูลองค์กร ผู้คน และวัฒนธรรมการทำงาน',
      w1_c: 'HAMANETSU Co., Ltd',
      w2_t: 'สร้างพื้นที่อีเวนต์และฉากหลังที่เรียบง่ายแต่ใช้งานได้จริง กลมกลืนกับสภาพแวดล้อม',
      w2_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w3_t: 'สัมมนา DX และ AI ภาคการผลิต และงานจับคู่ธุรกิจ 2025 (วางแผน คัดสรรเนื้อหา กำหนดลำดับงาน ออกแบบ และดำเนินงาน)',
      w3_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w4_t: 'วางแผน ออกแบบ และดำเนินโครงการทัวร์ธุรกิจญี่ปุ่นและการจับคู่ธุรกิจสำหรับกลุ่มธุรกิจขนาดใหญ่ของไทย',
      w4_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w5_t: 'สร้างเว็บไซต์เพื่อดึงผู้สนใจสำหรับสัมมนา DX และ AI ภาคการผลิต และงานจับคู่ธุรกิจ',
      w5_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w6_t: 'งานออกแบบเว็บที่ขับเคลื่อนด้วยเทรนด์ล้ำสมัยปี 2025 และสร้างผลลัพธ์ที่วัดผลได้',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'ออกแบบฉากหลังสำหรับสัมมนาร่วมของ SMBC สาขากรุงเทพฯ × SBCS โดยได้แรงบันดาลใจจากอนาคตของกรุงเทพฯ',
      w7_c: 'Sumitomo Mitsui Banking Corporation, Bangkok',
      w8_t: 'ASEW 2025 : ศาลาญี่ปุ่นของ JETRO ในงานแสดงสินค้าด้านพลังงานที่ใหญ่ที่สุดในเอเชียตะวันออกเฉียงใต้',
      w8_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w9_t: 'งานธุรกิจพิชชิ่ง “Sushi Pitch” โดย JETRO กรุงเทพฯ',
      w9_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w10_t: 'วางแผน ออกแบบ ก่อสร้าง ประชาสัมพันธ์ และบริหาร “Techsauce” หนึ่งในงานแสดงสินค้าไอทีที่ใหญ่ที่สุดในเอเชียตะวันออกเฉียงใต้',
      w10_c: 'Tokyo, Fukuoka-City, JETRO',
      w11_t: 'จัดอีเวนต์สาธารณะให้เป็นประสบการณ์ที่ดึงดูดผู้เข้าชม พร้อมสนับสนุนทุกด้านตั้งแต่การออกแบบพื้นที่ไปจนถึงการดำเนินงานอีเวนต์',
      w11_c: 'Caltex Thailand',
      w12_t: 'ทัวร์ธุรกิจจับคู่และเยี่ยมชมบริษัทด้านการลดคาร์บอนในญี่ปุ่นสำหรับสตาร์ทอัพไทย',
      w12_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w13_t: 'จัดระเบียบกิจกรรมที่เกี่ยวกับโครงการความยั่งยืนและการเปลี่ยนผ่านสู่ดิจิทัล (DX) ด้วยภาพ และสร้างแบนเนอร์นิทรรศการที่มีเอกลักษณ์แบรนด์เป็นหนึ่งเดียว',
      w13_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w14_t: 'ออกแบบเลย์เอาต์ที่ชัดเจนเพื่อแสดงความมุ่งมั่นด้าน ESG เช่น ภาชนะรีฟิลและความหลากหลายและการมีส่วนร่วม (D&I)',
      w14_c: 'Pola Inc.',
      w15_t: 'จัดทำเลย์เอาต์สิ่งพิมพ์ที่สื่อสารโครงการ ESG ได้อย่างชัดเจน รวมถึงภาชนะรีฟิลและมาตรการด้านความหลากหลายและการมีส่วนร่วม (D&I)',
      w15_c: 'Pola Inc.',
      w16_t: 'งานออกแบบที่ทำให้ “การสื่อสาร” มีชีวิตสำหรับผู้บริโภค',
      w16_c: 'Roadside Station Kohan-no-Sato Fukutomi',
      w17_t: 'แพลตฟอร์มครบวงจรสำหรับการสร้างเครดิต ลงทะเบียน ยื่นขอ และจำหน่าย พร้อมงานออกแบบ UI/UX ที่ลื่นไหล',
      w17_c: 'GreenCarbon Co., Ltd.',
      w18_t: 'สร้างเลย์เอาต์ที่สมดุลระหว่างความอ่านง่ายและความน่าเชื่อถือในมุมมอง UI/UX',
      w18_c: 'Iida Group Holdings',
      w19_t: 'การออกแบบเชิงกลยุทธ์เพื่อคุณค่าแบรนด์และการเติบโต',
      w19_c: 'Robit Inc.',
      w20_t: 'จัดระเบียบโครงการ ESG เช่น การทำงานแบบไร้กระดาษและความหลากหลาย ให้ได้เลย์เอาต์สิ่งพิมพ์ที่ชัดเจนและมีประสิทธิภาพ',
      w20_c: 'Infomart Corporation',
      w21_t: 'งานออกแบบเว็บไซต์ที่ให้ความสำคัญกับการมองเห็นและความอ่านง่าย เพื่อเพิ่มอัตราคอนเวอร์ชันสูงสุด',
      w21_c: 'Nikkei Inc. Nikkei Scout Asia Group',
      w22_t: 'วิเคราะห์ 3C ของลูกค้าและทำวิจัยตลาด ออกแบบเว็บไซต์โดยตั้งเป้าเพิ่มคอนเวอร์ชันอย่างมีนัยสำคัญ',
      w22_c: 'ORIX Corporation',
      w23_t: 'สร้างเว็บไซต์ที่มีโครงสร้างและการเขียนเรียบง่ายเข้าใจง่าย เป็นเครื่องมือทรงพลังสำหรับงานขาย',
      w23_c: 'Daiko Advertising Inc.',
      w24_t: 'ด้วยมาตรการ SEO และการเชื่อมต่อโซเชียล ทำให้การสอบถามเพิ่มขึ้นสิบเท่า และยอดขายเติบโตประมาณสามเท่า',
      w24_c: 'Ito Mikan Orchard',
      w25_t: 'รวบรวมความเห็นจากคุณแม่ที่มีประสบการณ์และวิเคราะห์ความต้องการ ออกแบบด้วยโครงสร้างที่ยึดผู้ใช้เป็นหลักเพื่อให้ได้อัตราคอนเวอร์ชัน (CVR) สูง!',
      w25_c: 'Baby Lease Co., Ltd. (Nice Baby)',
      w26_t: 'การนำทางออกแบบให้เข้าใจง่าย โดยให้ความสำคัญกับการเข้าถึงอย่างมาก',
      w26_c: 'Zurich Life Insurance Co., Ltd.',
      w27_t: 'เราสร้างงานออกแบบที่ตรงกับแบรนดิ้งของคลินิกอย่างสมบูรณ์ ด้วยคอนเซปต์ที่สะอาดและมินิมอล',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: 'สนใจปรึกษาโปรเจกต์ลักษณะนี้<br />หรือขอรับเอกสารผลงานเพิ่มเติม',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี', pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด', pf_doc: 'เอกสารบริการและผลงาน (PDF)', pf_recruit: 'ดูตำแหน่งที่เปิดรับ', to_voice: 'ดูเสียงตอบรับจากลูกค้า →',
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

    const catMap = CAT_LABELS[lang] || CAT_LABELS.ja;
    pills.forEach((p) => {
      const k = p.dataset.cat;
      if (catMap[k]) p.textContent = catMap[k];
    });
    if (searchInput) searchInput.placeholder = SEARCH_PH[lang] || SEARCH_PH.ja;
    cards.forEach((card) => {
      const w = card._cmsData;
      if (!w) {
        // cards written in the page (no CMS): titles use data-i18n, only the category is set here
        const label = card.querySelector('.wk-cat-label');
        if (label) label.textContent = catMap[(card.dataset.cats || '').split(' ')[0] || 'catalog'];
        return;
      }
      const titleText = w.title[lang] || w.title.ja || '';
      const h2 = card.querySelector('h2');
      if (h2) h2.textContent = titleText;
      const catEl = card.querySelector('.wk-cat-label');
      const primaryCat = String(w.cat || 'website').toLowerCase().split(/\s+/)[0];
      if (catEl) catEl.textContent = catMap[primaryCat] || primaryCat.toUpperCase();
      card.dataset.search = `${w.client || ''} ${titleText} ${catEl ? catEl.textContent : ''}`.toLowerCase();
    });
  };

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && i18n[saved] && saved !== 'ja') applyLang(saved);
  } catch (_) { }

  if (window.AltCMS && typeof window.AltCMS.fetchWorks === 'function') {
    window.AltCMS.fetchWorks().then((remoteWorks) => {
      const grid = document.getElementById('wkGrid');
      if (!grid || !remoteWorks || !remoteWorks.length) return;
      grid.innerHTML = '';
      cards.length = 0;
      const catMap = CAT_LABELS[currentLang] || CAT_LABELS.ja;
      const frag = document.createDocumentFragment();
      remoteWorks.forEach((w) => {
        const a = document.createElement('a');
        a.href = 'work-detail.html?cms=' + encodeURIComponent(w.id);
        a.className = 'wk-card is-anim-in';
        a.dataset.cats = w.cat || 'website';
        a._cmsData = w;
        const titleText = w.title[currentLang] || w.title.ja || '';
        const primaryCat = String(w.cat || 'website').toLowerCase().split(/\s+/)[0];
        const catLabel = catMap[primaryCat] || primaryCat.toUpperCase();
        a.dataset.search = `${w.client || ''} ${titleText} ${catLabel}`.toLowerCase();
        a.innerHTML = `
          <div class="wk-thumb"><img src="${w.image}" alt="${titleText.replace(/"/g, '&quot;')}" loading="lazy" style="object-position: ${w.imagePosX ?? 50}% ${w.imagePosY ?? 50}%" /></div>
          <div class="wk-body">
            <div class="wk-body-text">
              <span class="wk-client">${w.client || ''}</span>
              <h2>${titleText}</h2>
              <span class="wk-cat-label">${catLabel}</span>
            </div>
            <span class="wk-card-arrow" aria-hidden="true">→</span>
          </div>`;
        cards.push(a);
        frag.appendChild(a);
      });
      grid.appendChild(frag);
      renderGridPage();
    });
  }
})();
