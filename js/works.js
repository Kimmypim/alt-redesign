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
    ja: { catalog: '企業カタログ', all: 'すべて', website: 'Web制作', event: 'イベント運営', startup: 'スタートアップ支援', tour: '企業視察', sustainability: 'サステナビリティ', exhibition: '展示会', interpretation: '通訳・翻訳' },
    en: { catalog: 'Company Catalog', all: 'All', website: 'Web design', event: 'Events', startup: 'Startup support', tour: 'Business visits', sustainability: 'Sustainability', exhibition: 'Exhibitions', interpretation: 'Interpreting and translation' },
    th: { catalog: 'แคตตาล็อกองค์กร', all: 'ทั้งหมด', website: 'เว็บไซต์', event: 'การจัดงาน', startup: 'สตาร์ทอัพ', tour: 'ดูงานธุรกิจ', sustainability: 'ความยั่งยืน', exhibition: 'งานแสดงสินค้า', interpretation: 'ล่ามและแปลภาษา' },
  };
  const FILTER_LABEL = { ja: '分野で探す', en: 'Browse by service', th: 'เลือกตามบริการ' };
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
      wk_sub: 'ジェトロの展示会で、オルトは何を担当したのか。日経の企業情報サイトでは、どこを使いやすくしたのか。ご依頼の背景と、実際の仕事を紹介します。',
      w0_t: 'Sansan Globalの2026年海外事業戦略を紹介',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: 'どんな人と働くのかが見える採用サイト',
      w1_c: '株式会社ハマネツ',
      w2_t: '会場の雰囲気を生かしたステージの背景',
      w2_c: '日本貿易振興機構 バンコク事務所',
      w3_t: 'ジェトロの製造業向けDX・AI商談会を企画',
      w3_c: '日本貿易振興機構 バンコク事務所',
      w4_t: 'タイ企業の東京視察と商談を企画・運営',
      w4_c: '日本貿易振興機構 バンコク事務所',
      w5_t: '製造業向けDX・AIセミナーの参加案内サイト',
      w5_c: '日本貿易振興機構 バンコク事務所',
      w6_t: 'シンガポールの市場調査会社のWebデザイン',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'バンコクの街並みを描いたセミナーの舞台背景',
      w7_c: '三井住友銀行 バンコック支店',
      w8_t: 'ASEWで日本のエネルギー技術を紹介する展示',
      w8_c: '日本貿易振興機構 バンコク事務所',
      w9_t: '日タイの企業が交流するSUSHI PITCH',
      w9_c: '日本貿易振興機構 バンコク事務所',
      w10_t: 'Techsauceの日本パビリオン設計と運営',
      w10_c: '東京都・福岡市・JETRO',
      w11_t: 'トークとライブで迎える新アンバサダー発表会',
      w11_c: 'カルテックス（タイランド）',
      w12_t: 'タイ企業と訪ねた日本の脱炭素技術の開発現場',
      w12_c: '日本貿易振興機構 バンコク事務所',
      w13_t: 'JETROの支援事業を紹介する展示バナー',
      w13_c: '日本貿易振興機構 バンコク事務所',
      w14_t: '化粧品のリフィル容器から読み解くESG',
      w14_c: '株式会社 ポーラ',
      w15_t: '企業カタログで伝えるサステナビリティの実践',
      w15_c: '株式会社 ポーラ',
      w16_t: '東広島の道の駅「湖畔の里 福富」のWebサイト',
      w16_c: '道の駅 湖畔の里福富',
      w17_t: 'カーボンクレジットの仕組みを伝えるサイト',
      w17_c: 'GreenCarbon 株式会社',
      w18_t: '読みやすさを考えた住宅グループの企業案内',
      w18_c: '飯田グループホールディングス',
      w19_t: '製品と技術からものづくりを伝える企業サイト',
      w19_c: '株式会社ロビット',
      w20_t: '電子取引と職場の多様性から見るESG',
      w20_c: '株式会社 インフォマート',
      w21_t: '日経の企業情報サービスScoutAsiaを2言語で',
      w21_c: '株式会社 日本経済新聞社',
      w22_t: '競合11社を調べて制作した市場調査サービスのLP',
      w22_c: '株式会社 オリックス',
      w23_t: '商談で事例を見せながら話せるサービスサイト',
      w23_c: '株式会社 大広',
      w24_t: '収穫期以外も畑の様子が届くミカン園のサイト',
      w24_c: '株式会社 伊藤ミカン園',
      w25_t: '初めての出産準備に役立つカタログ請求ページ',
      w25_c: '株式会社 ベビーリース (ナイスベビー)',
      w26_t: '生命保険のサイトで迷わず使えるメニュー設計',
      w26_c: 'チューリッヒ生命保険株式会社',
      w27_t: '患者の目線で紹介するバンコクの歯科医院',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: '類似プロジェクトのご相談や<br />実績資料のご請求はこちらから。',
      contact_cta: '初回の無料相談を申し込む', pf_media: 'タイ進出・現地ビジネスの最新情報を発信', pf_doc: '会社案内をダウンロード（PDF）', pf_recruit: '採用・インターンの問い合わせ', to_voice: 'お客様の声を見る →',
      wm_cta: 'この実績について相談する', wm_close: '閉じる',
    },
    en: {
      nav_tagline: 'Designing businesses in Japan and Thailand', nav_about: 'About ALT',
      nav_company: 'Company',
      nav_message: 'From our founder', nav_service: 'Services',
      nav_process: 'Process', nav_works: 'Our work', nav_voice: 'Client stories', nav_members: 'Our team',
      nav_policy: 'Policy', nav_contact: 'Contact',
      wk_sub: 'What did we do for JETRO’s Japan Pavilion? How did we redesign the search filters on Nikkei’s ScoutAsia? Explore the briefs and the work behind each project.',
      w0_t: 'Sansan Global’s 2026 international strategy',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: 'A careers site to meet future colleagues',
      w1_c: 'HAMANETSU Co., Ltd',
      w2_t: 'A stage backdrop that fits the venue',
      w2_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w3_t: 'Planning JETRO’s DX and AI business meetings',
      w3_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w4_t: 'Company visits in Tokyo for Thai businesses',
      w4_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w5_t: 'A website for JETRO’s DX and AI seminar',
      w5_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w6_t: 'Web design for a Singapore research firm',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'Bangkok’s skyline on the seminar stage',
      w7_c: 'Sumitomo Mitsui Banking Corporation, Bangkok',
      w8_t: 'Japan’s energy pavilion at ASEW 2025',
      w8_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w9_t: 'SUSHI PITCH for Japanese and Thai businesses',
      w9_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w10_t: 'Designing the Japan Pavilion at Techsauce',
      w10_c: 'Tokyo, Fukuoka-City, JETRO',
      w11_t: 'A live show for a new brand ambassador',
      w11_c: 'Caltex Thailand',
      w12_t: 'Thai firms explore low-carbon tech in Japan',
      w12_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w13_t: 'Banners for two teams at JETRO Bangkok',
      w13_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w14_t: 'ESG through the lens of refillable packaging',
      w14_c: 'Pola Inc.',
      w15_t: 'Sustainability in a corporate brochure',
      w15_c: 'Pola Inc.',
      w16_t: 'Kohan no Sato Fukutomi’s visitor website',
      w16_c: 'Roadside Station Kohan-no-Sato Fukutomi',
      w17_t: 'A web guide to carbon credit services',
      w17_c: 'GreenCarbon Co., Ltd.',
      w18_t: 'A housing group’s corporate brochure',
      w18_c: 'Iida Group Holdings',
      w19_t: 'A manufacturer’s site for buyers and talent',
      w19_c: 'Robit Inc.',
      w20_t: 'Paperless transactions and diversity at work',
      w20_c: 'Infomart Corporation',
      w21_t: 'Nikkei’s bilingual ScoutAsia website',
      w21_c: 'Nikkei Inc. Nikkei Scout Asia Group',
      w22_t: 'A review of 11 rivals shaped ORIX’s site',
      w22_c: 'ORIX Corporation',
      w23_t: 'Case studies for sales conversations',
      w23_c: 'Daiko Advertising Inc.',
      w24_t: 'An orchard website beyond harvest season',
      w24_c: 'Ito Mikan Orchard',
      w25_t: 'Baby gear catalogue requests made easier',
      w25_c: 'Baby Lease Co., Ltd. (Nice Baby)',
      w26_t: 'Clearer navigation for a life insurance site',
      w26_c: 'Zurich Life Insurance Co., Ltd.',
      w27_t: 'A patient’s view of a Bangkok dental clinic',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: 'Planning a similar project?<br />Request our full portfolio or consult with us.',
      contact_cta: 'Request a free consultation', pf_media: 'Latest insights on Thailand market entry & local business', pf_doc: 'Download our profile (PDF)', pf_recruit: 'Ask about jobs and internships', to_voice: 'View Client Voices →',
      wm_cta: 'Discuss a Similar Project', wm_close: 'Close',
    },
    th: {
      nav_tagline: 'ออกแบบธุรกิจในไทยและญี่ปุ่น', nav_about: 'รู้จัก ALT',
      nav_company: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้ก่อตั้ง', nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน', nav_works: 'ผลงาน', nav_voice: 'เสียงจากลูกค้า', nav_members: 'ทีมงาน', nav_contact: 'ติดต่อเรา',
      wk_sub: 'ALT รับผิดชอบส่วนไหนของพาวิลเลียนญี่ปุ่นของเจโทร และปรับตัวกรองการค้นหาใน ScoutAsia ของนิกเคอิอย่างไร อ่านที่มาของโจทย์และงานที่เราทำในแต่ละโครงการ',
      w0_t: 'กลยุทธ์ธุรกิจต่างประเทศปี 2026 ของ Sansan Global',
      w0_c: 'Sansan Global (Thailand) Co., Ltd.',
      w1_t: 'เว็บไซต์รับสมัครงานที่พาไปรู้จักเพื่อนร่วมงาน',
      w1_c: 'HAMANETSU Co., Ltd',
      w2_t: 'ฉากเวทีที่เข้ากับบรรยากาศของสถานที่',
      w2_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w3_t: 'วางแผนงานจับคู่ธุรกิจ DX และ AI ของ JETRO',
      w3_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w4_t: 'จัดดูงานและเจรจาธุรกิจในโตเกียวให้บริษัทไทย',
      w4_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w5_t: 'เว็บไซต์แนะนำงานสัมมนา DX และ AI ของ JETRO',
      w5_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w6_t: 'ออกแบบเว็บให้บริษัทวิจัยตลาดในสิงคโปร์',
      w6_c: 'GLOBAL ANGLE Pte. Ltd.',
      w7_t: 'ฉากงานสัมมนาที่ถ่ายทอดทิวทัศน์กรุงเทพฯ',
      w7_c: 'Sumitomo Mitsui Banking Corporation, Bangkok',
      w8_t: 'พาวิลเลียนพลังงานญี่ปุ่นในงาน ASEW 2025',
      w8_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w9_t: 'SUSHI PITCH เวทีพบปะของบริษัทไทยและญี่ปุ่น',
      w9_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w10_t: 'ออกแบบและดูแลพาวิลเลียนญี่ปุ่นในงาน Techsauce',
      w10_c: 'Tokyo, Fukuoka-City, JETRO',
      w11_t: 'งานเปิดตัวแบรนด์แอมบาสเดอร์พร้อมการแสดงสด',
      w11_c: 'Caltex Thailand',
      w12_t: 'พาบริษัทไทยไปดูงานเทคโนโลยีลดคาร์บอนในญี่ปุ่น',
      w12_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w13_t: 'ออกแบบโรลอัปแนะนำงานของ JETRO สองฝ่าย',
      w13_c: 'Japan External Trade Organization (JETRO) Bangkok Office',
      w14_t: 'เล่าเรื่อง ESG ผ่านบรรจุภัณฑ์แบบรีฟิล',
      w14_c: 'Pola Inc.',
      w15_t: 'งานด้านความยั่งยืนในเอกสารแนะนำองค์กร',
      w15_c: 'Pola Inc.',
      w16_t: 'เว็บไซต์แนะนำจุดพักรถ Kohan no Sato Fukutomi',
      w16_c: 'Roadside Station Kohan-no-Sato Fukutomi',
      w17_t: 'เว็บแนะนำบริการด้านคาร์บอนเครดิต',
      w17_c: 'GreenCarbon Co., Ltd.',
      w18_t: 'ออกแบบเอกสารแนะนำกลุ่มธุรกิจที่อยู่อาศัย',
      w18_c: 'Iida Group Holdings',
      w19_t: 'เว็บแนะนำเทคโนโลยีและผลิตภัณฑ์ของผู้ผลิต',
      w19_c: 'Robit Inc.',
      w20_t: 'ธุรกรรมไร้กระดาษและความหลากหลายในที่ทำงาน',
      w20_c: 'Infomart Corporation',
      w21_t: 'เว็บไซต์สองภาษาของ ScoutAsia จากนิกเคอิ',
      w21_c: 'Nikkei Inc. Nikkei Scout Asia Group',
      w22_t: 'ศึกษาคู่แข่ง 11 รายก่อนทำเว็บบริการวิจัยตลาด',
      w22_c: 'ORIX Corporation',
      w23_t: 'เว็บที่ทีมขายใช้เล่าผ่านตัวอย่างผลงานจริง',
      w23_c: 'Daiko Advertising Inc.',
      w24_t: 'เว็บไซต์ที่เล่าเรื่องสวนส้มตลอดทั้งปี',
      w24_c: 'Ito Mikan Orchard',
      w25_t: 'หน้าขอแค็ตตาล็อกของใช้เด็กสำหรับพ่อแม่มือใหม่',
      w25_c: 'Baby Lease Co., Ltd. (Nice Baby)',
      w26_t: 'ออกแบบเมนูเว็บไซต์ประกันชีวิตให้ค้นหาง่าย',
      w26_c: 'Zurich Life Insurance Co., Ltd.',
      w27_t: 'คลินิกทันตกรรมในกรุงเทพฯ ผ่านมุมมองคนไข้',
      w27_c: 'Belix Dental Clinic',
      cta_h_html: 'สนใจปรึกษาโปรเจกต์ลักษณะนี้<br />หรือขอรับเอกสารผลงานเพิ่มเติม',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี', pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด', pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)', pf_recruit: 'สอบถามเรื่องงานและฝึกงาน', to_voice: 'ดูเสียงตอบรับจากลูกค้า →',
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
    document.getElementById('wkFilters')?.setAttribute('aria-label', FILTER_LABEL[lang] || FILTER_LABEL.ja);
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
