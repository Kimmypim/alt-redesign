/* =========================================================
   ALT Design Office — Client Voice Page Engine (voice.js)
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

  // 2. Category Filter + Count + Pagination (Matches Works)
  const filterBtns = document.querySelectorAll('#vpFilters .vp-pill');
  const cards = Array.from(document.querySelectorAll('#vpGrid .vp-card'));
  const countEl = document.getElementById('vpCount');
  const paginationEl = document.getElementById('vpPagination');
  const PAGE_SIZE = 9;
  let activeCat = 'all';
  let currentPage = 1;

  const renderVoicePage = () => {
    const matched = cards.filter((card) => activeCat === 'all' || card.dataset.category.split(' ').includes(activeCat));
    const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * PAGE_SIZE;
    cards.forEach((c) => {
      c.classList.add('is-hidden');
      c.classList.remove('is-anim-in');
    });
    matched.slice(start, start + PAGE_SIZE).forEach((c, idx) => {
      c.classList.remove('is-hidden');
      c.style.setProperty('--card-delay', `${idx * 80}ms`);
      void c.offsetWidth;
      c.classList.add('is-anim-in');
    });

    if (countEl) countEl.textContent = `${String(matched.length).padStart(2, '0')} STORIES`;

    if (paginationEl) {
      const visualPages = totalPages;
      let html = '';
      for (let i = 1; i <= visualPages; i++) {
        html += `<button type="button" class="vp-page-btn${i === currentPage ? ' is-active' : ''}" data-page="${i}">${i}</button>`;
      }
      html += `<button type="button" class="vp-page-btn" data-page="next" aria-label="Next page">→</button>`;
      paginationEl.innerHTML = html;
      paginationEl.querySelectorAll('.vp-page-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.page;
          currentPage = val === 'next' ? (currentPage % visualPages) + 1 : Number(val);
          if (currentPage <= totalPages) {
            renderVoicePage();
          } else {
            paginationEl.querySelectorAll('.vp-page-btn[data-page]').forEach((b) => {
              b.classList.toggle('is-active', Number(b.dataset.page) === currentPage);
            });
          }
          document.querySelector('.vp-filter-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter;
      currentPage = 1;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderVoicePage();
    });
  });

  renderVoicePage();

  // 3. Detailed Case Interviews Database (JP / EN / TH)
  const stories = {
    jetro: {
      img: '../assets/images/voice/sansan-clean.webp',
      meta: ['2026 Series · 3 Events', '11 Pitching Companies', 'Glowfish Sathorn', 'jetro-dx.com'],
      ja: {
        cat: 'タイ進出支援',
        org: 'JETRO BANGKOK — MANUFACTURING DX & AI 2026',
        quote: '「企画・集客から11社ピッチ・商談フォローまで一貫して完遂」',
        challenge: 'タイの製造業におけるDX・AI導入ニーズが高まる一方、日本のソリューション企業とタイ現地の意思決定者を効率よく接続し、単発イベントで終わらせない継続的な商談創出の仕組みが求められていました。',
        approach: '2026年の全3回シリーズ（9月・10月・12月）を通じ、Glowfish PLAZA Sathornでの会場運営、日本企業11社のピッチ演出、タイ企業へのアウトリーチ、事前・当日のB2Bビジネスマッチング、さらに商談後のフォローアップまでバンコク主導で一貫実行しました。',
        outcome: '3回連続で高い参加満足度と具体的なB2B商談機会を創出。日本企業のタイ製造業向けDX・AI展開のハブとして機能する連続プログラムへと成長しました。',
      },
      en: {
        cat: 'Market Entry',
        org: 'JETRO BANGKOK — MANUFACTURING DX & AI 2026',
        quote: '“Seamless execution from concept and outreach to 11 company pitches and B2B follow-up.”',
        challenge: 'While demand for DX and AI solutions in Thai manufacturing is accelerating, connecting Japanese tech providers directly with local decision-makers requires sustained outreach beyond a one-off seminar.',
        approach: 'Across the three-part 2026 series (Sep / Oct / Dec) at Glowfish Sathorn, ALT led program planning, local outreach, 11 Japanese company pitches, on-site B2B matching, and post-event follow-through.',
        outcome: 'Delivered consistent high-intent B2B meetings across all three editions, establishing a repeatable platform for Japanese DX/AI entry into Thailand.',
      },
      th: {
        cat: 'ขยายตลาดไทย',
        org: 'JETRO BANGKOK — MANUFACTURING DX & AI 2026',
        quote: '“ดูแลครบวงจรตั้งแต่วางคอนเซปต์ ดึงผู้เข้าร่วม พิตช์ 11 บริษัท จนถึงติดตามผลเจรจาธุรกิจ”',
        challenge: 'ภาคการผลิตไทยมีความต้องการนำ DX และ AI มาใช้เพิ่มขึ้นอย่างรวดเร็ว แต่การเชื่อมโยงผู้ให้บริการเทคโนโลยีจากญี่ปุ่นกับผู้มีอำนาจตัดสินใจในไทยให้เกิดดีลจริงจำเป็นต้องมีทีมหน้างานที่เข้าใจบริบททั้งสองประเทศ',
        approach: 'ตลอดซีรีส์ทั้ง 3 ครั้งในปี 2026 ณ Glowfish Sathorn ทีม ALT รับผิดชอบตั้งแต่วางแผนงาน ติดต่อองค์กรเป้าหมาย บริหารเวที Pitch ของบริษัทญี่ปุ่น 11 แห่ง จัดจับคู่ธุรกิจ B2B และติดตามผลหลังงานอย่างต่อเนื่อง',
        outcome: 'สร้างโอกาสการเจรจาธุรกิจ B2B คุณภาพสูงต่อเนื่องทั้ง 3 ครั้ง กลายเป็นแพลตฟอร์มหลักสำหรับบริษัท DX/AI ญี่ปุ่นในการขยายตลาดสู่ภาคการผลิตไทย',
      },
    },
    pavilion: {
      img: '../assets/images/voice/hamanetsu-clean.webp',
      meta: ['Techsauce Global Summit 2025', '13 Japanese Startups', 'Tokyo · Fukuoka · JETRO', 'Sushi Pitch'],
      ja: {
        cat: '展示会・イベント',
        org: 'JAPAN PAVILION — TECHSAUCE GLOBAL SUMMIT 2025',
        quote: '「パビリオン設計・施工からSushi Pitch・商談創出まで一気通貫」',
        challenge: '東南アジア最大級のテックカンファレンスにおいて、東京都・福岡市・JETROの計13社の日本スタートアップが埋もれることなく存在感を発揮し、タイ企業・投資家との実商談につなげる必要がありました。',
        approach: 'ジャパンパビリオンの空間コンセプト設計・施工管理から、注目を集める名物企画「Sushi Pitch」の演出・運営、出展社サポート、現地企業とのB2Bマッチングまでを1チームで統括しました。',
        outcome: '会場内でも際立つパビリオン空間と活発なピッチステージを実現し、出展スタートアップ13社それぞれに対して質の高いパートナー候補との接点を創出しました。',
      },
      en: {
        cat: 'Exhibitions',
        org: 'JAPAN PAVILION — TECHSAUCE GLOBAL SUMMIT 2025',
        quote: '“End-to-end pavilion design, build, Sushi Pitch production, and B2B deal creation.”',
        challenge: 'At Southeast Asia’s flagship tech summit, 13 Japanese startups supported by Tokyo, Fukuoka, and JETRO needed standout presence and structured B2B deal flow.',
        approach: 'ALT unified pavilion creative direction, construction management, Sushi Pitch stage production, exhibitor operations, and curated local business matching.',
        outcome: 'Created a high-traffic Japan Pavilion and lively pitch showcase that generated concrete local partner and investor meetings for all 13 startups.',
      },
      th: {
        cat: 'งานแสดงสินค้า',
        org: 'JAPAN PAVILION — TECHSAUCE GLOBAL SUMMIT 2025',
        quote: '“ออกแบบ-ก่อสร้างพาวิลเลียน Sushi Pitch และสร้างดีลเจรจาธุรกิจครบจบในทีมเดียว”',
        challenge: 'ในงานเทคระดับภูมิภาคอย่าง Techsauce Global Summit สตาร์ทอัพญี่ปุ่น 13 รายจากโตเกียว ฟุกุโอกะ และ JETRO ต้องการพื้นที่ที่โดดเด่นพร้อมระบบจับคู่ธุรกิจที่เห็นผลจริง',
        approach: 'ทีม ALT ดูแลครบวงจรตั้งแต่ออกแบบคอนเซปต์ ควบคุมงานก่อสร้างพาวิลเลียน ผลิตกิจกรรม Sushi Pitch สนับสนุนผู้จัดแสดง และนัดเจรจาธุรกิจ B2B หน้างาน',
        outcome: 'สร้างพื้นที่ Japan Pavilion ที่ดึงดูดผู้ร่วมงานจำนวนมาก และสร้างโอกาสการพบปะกับพันธมิตรและนักลงทุนในไทยอย่างเป็นรูปธรรมให้ทั้ง 13 สตาร์ทอัพ',
      },
    },
    tech: {
      img: '../assets/images/voice/vector-clean.webp',
      meta: ['Sansan Global', 'Zeroboard Thailand', 'Studist / Teachme Biz', 'B2B Localization'],
      ja: {
        cat: 'Web・デジタル',
        org: 'TECH & B2B ENTERPRISE CLIENTS IN THAILAND',
        quote: '「タイ市場に根ざしたローカライズと継続的なB2B開拓を実現」',
        challenge: '日本のSaaS・テクノロジーサービスをそのまま翻訳するだけでは、タイ現地の経営層や現場担当者の課題意識に響かず、リード獲得や商談化に結びつきにくい課題がありました。',
        approach: 'Sansan Global、Zeroboard、Studistなどの日系テクノロジー企業に対し、タイ市場の構造理解に基づくメッセージ設計、Web・クリエイティブ制作、現地パートナー接続を統合的に支援しました。',
        outcome: 'タイ現地企業に自然に伝わるブランドコミュニケーションと、展示会・デジタル施策を連動させた継続的なB2Bリード創出基盤を構築しました。',
      },
      en: {
        cat: 'Web & Digital',
        org: 'TECH & B2B ENTERPRISE CLIENTS IN THAILAND',
        quote: '“Grounded local market positioning paired with sustained B2B partner outreach.”',
        challenge: 'Direct translation of Japanese SaaS messaging rarely resonates with Thai enterprise buyers without local business context and on-the-ground partner follow-through.',
        approach: 'For leaders including Sansan Global, Zeroboard, and Studist, ALT combined market positioning, localized web & marketing design, and local B2B partner outreach.',
        outcome: 'Established credible local brand positioning and a repeatable B2B lead and partnership pipeline in Thailand.',
      },
      th: {
        cat: 'เว็บและดิจิทัล',
        org: 'TECH & B2B ENTERPRISE CLIENTS IN THAILAND',
        quote: '“โลคัลไลซ์ให้เข้ากับตลาดไทยจริง พร้อมขยายเครือข่ายพันธมิตร B2B อย่างต่อเนื่อง”',
        challenge: 'การแปลสื่อของธุรกิจ SaaS และเทคโนโลยีจากญี่ปุ่นแบบตรงตัวมักไม่ตอบโจทย์บริบทและปัญหาจริงขององค์กรในไทย ทำให้การสร้างลีดและการปิดการขาย B2B เป็นไปได้ช้า',
        approach: 'สำหรับองค์กรชั้นนำอย่าง Sansan Global, Zeroboard และ Studist ทีม ALT ผสานการวางกลยุทธ์สื่อสารให้เข้ากับตลาดไทย การออกแบบเว็บไซต์และสื่อดิจิทัล พร้อมการเชื่อมต่อพันธมิตร B2B ในพื้นที่',
        outcome: 'สร้างภาพลักษณ์แบรนด์ที่น่าเชื่อถือในตลาดไทย พร้อมระบบสร้างลีดและขยายพันธมิตร B2B อย่างต่อเนื่อง',
      },
    },
    asew: {
      img: '../assets/images/about-expo.jpg',
      meta: ['ASEW 2025 · 9 Exhibitors', 'JETRO Bangkok', 'Japan Business Tour', 'TAT License 11/14322'],
      ja: {
        cat: '展示会・イベント',
        org: 'JETRO BANGKOK — ASEW 2025 & JAPAN BUSINESS TOUR',
        quote: '「脱炭素ジャパンパビリオン運営とタイ企業の訪日視察ミッションを連動」',
        challenge: '脱炭素・エネルギー分野での日タイ連携を進めるため、バンコクでの展示会出展だけでなく、タイ企業・スタートアップが日本企業を直接訪問して協業を深める双方向の取り組みが必要でした。',
        approach: 'Asia Sustainable Energy Week 2025でのジャパンパビリオン（9社）の企画設計・施工管理・出展支援に加え、タイ旅行業ライセンス（TAT 11/14322）を活かしたJapan Business Tourの運営・商談アレンジを実施しました。',
        outcome: '展示会での初期接点と訪日ビジネスツアーでの深い経営層対話を組み合わせ、脱炭素領域での具体的な日タイ協業プロジェクトを後押ししました。',
      },
      en: {
        cat: 'Exhibitions',
        org: 'JETRO BANGKOK — ASEW 2025 & JAPAN BUSINESS TOUR',
        quote: '“Linking the decarbonization Japan Pavilion with a curated Japan Business Tour.”',
        challenge: 'Advancing Japan–Thailand decarbonization partnerships required both a strong Bangkok exhibition presence and reciprocal corporate visits in Japan.',
        approach: 'ALT managed the 9-exhibitor Japan Pavilion at Asia Sustainable Energy Week 2025 and delivered the JETRO Japan Business Tour for Thai companies (backed by TAT License No. 11/14322).',
        outcome: 'Connected Thai corporate leaders directly with Japanese decarbonization innovators across both countries.',
      },
      th: {
        cat: 'งานแสดงสินค้า',
        org: 'JETRO BANGKOK — ASEW 2025 & JAPAN BUSINESS TOUR',
        quote: '“ผสานงานพาวิลเลียนด้านลดคาร์บอนเข้ากับคณะดูงานธุรกิจที่ประเทศญี่ปุ่นอย่างลงตัว”',
        challenge: 'การผลักดันความร่วมมือด้านพลังงานสะอาดและ Decarbonization ระหว่างไทย–ญี่ปุ่นต้องอาศัยทั้งเวทีจัดแสดงในกรุงเทพฯ และการพาผู้ประกอบการไทยไปเจรจาธุรกิจถึงองค์กรในญี่ปุ่น',
        approach: 'ทีม ALT บริหาร Japan Pavilion (9 บริษัท) ในงาน ASEW 2025 ตั้งแต่คอนเซปต์จนถึงก่อสร้าง พร้อมจัด Japan Business Tour สำหรับบริษัทและสตาร์ทอัพไทยภายใต้ใบอนุญาต TAT No. 11/14322',
        outcome: 'เชื่อมโยงผู้บริหารไทยกับนวัตกรด้านพลังงานสะอาดของญี่ปุ่นทั้งสองฝั่ง เกิดการต่อยอดความร่วมมือเชิงพาณิชย์จริง',
      },
    },
    sync: {
      img: '../assets/images/works-stage.jpg',
      meta: ['26 June 2026 · Bangkok', 'Host: NIKKEI BP', 'Co-host: FOURDIGIT · NIA', 'SITE 2026'],
      ja: {
        cat: '共創プラットフォーム',
        org: 'SYNC DESIGN & INNOVATION AT SITE 2026',
        quote: '「デザインとビジネスが交差する日タイ共創の場をバンコクで実現」',
        challenge: '日本とタイのビジネス・デザイン・テクノロジーのリーダーが一堂に会し、単なる交流を超えて実際の協業を生み出すフラッグシップの場づくりが求められていました。',
        approach: 'NIKKEI BP主催、FOURDIGIT・NIA共催の「SYNC Design & Innovation at SITE 2026」において、バンコク現地での企画連携・運営、在タイ日本国大使公邸レセプション、デザイン企業ミートアップを推進しました。',
        outcome: '日タイ双方のトップリーダーとイノベーターが集結し、デザイン経営と越境イノベーションの新たな共創コミュニティが誕生しました。',
      },
      en: {
        cat: 'Co-Creation',
        org: 'SYNC DESIGN & INNOVATION AT SITE 2026',
        quote: '“Creating a flagship Japan–Thailand co-creation platform where design meets business.”',
        challenge: 'Leaders across business, design, and technology in Japan and Thailand needed a dedicated platform in Bangkok to spark real cross-border collaboration.',
        approach: 'Working alongside Host NIKKEI BP and Co-hosts FOURDIGIT and NIA at SITE 2026, ALT supported local execution, the Japanese Ambassador’s residence reception, and the Design Company Meetup.',
        outcome: 'Brought together top executives and design leaders from both nations, launching a vibrant Japan–Thailand co-creation community.',
      },
      th: {
        cat: 'แพลตฟอร์มความร่วมมือ',
        org: 'SYNC DESIGN & INNOVATION AT SITE 2026',
        quote: '“สร้างเวที Co-creation ไทย–ญี่ปุ่นที่ผสานดีไซน์และธุรกิจเข้าด้วยกัน ณ กรุงเทพฯ”',
        challenge: 'ผู้นำด้านธุรกิจ ดีไซน์ และเทคโนโลยีจากไทยและญี่ปุ่นต้องการเวทีหลักในกรุงเทพฯ ที่เปิดพื้นที่ให้เกิดการร่วมมือทางธุรกิจและนวัตกรรมอย่างแท้จริง',
        approach: 'ร่วมขับเคลื่อนงาน SYNC Design & Innovation at SITE 2026 กับ NIKKEI BP, FOURDIGIT และ NIA รวมถึงงานเลี้ยงรับรอง ณ ทำเนียบเอกอัครราชทูตญี่ปุ่นฯ และ Design Company Meetup',
        outcome: 'รวมผู้นำองค์กรและนักออกแบบแถวหน้าของทั้งสองประเทศ เกิดเครือข่ายความร่วมมือข้ามพรมแดนที่เข้มแข็ง',
      },
    },
    enterprise: {
      img: '../assets/images/service-networking.jpg',
      meta: ['SMBC Bangkok / SBCS', 'Caltex Thailand', 'Strategic Advisory', '20+ Years Experience'],
      ja: {
        cat: 'タイ進出支援',
        org: 'ENTERPRISE & FINANCIAL PARTNERS IN THAILAND',
        quote: '「20年以上の現地知見と経営層ネットワークで新規事業を加速」',
        challenge: '大企業・金融機関によるタイでの新規事業開発やパートナーシップ構築では、信頼できる現地キーパーソンへのアクセスと、スピード感のあるフィージビリティ検証が不可欠でした。',
        approach: '2004年以降20年以上のタイ実務・研究知見と戦略パートナー・アドバイザー網を活かし、市場調査、ビジネスモデル検証、現地経営層とのリレーション構築を伴走支援しました。',
        outcome: '意思決定のスピードと精度を高め、タイ市場における信頼基盤の確立と継続的な事業成長に貢献しています。',
      },
      en: {
        cat: 'Market Entry',
        org: 'ENTERPRISE & FINANCIAL PARTNERS IN THAILAND',
        quote: '“Accelerating new initiatives through 20+ years of local insight and executive networks.”',
        challenge: 'Enterprise and financial organizations expanding in Thailand require trusted executive access and pragmatic feasibility validation.',
        approach: 'Drawing on 20+ years of on-the-ground experience since 2004 and local strategic advisors, ALT supported market research, partner discovery, and executive engagement.',
        outcome: 'Enabled faster, higher-confidence market decisions and durable local partnerships in Thailand.',
      },
      th: {
        cat: 'ขยายตลาดไทย',
        org: 'ENTERPRISE & FINANCIAL PARTNERS IN THAILAND',
        quote: '“เร่งสปีดธุรกิจใหม่ด้วยความเข้าใจตลาดไทยกว่า 20 ปีและเครือข่ายระดับผู้บริหาร”',
        challenge: 'องค์กรขนาดใหญ่และสถาบันการเงินที่ขยายธุรกิจในไทยต้องการทั้งข้อมูลความเป็นไปได้เชิงลึกและการเข้าถึงผู้บริหารพันธมิตรในพื้นที่ที่น่าเชื่อถือ',
        approach: 'ด้วยประสบการณ์ในไทยกว่า 20 ปีตั้งแต่ปี 2004 และเครือข่ายพันธมิตรเชิงกลยุทธ์ ทีม ALT สนับสนุนตั้งแต่งานวิจัยตลาด คัดเลือกคู่ค้า จนถึงการสร้างความสัมพันธ์ระดับผู้บริหาร',
        outcome: 'ช่วยให้องค์กรตัดสินใจขยายตลาดได้อย่างแม่นยำ รวดเร็ว และสร้างรากฐานพันธมิตรที่มั่นคงในประเทศไทย',
      },
    },
  };

  // 4. Story Reader Modal
  const storyModal = document.getElementById('storyModal');
  const smImg = document.getElementById('smImg');
  const smCat = document.getElementById('smCat');
  const smOrg = document.getElementById('smOrg');
  const smQuote = document.getElementById('smQuote');
  const smMeta = document.getElementById('smMeta');
  const smChallenge = document.getElementById('smChallenge');
  const smApproach = document.getElementById('smApproach');
  const smOutcome = document.getElementById('smOutcome');

  const openStory = (key) => {
    const data = stories[key];
    if (!data || !storyModal) return;
    const t = data[currentLang] || data.ja;
    smImg.src = data.img;
    smImg.alt = t.org;
    smCat.textContent = t.cat;
    smOrg.textContent = t.org;
    smQuote.textContent = t.quote;
    smMeta.innerHTML = data.meta.map((m) => `<span class="story-meta-pill">${m}</span>`).join('');
    smChallenge.textContent = t.challenge;
    smApproach.textContent = t.approach;
    smOutcome.textContent = t.outcome;
    storyModal.classList.add('open');
    storyModal.setAttribute('aria-hidden', 'false');
  };

  const closeStory = () => {
    storyModal?.classList.remove('open');
    storyModal?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-story').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const key = el.dataset.story || 'jetro';
      window.location.href = `voice-detail.html?id=${encodeURIComponent(key)}`;
    });
  });
  document.getElementById('closeStoryModal')?.addEventListener('click', closeStory);
  document.getElementById('closeStoryBtn')?.addEventListener('click', closeStory);
  storyModal?.addEventListener('click', (e) => { if (e.target === storyModal) closeStory(); });

  // 5. Contact: header buttons and the story CTA go to the contact page
  document.querySelectorAll('.js-open-contact').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'contact.html'; }));
  document.querySelector('.js-story-to-contact')?.addEventListener('click', () => { window.location.href = 'contact.html'; });

  // 6. Trilingual i18n (synced with localStorage 'alt_lang')
  const i18n = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援', nav_about: '私たちについて',
      nav_message: '代表ご挨拶', nav_service: 'サービス',
      nav_process: '作業の流れ', nav_market: 'プロセス', nav_works: '制作実績', nav_voice: 'お客様の声', nav_company: '会社概要', nav_members: 'コアメンバー',
      vp_sub: 'お客様の声',
      vp_lead: '公的機関の連続マッチング企画から、ジャパンパビリオン運営、日系テクノロジー企業のタイ市場展開まで。戦略と現地実行を共創したパートナーの皆様からの評価とプロジェクト詳細をご紹介します。',
      vp_back: 'トップページのVOICEへ戻る',
      stat_1: 'グループ累計プロジェクト実績', stat_2: 'タイでの実務・研究経験（年）', stat_3: '公開中の主要パートナー事例',
      cat_market: 'タイ進出支援', cat_event: '展示会・イベント', cat_web: 'Web・デジタル', cat_co: '共創プラットフォーム',
      f_all: 'すべて', all_title: 'すべてのパートナーの声', read_full: '詳細インタビューを読む', read_short: '詳細を見る →',
      f_quote: '「企画・集客から11社ピッチ・商談フォローまで一貫して完遂」',
      f_desc: '2026年「タイ製造業DX・AI」全3回シリーズにて、Glowfish Sathornでの現地開催、日本企業11社のピッチ運営、アウトリーチ・マッチングから事後フォローまで現場主導で支援いただきました。',
      c0_q: '「企画・集客から11社ピッチ・商談フォローまで一貫して完遂」', c0_d: '2026年「タイ製造業DX・AI」全3回シリーズにて、Glowfish Sathornでの現地開催・11社ピッチ運営・商談マッチング・事後フォローまで現場主導で支援。',
      c1_q: '「パビリオン設計・施工からSushi Pitch・商談創出まで一気通貫」', c1_d: 'Techsauce Global Summit 2025（東京都・福岡市・JETRO／13社）にて、展示コンセプト設計・施工管理・Sushi Pitch演出・ビジネスマッチングを統括。',
      c2_q: '「タイ市場に根ざしたローカライズと継続的なB2B開拓を実現」', c2_d: 'Sansan Global、Zeroboard、Studistをはじめとする日系テクノロジー企業のタイ展開において、市場理解・Webコミュニケーション・現地パートナー接続を推進。',
      c3_q: '患者目線に立った丁寧なサポートにより、クリニックの強みを発信でき、集客が拡大しました。現在は二号店出店を進めています。',
      c4_q: '3ヶ月という短期間で117％の売上アップを達成。地域の魅力を引き出しながら丁寧に対応していただき、本当に感謝しています。',
      c5_q: '費用対効果が他社と比べて圧倒的に高かったです。あやふやな点もプロの視点から具体的にご提案いただきました。',
      c6_q: 'イメージを伝えることでデザインの提案がしっかりと返ってきました。価格面とクオリティのバランスも良かったです。',
      c7_q: 'SNS施策でお問い合わせは10倍、注文は約3倍に増加。フォロワーの増加や検索上位表示など、集客面でしっかり成果を感じています。',
      c8_q: '課題整理から商品リストの大規模改善、SEO対策まで、一貫して伴走していただける、頼れるビジネスパートナーです。',
      cta_h_html: '貴社のタイ・日本越境プロジェクトも、<br />まずはお気軽にご相談ください。',
      contact_cta: 'お問い合わせ・無料相談はこちら', pf_media: 'タイ進出・現地ビジネスの最新情報を発信', pf_doc: 'サービス概要・支援事例資料ダウンロード', pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中', back_home: 'トップページへ戻る',
      sm_h_challenge: '背景・課題 / Challenge', sm_h_approach: 'ALTの支援内容 / Approach & Delivery', sm_h_outcome: '成果・パートナー評価 / Outcome', sm_cta: 'この事例について相談する', sm_close: '閉じる',
    },
    en: {
      nav_tagline: 'Tokyo × Bangkok · Japan–Thailand Business Design', nav_about: 'About Us',
      nav_message: 'Message', nav_service: 'Services',
      nav_process: 'Process', nav_market: 'Process', nav_works: 'Works', nav_voice: 'Voices', nav_company: 'Company', nav_members: 'Core Members',
      vp_sub: 'Client Voice',
      vp_lead: 'From public-sector DX series and Japan Pavilions to localized B2B expansion for Japanese tech leaders—explore how our partners evaluate working with ALT.',
      vp_back: 'Back to Home VOICE Section',
      stat_1: 'Group project experience', stat_2: 'Years of Thailand experience', stat_3: 'Featured partner stories',
      cat_market: 'Market Entry', cat_event: 'Exhibitions', cat_web: 'Web & Digital', cat_co: 'Co-Creation',
      f_all: 'All', all_title: 'All Partner Stories', read_full: 'Read Full Interview', read_short: 'Read More →',
      f_quote: '“Seamless execution from concept and outreach to 11 company pitches and B2B follow-up.”',
      f_desc: 'Across the three-part 2026 Thailand Manufacturing DX & AI Series at Glowfish Sathorn, ALT led local operations, 11 company pitches, B2B matching, and post-event follow-up.',
      c0_q: '“Seamless execution from concept and outreach to 11 company pitches and B2B follow-up.”', c0_d: 'Led local operations, 11 Japanese company pitches, outreach, matching, and post-event follow-up across all three 2026 editions.',
      c1_q: '“End-to-end pavilion design, build, Sushi Pitch production, and B2B deal creation.”', c1_d: 'Unified pavilion creative direction, construction, Sushi Pitch production, and business matching for 13 startups at Techsauce 2025.',
      c2_q: '“Grounded local market positioning paired with sustained B2B partner outreach.”', c2_d: 'Supported Sansan Global, Zeroboard, and Studist with Thai market positioning, localized web communications, and B2B outreach.',
      c3_q: 'Through patient-centered support, we clearly communicated our clinic’s strengths and expanded bookings—now preparing our second branch.',
      c4_q: 'Achieved 117% sales growth within just 3 months while authentically highlighting our region’s charm.',
      c5_q: 'Outstanding cost performance compared to other agencies, with concrete professional proposals even for ambiguous ideas.',
      c6_q: 'Simply sharing our vision brought back spot-on design proposals with an ideal balance of quality and budget.',
      c7_q: 'Inquiries grew 10x and orders nearly 3x through SNS initiatives, driving strong follower growth and top search rankings.',
      c8_q: 'A dependable business partner supporting us end-to-end from issue structuring and large-scale catalog redesign to SEO.',
      cta_h_html: 'Planning a Japan–Thailand initiative?<br />Let’s start a conversation.',
      contact_cta: 'Contact Us for a Free Consultation', pf_media: 'Latest insights on Thailand market entry & local business', pf_doc: 'Download our service overview & case study deck', pf_recruit: 'Join our Tokyo & Bangkok cross-border team', back_home: 'Back to Home',
      sm_h_challenge: 'Background & Challenge', sm_h_approach: 'ALT Approach & Delivery', sm_h_outcome: 'Outcome & Impact', sm_cta: 'Discuss a Similar Project', sm_close: 'Close',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ · พันธมิตรธุรกิจไทย–ญี่ปุ่น', nav_about: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้บริหาร', nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน', nav_market: 'กระบวนการ', nav_works: 'ผลงาน', nav_voice: 'ความคิดเห็นจากลูกค้า', nav_company: 'ข้อมูลบริษัท', nav_members: 'ทีมผู้บริหาร', nav_contact: 'ติดต่อเรา',
      vp_sub: 'ความคิดเห็นจากลูกค้า',
      vp_lead: 'ตั้งแต่โครงการภาครัฐ งาน Japan Pavilion ไปจนถึงการขยายตลาด B2B ขององค์กรเทคโนโลยีญี่ปุ่นในไทย ดูรายละเอียดและเรื่องราวความสำเร็จของพันธมิตรที่ร่วมงานกับ ALT',
      vp_back: 'กลับไปยังส่วน VOICE หน้าแรก',
      stat_1: 'ประสบการณ์โปรเจกต์สะสมในกลุ่มบริษัท', stat_2: 'ประสบการณ์ปฏิบัติงานในไทย (ปี)', stat_3: 'เคสเสียงตอบรับจากพันธมิตร',
      cat_market: 'ขยายตลาดไทย', cat_event: 'งานแสดงสินค้า', cat_web: 'เว็บและดิจิทัล', cat_co: 'แพลตฟอร์มความร่วมมือ',
      f_all: 'ทั้งหมด', all_title: 'เสียงตอบรับทั้งหมดจากพันธมิตร', read_full: 'อ่านบทสัมภาษณ์ฉบับเต็ม', read_short: 'ดูรายละเอียด →',
      f_quote: '“ดูแลครบวงจรตั้งแต่วางคอนเซปต์ ดึงผู้เข้าร่วม พิตช์ 11 บริษัท จนถึงติดตามผลเจรจาธุรกิจ”',
      f_desc: 'ในซีรีส์ Thailand Manufacturing DX & AI 2026 ทั้ง 3 ครั้งที่ Glowfish Sathorn ทีม ALT ดูแลการดำเนินงานหน้างาน พิตช์ 11 บริษัทญี่ปุ่น การจับคู่ธุรกิจ และติดตามผลอย่างต่อเนื่อง',
      c0_q: '“ดูแลครบวงจรตั้งแต่วางคอนเซปต์ ดึงผู้เข้าร่วม พิตช์ 11 บริษัท จนถึงติดตามผลเจรจาธุรกิจ”', c0_d: 'ดูแลการดำเนินงานหน้างาน พิตช์ 11 บริษัทญี่ปุ่น การจับคู่ธุรกิจ B2B และติดตามผลตลอดซีรีส์ปี 2026 ทั้ง 3 ครั้ง',
      c1_q: '“ออกแบบ-ก่อสร้างพาวิลเลียน Sushi Pitch และสร้างดีลเจรจาธุรกิจครบจบในทีมเดียว”', c1_d: 'บริหาร Japan Pavilion (13 สตาร์ทอัพ) งาน Techsauce Global Summit 2025 ครบทั้งออกแบบ ก่อสร้าง Sushi Pitch และจับคู่ธุรกิจ',
      c2_q: '“โลคัลไลซ์ให้เข้ากับตลาดไทยจริง พร้อมขยายเครือข่ายพันธมิตร B2B อย่างต่อเนื่อง”', c2_d: 'สนับสนุน Sansan Global, Zeroboard และ Studist ทั้งด้านความเข้าใจตลาด การสื่อสารเว็บไซต์ และการเชื่อมโยงพันธมิตรในไทย',
      c3_q: 'ด้วยการดูแลที่ใส่ใจมุมมองคนไข้ ทำให้สื่อสารจุดแข็งของคลินิกได้ชัดเจนจนยอดผู้มาใช้บริการเติบโต และกำลังเตรียมเปิดสาขาที่ 2',
      c4_q: 'ยอดขายเพิ่มขึ้น 117% ภายในระยะเวลาเพียง 3 เดือน พร้อมดึงเสน่ห์ของท้องถิ่นออกมาได้อย่างลงตัว',
      c5_q: 'คุ้มค่ากว่าบริษัทอื่นอย่างเห็นได้ชัด แม้ประเด็นที่ยังไม่ชัดเจนก็ได้รับข้อเสนอแนะเชิงลึกแบบมืออาชีพ',
      c6_q: 'เพียงสื่อสารภาพในใจก็ได้ข้อเสนอดีไซน์ที่ตรงจุด พร้อมความสมดุลที่ดีเยี่ยมระหว่างราคาและคุณภาพ',
      c7_q: 'กลยุทธ์ SNS ช่วยเพิ่มยอดติดต่อสอบถาม 10 เท่า และยอดสั่งซื้อเกือบ 3 เท่า พร้อมอันดับการค้นหาที่ดีขึ้นอย่างชัดเจน',
      c8_q: 'พาร์ทเนอร์ธุรกิจที่ไว้ใจได้ ดูแลต่อเนื่องตั้งแต่จัดโครงสร้างปัญหา ปรับปรุงรายการสินค้าครั้งใหญ่ ไปจนถึง SEO',
      cta_h_html: 'กำลังวางแผนขยายธุรกิจไทย–ญี่ปุ่นอยู่หรือไม่?<br />ปรึกษาทีมงานของเราได้ฟรี',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี', pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด', pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา', pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา', back_home: 'กลับสู่หน้าแรก',
      sm_h_challenge: 'โจทย์และความท้าทาย', sm_h_approach: 'แนวทางการดำเนินงานของ ALT', sm_h_outcome: 'ผลลัพธ์และเสียงตอบรับ', sm_cta: 'ปรึกษาโปรเจกต์ลักษณะนี้', sm_close: 'ปิด',
    },
  };

  Object.entries(window.VOICE_DATA || {}).forEach(([id, v]) => {
    ['ja', 'en', 'th'].forEach((l) => {
      i18n[l][`v_${id}_q`] = `“${v[l].title}”`;
      i18n[l][`v_${id}_d`] = v[l].desc;
    });
  });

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
    document.querySelectorAll('.vp-card[data-story]').forEach((card) => {
      const v = (window.VOICE_DATA || {})[card.dataset.story];
      const org = card.querySelector('.vp-card-org');
      const c = v && (v[lang] || v.en || v.ja);
      if (org && c && c.company) org.textContent = c.company;
    });
    const tEl = document.querySelector('.vp-title');
    if (tEl && dict.vp_title_html) tEl.innerHTML = dict.vp_title_html;
    const cEl = document.querySelector('.vp-cta h2');
    if (cEl && dict.cta_h_html) cEl.innerHTML = dict.cta_h_html;
  };

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && i18n[saved] && saved !== 'ja') applyLang(saved);
  } catch (_) { }

  // 7. Auto-open story modal if navigated via hash (e.g. voice.html#jetro)
  const hashKey = window.location.hash.replace('#', '');
  if (hashKey && stories[hashKey]) {
    setTimeout(() => openStory(hashKey), 250);
  }

  if (window.AltCMS && typeof window.AltCMS.fetchVoices === 'function') {
    window.AltCMS.fetchVoices().then((remoteVoices) => {
      const grid = document.getElementById('vpGrid');
      if (!grid || !remoteVoices || !remoteVoices.length) return;
      grid.innerHTML = '';
      const frag = document.createDocumentFragment();
      remoteVoices.forEach((v) => {
        const a = document.createElement('a');
        a.href = 'voice-detail.html?cms=' + encodeURIComponent(v.id);
        a.className = 'vp-card is-anim-in';
        a.dataset.cat = v.cat || 'web';
        const headline = v.headline[currentLang] || v.headline.ja || '';
        const bodyPlain = (v.body[currentLang] || v.body.ja || '').replace(/<[^>]+>/g, '');
        a.innerHTML = `
          <div class="vp-card-thumb"><img src="${v.image}" alt="${(v.company || '').replace(/"/g, '&quot;')}" loading="lazy" style="object-position: 50% ${v.imagePosY ?? 50}%" /></div>
          <div class="vp-card-body">
            <span class="vp-card-company">${v.company}</span>
            <h2 class="vp-card-quote">${headline}</h2>
            <p class="vp-card-desc">${bodyPlain}</p>
          </div>`;
        frag.appendChild(a);
      });
      grid.appendChild(frag);
    });
  }
})();
