(() => {
  'use strict';

  const CORE_MEMBERS = [
    {
      photo: '../assets/images/members/nobuto.jpg',
      name: { ja: '信藤 博之', en: 'Hiroyuki Nobuto', th: 'Hiroyuki Nobuto' },
      role: { ja: '代表取締役 / UXリサーチャー', en: 'CEO / UX Researcher', th: 'CEO / UX Researcher' },
    },
    {
      photo: '../assets/images/members/navarat.jpg',
      name: { ja: 'ナワラット', en: 'Navarat Pramuksan', th: 'นวรัตน์ ประมุขสรรค์' },
      role: { ja: 'CTO / データアナリスト', en: 'CTO / Data Analyst', th: 'CTO / Data Analyst' },
    },
    {
      photo: '../assets/images/members/sophawara.jpg',
      name: { ja: 'ソパワラ', en: 'Sophawara', th: 'โสภาวรา' },
      role: { ja: 'プロジェクトマネージャー', en: 'Project Manager', th: 'Project Manager' },
    },
    {
      photo: '../assets/images/members/mind.jpg',
      name: { ja: 'マインド', en: 'Mind', th: 'มายด์' },
      role: { ja: 'ブランディングプランナー', en: 'Branding Planner / Strategist', th: 'Branding Planner / Strategist' },
    },
  ];

  const DATA = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_about: '私たちについて',
      nav_company: '会社概要',
      nav_message: '代表ご挨拶',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '制作実績',
      nav_voice: 'お客様の声',
      nav_members: 'コアメンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      hero_sub: '会社概要',
      hero_tagline: '世界中の誰もが平等に情報にアクセスできる社会の構築。',
      pill_phil: '企業理念',
      pill_policy: '経営方針',
      pill_info: '会社概要',
      pill_members: '主要メンバー',
      pill_access: 'アクセス',
      phil_eyebrow: '企業理念 / OUR PHILOSOPHY',
      philHtml: '世界中の誰もが<br />平等に情報にアクセスできる<br />社会の構築',
      tag_philosophy: '企業理念',
      tag_company: '会社情報',
      tab_bangkok: 'バンコク（タイ）',
      tab_tokyo: '東京（日本）',
      tag_access: 'Access',
      mottoHtml: '<span class="nb">世界中の</span><wbr /><span class="nb">誰もが</span><wbr /><span class="nb">平等に</span><wbr /><span class="nb">情報に</span><wbr /><span class="nb">アクセスできる</span><br /><span class="nb">社会の構築</span>',
      policy_sub: '— 経営方針',
      policies: [
        {
          num: '01',
          title: 'アクセシビリティの達成',
          desc: 'すべての人がスムーズに情報へアクセスできる環境づくりを目指し、年齢や特性を問わず誰もが使いやすいインクルーシブな体験を設計します。',
        },
        {
          num: '02',
          title: '課題解決に導く導線設計のご提案',
          desc: '学術的な知見と現地での実務経験を組み合わせ、クライアントの課題を本質的に解決する戦略的なユーザー体験と事業導線を設計します。',
        },
        {
          num: '03',
          title: 'ホスピタリティ',
          desc: 'クリエイティブを「おもてなし」のかたちと捉え、丁寧なデザインと確かな成果を通じて、信頼と満足を生み出す体験を届けます。',
        },
      ],
      info_sub: '— 会社概要',
      infoRows: [
        ['商号', 'Alt design office Co., Ltd.（タイ本社） / Alt Design Office, Inc.（日本関連法人）'],
        ['創業', '2018年12月17日'],
        ['設立', '2021年1月22日'],
        ['代表取締役', '信藤 博之（Hiroyuki Nobuto）'],
        ['CTO', 'ナワラット・プラムクサン（Nawarat Pramuksan）'],
        ['資本金', '2,000,000 THB'],
        ['主な事業内容', 'ウェブサイト企画制作・開発／展示会ブース設計・施工・PR／日系企業のタイ市場進出支援／カタログデザイン／データ分析・デジタルマーケティング／AI・システム開発／日タイビジネスツアー企画運営'],
        ['主要取引先', '朝日放送テレビ、大広、大広WEDO、デロイト トーマツ ベンチャーサポート、FOURDIGIT (Thailand)、福岡市、Green Carbon、博報堂プロダクツ、JETRO、JINS、カヤック、長瀬産業、Sansan Global、ベクトル、WACUL 他'],
        ['電話', '+66 (0) 2-063-8145（タイ） / +81 (0) 50-1792-1117（日本） ※平日 09:00–18:00（タイ時間）'],
        ['連絡先', 'contact@alt-design.tech'],
        ['顧問弁護士', '松田 昌明（六甲法律事務所・日本） / 藤江 大輔（GVA Law Office (Thailand) Co., Ltd.）'],
        ['顧問税理士・会計士', '土師 弘之（土師税理士事務所・日タイ） / Prachaya Nimnuan（タイ公認会計士）'],
        ['所属団体', '泰日協会（TJA）、日タイ・ビジネスフォーラム（JTBF）、Thailand SBIC Club、大阪公立大学・チュラロンコン大学 UReC、情報処理学会（IPSJ）、CG-ARTS 他'],
        ['所在地', '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand（本社） / Tokyo, Japan（東京拠点）'],
        ['法人番号・ライセンス', 'Tax ID: 0105564013335 / タイ政府観光庁（TAT）ライセンス No. 11/14322'],
      ],
      members_sub: '— 主要メンバー',
      members_all: 'すべてのメンバーを見る',
      members_lead: 'バンコク本社を拠点とするコアメンバーを中心に、日タイの大学教授・専門家・パートナーと連携してプロジェクトを推進しています。',
      access_sub: '— アクセス',
      acc_all: '全拠点（バンコク・東京）',
      acc_bkk: 'バンコクオフィス',
      acc_tyo: '東京オフィス',
      bkk_name: 'バンコクオフィス（本社）',
      tyo_name: '東京オフィス（日本関連法人）',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
      modal_title: 'お問い合わせ・無料相談',
      modal_desc: 'タイ進出・展示会・Web制作など、お気軽にご相談ください。1営業日以内に担当者よりご連絡いたします。',
      modal_submit: '送信する →',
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
      nav_members: 'Core Members',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      hero_sub: 'Company Profile',
      hero_tagline: 'Toward a society where no one is left behind from information.',
      pill_phil: 'Philosophy',
      pill_policy: 'Policy',
      pill_info: 'Company Info',
      pill_members: 'Members',
      pill_access: 'Access',
      phil_eyebrow: 'OUR PHILOSOPHY',
      philHtml: 'Toward a society where<br />no one is left behind<br />from information.',
      tag_philosophy: 'Our Philosophy',
      tag_company: 'Company Information',
      tab_bangkok: 'BANGKOK (TH)',
      tab_tokyo: 'TOKYO (JP)',
      tag_access: 'Access',
      mottoHtml: 'Toward a society where no one is left behind <br />from information.',
      policy_sub: '— Management Policy',
      policies: [
        {
          num: '01',
          title: 'Accessibility for All',
          desc: 'We strive to create environments where everyone can access information smoothly, and we design inclusive experiences for users of all ages and abilities.',
        },
        {
          num: '02',
          title: 'Effective Pathways to Solve Challenges',
          desc: 'By combining academic insights with hands-on field experience, we design strategic user journeys that effectively address client challenges.',
        },
        {
          num: '03',
          title: 'Hospitality Through Creative Work',
          desc: 'We see creativity as a form of hospitality. We deliver thoughtful design and meaningful results that build lasting trust and satisfaction.',
        },
      ],
      info_sub: '— Corporate Profile',
      infoRows: [
        ['Company Name', 'Alt design office Co., Ltd. (Bangkok HQ) / Alt Design Office, Inc. (Tokyo Affiliate)'],
        ['Founded', 'December 17, 2018'],
        ['Incorporated', 'January 22, 2021'],
        ['CEO', 'Hiroyuki Nobuto'],
        ['CTO', 'Nawarat Pramuksan'],
        ['Capital', '2,000,000 THB'],
        ['Main Services', 'Website Design & Development · Exhibition Booth Design & PR · Japan-to-Thailand Market Entry · Catalog Design · Data Analytics & Digital Marketing · AI & System Development · Business Tours'],
        ['Key Clients', 'Asahi Broadcasting TV, Daiko Advertising, Deloitte Tohmatsu Venture Support, FOURDIGIT (Thailand), Fukuoka City, Green Carbon, Hakuhodo Products, JETRO, JINS, Kayac, Nagase, Sansan Global, Vector, WACUL & more'],
        ['Phone', '+66 (0) 2-063-8145 (Thailand) / +81 (0) 50-1792-1117 (Japan) · Weekdays 09:00–18:00 TH'],
        ['Email', 'contact@alt-design.tech'],
        ['Legal Advisors', 'Masaaki Matsuda (Rokko Law Office, Japan) / Daisuke Fujie (GVA Law Office Thailand)'],
        ['Tax & CPA', 'Hiroyuki Haji (Haji Tax Office, JP–TH) / Prachaya Nimnuan (CPA, Thailand)'],
        ['Affiliations', 'TJA, JTBF, Thailand SBIC Club, UReC (Osaka Metropolitan Univ. & Chulalongkorn Univ.), IPSJ, CG-ARTS & more'],
        ['Address', '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand (HQ) / Tokyo, Japan'],
        ['Tax ID & License', 'Tax ID: 0105564013335 / Tourism Authority of Thailand (TAT) License No. 11/14322'],
      ],
      members_sub: '— Core Team',
      members_all: 'View All Members',
      members_lead: 'Led by our core members in Bangkok and Tokyo, we collaborate with university professors, specialists, and partners across Thailand and Japan.',
      access_sub: '— Offices',
      acc_all: 'All Offices (Bangkok & Tokyo)',
      acc_bkk: 'Bangkok Office',
      acc_tyo: 'Tokyo Office',
      bkk_name: 'Bangkok Head Office',
      tyo_name: 'Tokyo Office (Japan Affiliate)',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
      modal_title: 'Contact & Free Consultation',
      modal_desc: 'Reach out for Thailand market entry, exhibitions, UX design, or AI development. We reply within 1 business day.',
      modal_submit: 'Send Message →',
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
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      hero_sub: 'ข้อมูลบริษัท',
      hero_tagline: 'มุ่งสู่สังคมที่ทุกคนเข้าถึงข้อมูลได้อย่างเท่าเทียมและไม่ทิ้งใครไว้ข้างหลัง',
      pill_phil: 'ปรัชญาองค์กร',
      pill_policy: 'นโยบายการบริหาร',
      pill_info: 'ข้อมูลบริษัท',
      pill_members: 'ทีมงานหลัก',
      pill_access: 'การเดินทาง',
      phil_eyebrow: 'ปรัชญาองค์กร / OUR PHILOSOPHY',
      philHtml: 'มุ่งสู่สังคมที่ทุกคนบนโลก<br />เข้าถึงข้อมูลได้อย่างเท่าเทียม<br />และไม่ทิ้งใครไว้ข้างหลัง',
      tag_philosophy: 'ปรัชญาองค์กร',
      tag_company: 'ข้อมูลบริษัท',
      tab_bangkok: 'กรุงเทพฯ (ไทย)',
      tab_tokyo: 'โตเกียว (ญี่ปุ่น)',
      tag_access: 'Access',
      mottoHtml: '<span class="nb">มุ่งสู่สังคม</span><wbr /><span class="nb">ที่ทุกคน</span><wbr /><span class="nb">เข้าถึงข้อมูลได้</span><wbr /><span class="nb">อย่างเท่าเทียม</span><wbr /><br /><span class="nb">และไม่ทิ้งใคร</span><wbr /><span class="nb">ไว้ข้างหลัง</span>',
      policy_sub: '— นโยบายการบริหาร',
      policies: [
        {
          num: '01',
          title: 'การเข้าถึงสำหรับทุกคน (Accessibility)',
          desc: 'สร้างสภาพแวดล้อมที่ทุกคนสามารถเข้าถึงข้อมูลได้อย่างราบรื่น ครอบคลุมผู้ใช้งานทุกช่วงวัยและทุกความสามารถ',
        },
        {
          num: '02',
          title: 'ออกแบบเส้นทางแก้ปัญหาอย่างตรงจุด',
          desc: 'ผสานองค์ความรู้เชิงวิชาการเข้ากับประสบการณ์หน้างานจริง เพื่อออกแบบกลยุทธ์และประสบการณ์ผู้ใช้ที่แก้โจทย์ลูกค้าได้จริง',
        },
        {
          num: '03',
          title: 'งานสร้างสรรค์ด้วยหัวใจการบริการ (Hospitality)',
          desc: 'เรามองงานดีไซน์เป็นรูปแบบหนึ่งของการดูแลเอาใจใส่ ส่งมอบผลงานที่พิถีพิถันและสร้างความไว้วางใจในระยะยาว',
        },
      ],
      info_sub: '— ข้อมูลองค์กร',
      infoRows: [
        ['ชื่อบริษัท', 'Alt design office Co., Ltd. (สำนักงานใหญ่กรุงเทพฯ) / Alt Design Office, Inc. (โตเกียว)'],
        ['ก่อตั้ง', '17 ธันวาคม 2018'],
        ['จดทะเบียนนิติบุคคล', '22 มกราคม 2021'],
        ['CEO', 'Hiroyuki Nobuto'],
        ['CTO', 'นวรัตน์ ประมุขสรรค์ (Nawarat Pramuksan)'],
        ['ทุนจดทะเบียน', '2,000,000 บาท'],
        ['บริการหลัก', 'ออกแบบพัฒนาเว็บไซต์ · ออกแบบและสร้างบูธนิทรรศการ · ที่ปรึกษาขยายตลาดไทย–ญี่ปุ่น · แคตตาล็อก · วิเคราะห์ข้อมูลและการตลาดดิจิทัล · พัฒนาระบบ AI · จัดคณะดูงานธุรกิจ'],
        ['ลูกค้าสำคัญ', 'Asahi Broadcasting TV, Daiko Advertising, Deloitte Tohmatsu Venture Support, FOURDIGIT, Fukuoka City, Green Carbon, Hakuhodo Products, JETRO, JINS, Kayac, Nagase, Sansan Global, Vector, WACUL และอื่นๆ'],
        ['โทรศัพท์', '+66 (0) 2-063-8145 (ไทย) / +81 (0) 50-1792-1117 (ญี่ปุ่น) จ.–ศ. 09:00–18:00 น.'],
        ['อีเมล', 'contact@alt-design.tech'],
        ['ที่ปรึกษากฎหมาย', 'Masaaki Matsuda (Rokko Law Office) / Daisuke Fujie (GVA Law Office Thailand)'],
        ['ที่ปรึกษาภาษีและบัญชี', 'Hiroyuki Haji (Haji Tax Office) / ปรัชญา นิ่มนวล (CPA ประเทศไทย)'],
        ['เครือข่ายและสมาคม', 'TJA, JTBF, Thailand SBIC Club, UReC (จุฬาฯ & ม.โอซาก้าเมโทรโพลิแทน), IPSJ, CG-ARTS'],
        ['ที่ตั้งสำนักงาน', '8 ซอยเป็นเลอเพื่อน ดินแดง กรุงเทพฯ 10400 (สำนักงานใหญ่) / โตเกียว ประเทศญี่ปุ่น'],
        ['เลขภาษีและใบอนุญาต', 'เลขประจำตัวผู้เสียภาษี: 0105564013335 / ใบอนุญาต ททท. TAT No. 11/14322'],
      ],
      members_sub: '— ทีมงานหลัก',
      members_all: 'ดูสมาชิกทั้งหมด',
      members_lead: 'นำโดยทีมงานหลักในกรุงเทพฯ และโตเกียว พร้อมเครือข่ายอาจารย์ ผู้เชี่ยวชาญ และพาร์ทเนอร์ทั้งในไทยและญี่ปุ่น',
      access_sub: '— ที่ตั้งและการเดินทาง',
      acc_all: 'ทุกสำนักงาน (กรุงเทพฯ・โตเกียว)',
      acc_bkk: 'สำนักงานกรุงเทพฯ',
      acc_tyo: 'สำนักงานโตเกียว',
      bkk_name: 'สำนักงานใหญ่กรุงเทพฯ',
      tyo_name: 'สำนักงานโตเกียว (บริษัทในเครือญี่ปุ่น)',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && DATA[saved]) currentLang = saved;
  } catch (_) { }

  const render = () => {
    const t = DATA[currentLang] || DATA.ja;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!t[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = t[key];
      } else {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    const philStatementEl = document.getElementById('av2PhilStatement');
    if (philStatementEl) {
      philStatementEl.innerHTML = t.philHtml;
    }

    const ppMotto = document.getElementById('av2PhilPolicyHeading');
    if (ppMotto && t.mottoHtml) {
      ppMotto.innerHTML = t.mottoHtml;
    }

    const ppList = document.getElementById('av2PhilPolicyList');
    if (ppList && Array.isArray(t.policies)) {
      ppList.innerHTML = t.policies
        .map(
          (p) => `
        <article class="av2-pp-item">
          <h3 class="av2-pp-title">${p.title}</h3>
          <p class="av2-pp-desc">${p.desc}</p>
        </article>`
        )
        .join('');
    }

    const policyGrid = document.getElementById('av2PolicyGrid');
    if (policyGrid) {
      policyGrid.innerHTML = t.policies
        .map(
          (p) => `
        <article class="av2-policy-card">
          <span class="av2-policy-num">${p.num}</span>
          <h3 class="av2-policy-title">${p.title}</h3>
          <p class="av2-policy-desc">${p.desc}</p>
        </article>`
        )
        .join('');
    }

    const infoTable = document.getElementById('av2InfoTable');
    const av2OffImg = document.getElementById('av2OffImg');
    const OFFICES_V2 = {
      bangkok: {
        img: '../assets/images/home-v2/15ac5-clean.jpg',
        cap: 'Bangkok Head Office — Din Daeng, Thailand',
        map: {
          embed: 'https://maps.google.com/maps?q=ALT+DESIGN+OFFICE+8+Soi+Pen+Lea+Peaun+Din+Daeng+Bangkok+10400+Thailand&t=&z=15&ie=UTF8&iwloc=&output=embed',
          open: 'https://www.google.com/maps/search/?api=1&query=8+Soi+Pen+Lea+Peaun+Din+Daeng+Bangkok+10400+Thailand',
          dir: 'https://www.google.com/maps/dir/?api=1&destination=8+Soi+Pen+Lea+Peaun+Din+Daeng+Bangkok+10400+Thailand',
          ja: {
            cardTitle: 'ALT DESIGN OFFICE Co., Ltd.',
            cardAddr: '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand',
            openLabel: 'マップで開く',
            officeTitle: 'バンコク本社',
            postal: 'Bangkok 10400, Thailand',
            address: '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand',
          },
          en: {
            cardTitle: 'ALT DESIGN OFFICE Co., Ltd.',
            cardAddr: '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand',
            openLabel: 'Open in Maps',
            officeTitle: 'Bangkok Head Office',
            postal: 'Bangkok 10400, Thailand',
            address: '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand',
          },
          th: {
            cardTitle: 'ALT DESIGN OFFICE Co., Ltd.',
            cardAddr: '8 ซอยเป็นเลิศเพื่อน เขตดินแดง กรุงเทพฯ 10400',
            openLabel: 'เปิดใน Google Maps',
            officeTitle: 'สำนักงานใหญ่กรุงเทพฯ',
            postal: 'กรุงเทพมหานคร 10400',
            address: '8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand',
          },
        },
        rows: {
          ja: [
            ['会社名', '<p>ALT DESIGN OFFICE Co., Ltd.</p><p class="av2-comp-sub-line">タイ本社（バンコク）</p>'],
            ['所在地', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">タイ本社（バンコク）</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">日本拠点（東京オフィス）</span><p>Alt Design Office, Inc. — Tokyo, Japan</p></div></div>'],
            ['創業', '2018年12月17日'],
            ['設立', '2021年1月22日'],
            ['代表取締役', '信藤 博之（のぶとう ひろゆき）'],
            ['CTO', 'ナワラット・プラムクサン（Nawarat Pramuksan）'],
            ['資本金', '2,000,000バーツ'],
            ['主要事業内容', '<div class="av2-comp-services-stack"><p>Webサイト制作</p><p>展示会ブース設営・デザイン・運営・PR</p><p>日本企業タイ進出サポート</p><p>カタログデザイン</p><p>データ分析・UX/UI改善</p><p>AI/システム開発</p><p>ビジネスツアー（日・タイ）企画・運営</p></div>'],
            ['主要取引先', '<div class="av2-comp-services-stack"><p>朝日放送テレビ 株式会社</p><p>イー・エム・シー 株式会社</p><p>株式会社 カヤック</p><p>株式会社 ジンズ</p><p>株式会社 大広</p><p>株式会社 大広WEDO</p><p>株式会社 デイトナ・インターナショナル</p><p>株式会社 博報堂プロダクツ</p><p>株式会社 ハマネツ</p><p>株式会社 ベクトル</p><p>株式会社 CADネットワークサービス</p><p>株式会社 Fusic</p><p>株式会社 WACUL</p><p>デロイト トーマツ ベンチャーサポート株式会社</p><p>日本貿易振興機構（JETRO）バンコク事務所</p><p>福岡市</p><p>BLEZ ASIA Co., Ltd.</p><p>Chulalongkorn University</p><p>FOURDIGIT (Thailand) Co., Ltd.</p><p>Green Carbon 株式会社</p><p>JSIP Pte. Ltd.</p><p>Nagase (Thailand) Co., Ltd.</p><p>Sansan Global (Thailand) Co., Ltd.</p><p>SBCS Co., Ltd.</p><p>Yn2-Tech (Thailand) Co., Ltd.</p><p>Zeroboard (Thailand) Co., Ltd.</p><p>（五十音順）</p></div>'],
            ['電話番号', '<p>+66 (0) 2-063-8145（タイ直通：国際通話料金）</p><p>+81 (0) 50-1792-1117（代表電話：日本国内通話料金）</p><p class="av2-comp-sub-line">※受付 タイ時間09:00ー18:00（土日祝除く）</p>'],
            ['連絡先', '<p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a></p>'],
            ['顧問弁護士', '<div class="av2-comp-services-stack"><p>松田昌明 六甲法律事務所（日本）</p><p>藤江大輔 GVA国際法律事務所（タイ）</p></div>'],
            ['顧問税理士', '<p>土師弘之 土師弘之税理士事務所</p><p class="av2-comp-sub-line">※日本国内取引および国際取引対応</p>'],
            ['タイ国会計士（CPA）', '<p>Prachaya Nimnuan</p><p class="av2-comp-sub-line">※タイ国内取引・日タイ取引対応</p>'],
            ['加盟団体', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">タイ</span><p>泰日協会</p><p>日タイ・ビジネスフォーラム</p><p>SBICクラブ</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">日本</span><p>大阪公立大学 都市科学・防災研究センター</p><p>公益財団法人 画像情報教育振興協会</p><p>一般社団法人 情報処理学会</p><p>地域活性学会</p><p>アートミーツケア学会</p></div></div>'],
            ['税務情報', '<p>TAX ID: 0105564013335</p><p class="av2-comp-sub-line">（在タイ企業様向け）</p>'],
            ['ライセンス', '観光業営業許可番号（TAT License No. 11/14322）'],
          ],
          en: [
            ['Company Name', '<p>ALT DESIGN OFFICE Co., Ltd.</p><p class="av2-comp-sub-line">Thailand Head Office (Bangkok)</p>'],
            ['Locations', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Thailand Head Office (Bangkok)</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Japan Office (Tokyo Affiliate)</span><p>Alt Design Office, Inc. — Tokyo, Japan</p></div></div>'],
            ['Founded', 'December 17, 2018'],
            ['Incorporated', 'January 22, 2021'],
            ['CEO', 'Hiroyuki Nobuto'],
            ['CTO', 'Nawarat Pramuksan'],
            ['Capital', '2,000,000 THB'],
            ['Main Services', '<div class="av2-comp-services-stack"><p>Website Design &amp; Development</p><p>Exhibition Booth Design, Setup, Operation &amp; PR</p><p>Japan-to-Thailand Market Entry Support</p><p>Catalog Design</p><p>Data Analysis &amp; Digital Marketing</p><p>AI &amp; System Development</p><p>Japan–Thailand Business Tour Planning &amp; Operation</p></div>'],
            ['Key Clients', '<div class="av2-comp-services-stack"><p>Asahi Broadcasting Television Corporation</p><p>CAD Network Service Co., Ltd.</p><p>Daiko Advertising Inc.</p><p>Daiko WEDO Inc.</p><p>Daytona International Co., Ltd.</p><p>Deloitte Tohmatsu Venture Support Co., Ltd.</p><p>EMC Corporation</p><p>FOURDIGIT (Thailand) Co., Ltd.</p><p>Fukuoka City</p><p>Fusic Co., Ltd.</p><p>Green Carbon Inc.</p><p>Hakuhodo Products Inc.</p><p>Hamanetsu Co., Ltd.</p><p>JETRO (Japan External Trade Organization)</p><p>JINS Inc.</p><p>JSIP Pte. Ltd.</p><p>Kayac Inc.</p><p>Nagase (Thailand) Co., Ltd.</p><p>Sansan Global (Thailand) Co., Ltd.</p><p>SBCS Co., Ltd.</p><p>Vector Inc.</p><p>WACUL Inc.</p></div>'],
            ['Phone', '<p>+66 (0) 2-063-8145 (Thailand)</p><p>+81 (0) 50-1792-1117 (Japan)</p><p class="av2-comp-sub-line">Office hours: 09:00–18:00 (Thailand, weekdays only)</p>'],
            ['Email', '<p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a></p>'],
            ['Legal Advisor (Japan)', '<div class="av2-comp-services-stack"><p>Masaaki Matsuda – Rokko Law Office</p><p>Daisuke Fujie – GVA Law Office (Thailand) Co., Ltd.</p></div>'],
            ['Tax Advisor (Japan-Thailand)', '<p>Hiroyuki Haji – Haji Tax Accountant Office</p><p class="av2-comp-sub-line">Supports both domestic and international transactions</p>'],
            ['Certified Public Accountant (Thailand)', '<p>Prachaya Nimnuan</p><p class="av2-comp-sub-line">Handles domestic and cross-border transactions</p>'],
            ['Memberships &amp; Affiliations', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Thailand</span><p>Thai Japanese Association (TJA)</p><p>Japan-Thailand Business Forum (JTBF)</p><p>Thailand SBIC Club</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University (Partner with OMU)</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Japan</span><p>Urban Resilience Research Center (UReC), Osaka Metropolitan University</p><p>Information Processing Society of Japan (IPSJ)</p><p>Computer Graphic Arts Society (CG-ARTS)</p><p>The Japan Association of Regional Development and Vitalization</p><p>Japan Color Certification Association</p><p>Arts Meets Care Society</p></div></div>'],
            ['Tax ID', '<p>0105564013335</p><p class="av2-comp-sub-line">For clients in Thailand</p>'],
            ['License', 'Tourism Authority of Thailand (TAT) License No. 11/14322'],
          ],
          th: [
            ['ชื่อบริษัท', '<p>ALT DESIGN OFFICE Co., Ltd.</p><p class="av2-comp-sub-line">สำนักงานใหญ่ประเทศไทย (กรุงเทพฯ)</p>'],
            ['ที่ตั้งสำนักงาน', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">สำนักงานใหญ่ประเทศไทย (กรุงเทพฯ)</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">สำนักงานประเทศญี่ปุ่น (โตเกียว)</span><p>Alt Design Office, Inc. — Tokyo, Japan</p></div></div>'],
            ['ก่อตั้ง', '17 ธันวาคม 2018'],
            ['จดทะเบียนนิติบุคคล', '22 มกราคม 2021'],
            ['CEO', 'Hiroyuki Nobuto (信藤 博之)'],
            ['CTO', 'Nawarat Pramuksan'],
            ['ทุนจดทะเบียน', '2,000,000 บาท'],
            ['ธุรกิจหลัก', '<div class="av2-comp-services-stack"><p>Website Design &amp; Development</p><p>Exhibition Booth Design, Setup, Operation &amp; PR</p><p>Japan-to-Thailand Market Entry Support</p><p>Catalog Design</p><p>Data Analysis &amp; Digital Marketing</p><p>AI &amp; System Development</p><p>Japan–Thailand Business Tour Planning &amp; Operation</p></div>'],
            ['ลูกค้าหลัก', '<div class="av2-comp-services-stack"><p>Asahi Broadcasting Television Corporation</p><p>CAD Network Service Co., Ltd.</p><p>Daiko Advertising Inc.</p><p>Daiko WEDO Inc.</p><p>Daytona International Co., Ltd.</p><p>Deloitte Tohmatsu Venture Support Co., Ltd.</p><p>EMC Corporation</p><p>FOURDIGIT (Thailand) Co., Ltd.</p><p>Fukuoka City</p><p>Fusic Co., Ltd.</p><p>Green Carbon Inc.</p><p>Hakuhodo Products Inc.</p><p>Hamanetsu Co., Ltd.</p><p>JETRO (Japan External Trade Organization)</p><p>JINS Inc.</p><p>JSIP Pte. Ltd.</p><p>Kayac Inc.</p><p>Nagase (Thailand) Co., Ltd.</p><p>Sansan Global (Thailand) Co., Ltd.</p><p>SBCS Co., Ltd.</p><p>Vector Inc.</p><p>WACUL Inc.</p></div>'],
            ['โทรศัพท์', '<p>+66 (0) 2-063-8145 (ไทย)</p><p>+81 (0) 50-1792-1117 (ญี่ปุ่น)</p><p class="av2-comp-sub-line">เวลาทำการ 09:00–18:00 (เวลาไทย วันจันทร์–ศุกร์)</p>'],
            ['อีเมล', '<p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a></p>'],
            ['ที่ปรึกษากฎหมาย (ญี่ปุ่น)', '<div class="av2-comp-services-stack"><p>Masaaki Matsuda – Rokko Law Office</p><p>Daisuke Fujie – GVA Law Office (Thailand) Co., Ltd.</p></div>'],
            ['ที่ปรึกษาภาษี (ญี่ปุ่น–ไทย)', '<p>Hiroyuki Haji – Haji Tax Accountant Office</p><p class="av2-comp-sub-line">รองรับธุรกรรมในประเทศและระหว่างประเทศ</p>'],
            ['ผู้สอบบัญชีรับอนุญาต (ไทย)', '<p>Prachaya Nimnuan</p><p class="av2-comp-sub-line">รองรับธุรกรรมในไทยและระหว่างไทย–ญี่ปุ่น</p>'],
            ['สมาคมและเครือข่าย', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">ไทย</span><p>Thai Japanese Association (TJA)</p><p>Japan-Thailand Business Forum (JTBF)</p><p>Thailand SBIC Club</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University (Partner with OMU)</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">ญี่ปุ่น</span><p>Urban Resilience Research Center (UReC), Osaka Metropolitan University</p><p>Information Processing Society of Japan (IPSJ)</p><p>Computer Graphic Arts Society (CG-ARTS)</p><p>The Japan Association of Regional Development and Vitalization</p><p>Japan Color Certification Association</p><p>Arts Meets Care Society</p></div></div>'],
            ['เลขประจำตัวผู้เสียภาษี', '<p>0105564013335</p><p class="av2-comp-sub-line">สำหรับลูกค้าในประเทศไทย</p>'],
            ['ใบอนุญาต', 'Tourism Authority of Thailand (TAT) License No. 11/14322'],
          ],
        },
      },
      tokyo: {
        img: '../assets/images/home-v2/7ab65.jpg',
        cap: 'Tokyo Office — Japan Affiliate',
        map: {
          embed: 'https://maps.google.com/maps?q=%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%E3%82%AA%E3%83%AB%E3%83%88%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E3%82%AA%E3%83%95%E3%82%A3%E3%82%B9+%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E5%86%86%E5%B1%B1%E7%94%BA5-5+Navi%E6%B8%8B%E8%B0%B7V&t=&z=15&ie=UTF8&iwloc=&output=embed',
          open: 'https://www.google.com/maps/search/?api=1&query=%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%E3%82%AA%E3%83%AB%E3%83%88%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E3%82%AA%E3%83%95%E3%82%A3%E3%82%B9+%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E5%86%86%E5%B1%B1%E7%94%BA5-5+Navi%E6%B8%8B%E8%B0%B7V',
          dir: 'https://www.google.com/maps/dir/?api=1&destination=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E5%86%86%E5%B1%B1%E7%94%BA5-5+Navi%E6%B8%8B%E8%B0%B7V',
          ja: {
            cardTitle: '株式会社オルトデザインオフィス',
            cardAddr: '日本、〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階',
            openLabel: 'マップで開く',
            officeTitle: '東京オフィス',
            postal: '〒150-0044',
            address: '東京都渋谷区円山町5-5 Navi渋谷V 3階',
          },
          en: {
            cardTitle: 'Alt Design Office, Inc.',
            cardAddr: 'Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo 150-0044',
            openLabel: 'Open in Maps',
            officeTitle: 'Tokyo Office',
            postal: '〒150-0044',
            address: 'Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo, Japan',
          },
          th: {
            cardTitle: 'Alt Design Office, Inc. (株式会社オルトデザインオフィス)',
            cardAddr: '5-5 Maruyamacho, Shibuya-ku, Tokyo 150-0044 (Navi Shibuya V 3F)',
            openLabel: 'เปิดใน Google Maps',
            officeTitle: 'สำนักงานโตเกียว',
            postal: '〒150-0044',
            address: '東京都渋谷区円山町5-5 Navi渋谷V 3階 (Shibuya-ku, Tokyo, Japan)',
          },
        },
        rows: {
          ja: [
            ['会社名', '<p>Alt Design Office, Inc.</p><p class="av2-comp-sub-line">日本関連法人（東京オフィス）</p>'],
            ['所在地', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">日本拠点（東京オフィス）</span><p>〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">タイ本社（バンコク）</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div></div>'],
            ['創業', '2019年11月13日'],
            ['設立', '2022年4月27日'],
            ['代表取締役', '信藤 博之（Hiroyuki Nobuto, Ph.D.）'],
            ['資本金', '960万円：2024年6月14日現在（グループ全体）'],
            ['主要事業内容', '<div class="av2-comp-services-stack"><p>Webサイト制作</p><p>データ分析・UX/UI改善</p><p>AI/システム開発</p><p>ビジネスインバウンド・アウトバウンドツアー企画・運営</p><p>展示会ブース運営・設営・設計・PR</p><p>紙媒体デザイン</p></div>'],
            ['役割・事業内容', '日タイ間のクライアント窓口、市場参入アドバイザリー、越境プロジェクト統括および産官学連携支援'],
            ['主要取引先', '<div class="av2-comp-services-stack"><p>朝日放送テレビ 株式会社</p><p>イー・エム・シー 株式会社</p><p>株式会社 カヤック</p><p>株式会社 クオリティア</p><p>株式会社 サイカ</p><p>株式会社 ジンズ</p><p>株式会社 大広</p><p>株式会社 大広WEDO</p><p>株式会社 デイトナ・インターナショナル</p><p>株式会社 博報堂プロダクツ</p><p>株式会社 ニューステクノロジー</p><p>株式会社 ハマネツ</p><p>株式会社 フォーデジット</p><p>株式会社 ベクトル</p><p>株式会社 CADネットワークサービス</p><p>株式会社 COLSIS</p><p>株式会社 Fusic</p><p>株式会社 WACUL</p><p>Green Carbon 株式会社</p><p>長瀬産業株式会社</p><p>（五十音順）</p></div>'],
            ['連絡先', '<p>050-1792-1117（代表電話） / 050-6881-4627（制作部署直通）</p><p class="av2-comp-sub-line">※受付 11:00ー20:00（土日祝除く）</p><p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a>（担当・森）</p>'],
            ['顧問・専門家体制', '<div class="av2-comp-services-stack"><p>松田昌明 六甲法律事務所（日本）</p><p>藤江大輔 GVA国際法律事務所（タイ）</p><p>土師弘之 土師弘之税理士事務所 ※日本国内取引および国際取引対応</p></div>'],
            ['加盟団体', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">日本</span><p>大阪公立大学 都市科学・防災研究センター</p><p>公益財団法人 画像情報教育振興協会</p><p>一般社団法人 情報処理学会</p><p>地域活性学会</p><p>アートミーツケア学会</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">タイ</span><p>泰日協会</p><p>日タイ・ビジネスフォーラム</p><p>SBICクラブ</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University</p><p>公益社団法人 色彩検定協会（海外認定団体）</p></div></div>'],
          ],
          en: [
            ['Company Name', '<p>Alt Design Office, Inc.</p><p class="av2-comp-sub-line">Japan Affiliate (Tokyo Office)</p>'],
            ['Locations', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Japan Office (Tokyo Affiliate)</span><p>Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo 150-0044, Japan</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Thailand Head Office (Bangkok)</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div></div>'],
            ['Founded', 'November 13, 2019'],
            ['Incorporated', 'April 27, 2022'],
            ['Representative', 'Hiroyuki Nobuto, Ph.D. / CEO'],
            ['Capital', '9.6 million JPY (as of June 14, 2024 – Group total)'],
            ['Main Services', '<div class="av2-comp-services-stack"><p>Website Design &amp; Development</p><p>Exhibition Booth Design, Setup, Operation &amp; PR</p><p>Japan-to-Thailand Market Entry Support</p><p>Catalog Design</p><p>Data Analysis &amp; Digital Marketing</p><p>AI &amp; System Development</p><p>Japan–Thailand Business Tour Planning &amp; Operation</p></div>'],
            ['Role &amp; Scope', 'Japan–Thailand client liaison, strategic market-entry advisory, cross-border project coordination, and university–industry partnerships'],
            ['Key Clients', '<div class="av2-comp-services-stack"><p>Asahi Broadcasting Television Corporation</p><p>CAD Network Service Co., Ltd.</p><p>COLSIS Inc.</p><p>Daiko Advertising Inc.</p><p>Daiko WEDO Inc.</p><p>Daytona International Co., Ltd.</p><p>Deloitte Tohmatsu Venture Support Co., Ltd.</p><p>EMC Corporation</p><p>Fukuoka City</p><p>Fusic Co., Ltd.</p><p>Green Carbon Inc.</p><p>Hakuhodo Products Inc.</p><p>Hamanetsu Co., Ltd.</p><p>JETRO (Japan External Trade Organization)</p><p>JINS Inc.</p><p>Kayac Inc.</p><p>Nagase &amp; Co., Ltd.</p><p>News Technology Inc.</p><p>Qualitia Co., Ltd.</p><p>Saika Inc.</p><p>SBCS Co., Ltd.</p><p>Vector Inc.</p><p>WACUL Inc.</p><p>XICA Co., Ltd.</p></div>'],
            ['Contact', '<p>+81 (0) 50-1792-1117 (Main) / +81 (0) 50-6881-4627 (Production Department)</p><p class="av2-comp-sub-line">Office Hours: 11:00 – 20:00 (JST, weekdays only)</p><p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a> (Attn: Mori)</p>'],
            ['Legal &amp; Tax Network', '<div class="av2-comp-services-stack"><p>Masaaki Matsuda – Rokko Law Office</p><p>Daisuke Fujie – GVA Law Office (Thailand) Co., Ltd.</p><p>Hiroyuki Haji – Haji Tax Accountant Office (supports domestic and international transactions)</p></div>'],
            ['Memberships &amp; Affiliations', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Japan</span><p>Urban Resilience Research Center (UReC), Osaka Metropolitan University</p><p>Information Processing Society of Japan (IPSJ)</p><p>The Visual Information Education Foundation (CG-ARTS)</p><p>Japan Association of Regional Vitalization (JARV)</p><p>Japan Color Certification Association</p><p>Arts Meets Care Society</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">Thailand</span><p>Thai Japanese Association (TJA)</p><p>Japan-Thailand Business Forum (JTBF)</p><p>SBIC Club</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University (Partner with OMU)</p></div></div>'],
          ],
          th: [
            ['ชื่อบริษัท', '<p>Alt Design Office, Inc.</p><p class="av2-comp-sub-line">บริษัทในเครือประเทศญี่ปุ่น (โตเกียว)</p>'],
            ['ที่ตั้งสำนักงาน', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">สำนักงานประเทศญี่ปุ่น (โตเกียว)</span><p>〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階 (Shibuya-ku, Tokyo)</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">สำนักงานใหญ่ประเทศไทย (กรุงเทพฯ)</span><p>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</p></div></div>'],
            ['ก่อตั้ง', '13 พฤศจิกายน 2019'],
            ['จดทะเบียนนิติบุคคล', '27 เมษายน 2022'],
            ['ผู้บริหาร', 'Hiroyuki Nobuto, Ph.D. / CEO'],
            ['ทุนจดทะเบียน', '9.6 ล้านเยน (ณ วันที่ 14 มิถุนายน 2024 – รวมทั้งกลุ่ม)'],
            ['ธุรกิจหลัก', '<div class="av2-comp-services-stack"><p>Website Design &amp; Development</p><p>Exhibition Booth Design, Setup, Operation &amp; PR</p><p>Japan-to-Thailand Market Entry Support</p><p>Catalog Design</p><p>Data Analysis &amp; Digital Marketing</p><p>AI &amp; System Development</p><p>Japan–Thailand Business Tour Planning &amp; Operation</p></div>'],
            ['บทบาทและขอบเขตงาน', 'ประสานงานลูกค้าไทย–ญี่ปุ่น ให้คำปรึกษากลยุทธ์เข้าสู่ตลาด บริหารโครงการข้ามพรมแดน และเชื่อมโยงภาครัฐ–มหาวิทยาลัย'],
            ['ลูกค้าหลัก', '<div class="av2-comp-services-stack"><p>Asahi Broadcasting Television Corporation</p><p>CAD Network Service Co., Ltd.</p><p>COLSIS Inc.</p><p>Daiko Advertising Inc.</p><p>Daiko WEDO Inc.</p><p>Daytona International Co., Ltd.</p><p>Deloitte Tohmatsu Venture Support Co., Ltd.</p><p>EMC Corporation</p><p>Fukuoka City</p><p>Fusic Co., Ltd.</p><p>Green Carbon Inc.</p><p>Hakuhodo Products Inc.</p><p>Hamanetsu Co., Ltd.</p><p>JETRO (Japan External Trade Organization)</p><p>JINS Inc.</p><p>Kayac Inc.</p><p>Nagase &amp; Co., Ltd.</p><p>News Technology Inc.</p><p>Qualitia Co., Ltd.</p><p>Saika Inc.</p><p>SBCS Co., Ltd.</p><p>Vector Inc.</p><p>WACUL Inc.</p><p>XICA Co., Ltd.</p></div>'],
            ['ช่องทางติดต่อ', '<p>+81 (0) 50-1792-1117 (สายหลัก) / +81 (0) 50-6881-4627 (ฝ่ายผลิต)</p><p class="av2-comp-sub-line">เวลาทำการ 11:00 – 20:00 (เวลาญี่ปุ่น วันจันทร์–ศุกร์)</p><p><a href="mailto:contact@alt-design.tech">contact@alt-design.tech</a> (ผู้ติดต่อ: Mori)</p>'],
            ['เครือข่ายที่ปรึกษากฎหมายและภาษี', '<div class="av2-comp-services-stack"><p>Masaaki Matsuda – Rokko Law Office</p><p>Daisuke Fujie – GVA Law Office (Thailand) Co., Ltd.</p><p>Hiroyuki Haji – Haji Tax Accountant Office (ธุรกรรมในประเทศและระหว่างประเทศ)</p></div>'],
            ['สมาคมและเครือข่าย', '<div class="av2-comp-locations"><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">ญี่ปุ่น</span><p>Urban Resilience Research Center (UReC), Osaka Metropolitan University</p><p>Information Processing Society of Japan (IPSJ)</p><p>The Visual Information Education Foundation (CG-ARTS)</p><p>Japan Association of Regional Vitalization (JARV)</p><p>Japan Color Certification Association</p><p>Arts Meets Care Society</p></div><div class="av2-comp-loc-group"><span class="av2-comp-loc-label">ไทย</span><p>Thai Japanese Association (TJA)</p><p>Japan-Thailand Business Forum (JTBF)</p><p>SBIC Club</p><p>Urban Resilience Research Center (UReC), Chulalongkorn University (Partner with OMU)</p></div></div>'],
          ],
        },
      },
    };
    const activeOffV2 = window.__av2Office || 'bangkok';
    const offObj = OFFICES_V2[activeOffV2] || OFFICES_V2.bangkok;
    if (av2OffImg) {
      av2OffImg.src = offObj.img;
      av2OffImg.alt = offObj.cap;
    }

    // Update interactive Google Map for active office (Bangkok / Tokyo)
    if (offObj.map) {
      const mCopy = offObj.map[currentLang] || offObj.map.ja;
      const mapFrame = document.getElementById('av2MapFrame');
      if (mapFrame && mapFrame.dataset.office !== activeOffV2) {
        mapFrame.src = offObj.map.embed;
        mapFrame.dataset.office = activeOffV2;
      }
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setTxt('av2MapOfficeTitle', mCopy.officeTitle);
      setTxt('av2MapPostal', mCopy.postal);
      setTxt('av2MapAddress', mCopy.address);
    }
    const compTitleEl = document.querySelector('[data-i18n="comp_title"]');
    if (compTitleEl) {
      compTitleEl.textContent = currentLang === 'en' ? 'Company Information' : currentLang === 'th' ? 'ข้อมูลบริษัท' : '会社概要';
    }
    if (infoTable) {
      const list = offObj.rows[currentLang] || offObj.rows.ja;
      infoTable.innerHTML = list
        .map(([k, v]) => `<div class="av2-comp-row"><dt>${k}</dt><dd>${v}</dd></div>`)
        .join('');
    }
    const tabsWrapV2 = document.getElementById('av2OfficeTabs');
    const compSecV2 = document.getElementById('company');
    if (tabsWrapV2) tabsWrapV2.dataset.activeOffice = activeOffV2;
    if (compSecV2) {
      compSecV2.classList.toggle('is-tokyo', activeOffV2 === 'tokyo');
    }
    document.querySelectorAll('#av2OfficeTabs .av2-comp-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.office === activeOffV2);
    });

    const membersGrid = document.getElementById('av2MembersGrid');
    if (membersGrid) {
      membersGrid.innerHTML = CORE_MEMBERS.map((m) => {
        const name = m.name[currentLang] || m.name.ja;
        const role = m.role[currentLang] || m.role.ja;
        return `
          <a href="members.html" class="av2-member-card">
            <div class="av2-member-photo">
              <img src="${m.photo}" alt="${name.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <span class="av2-member-role">${role}</span>
            <span class="av2-member-name">${name}</span>
          </a>`;
      }).join('');
    }
  };

  // Auto-select office from URL query (?office=bangkok | ?office=tokyo)
  const urlParams = new URLSearchParams(window.location.search);
  const urlOffice = urlParams.get('office');
  if (urlOffice === 'tokyo' || urlOffice === 'bangkok') {
    window.__av2Office = urlOffice;
  }

  // Company Office switcher (Bangkok TH / Tokyo JP — flips layout sides)
  document.querySelectorAll('#av2OfficeTabs .av2-comp-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.office === 'tokyo' ? 'tokyo' : 'bangkok';
      if ((window.__av2Office || 'bangkok') === next) return;
      window.__av2Office = next;
      const compSecV2 = document.getElementById('company');
      render();
      if (compSecV2) {
        compSecV2.classList.remove('is-switching');
        void compSecV2.offsetWidth;
        compSecV2.classList.add('is-switching');
      }
    });
  });

  // Instant jump to #company & seamless circular arrival reveal from index.html
  const snapToCompany = () => {
    const target = document.getElementById('company');
    if (!target) return;
    const header = document.querySelector('.site-header');
    const offset = header ? header.offsetHeight : 60;
    const y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  };

  const shouldJumpCompany = Boolean(urlOffice) || window.location.hash === '#company';

  const cleanupArriveCover = () => {
    document.documentElement.classList.remove('is-circle-arriving', 'is-circle-opening');
  };
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) cleanupArriveCover();
  });
  window.addEventListener('pagehide', cleanupArriveCover);

  const isCircleArriving = document.documentElement.classList.contains('is-circle-arriving');
  try { sessionStorage.removeItem('alt_circle_reveal'); } catch (_) { }

  if (shouldJumpCompany) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('load', snapToCompany, { once: true });
  }

  if (isCircleArriving) {
    let opened = false;
    const revealPage = () => {
      if (opened) return;
      opened = true;
      if (shouldJumpCompany) snapToCompany();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.documentElement.classList.add('is-circle-opening');
          window.setTimeout(cleanupArriveCover, 400);
        });
      });
    };
    if (document.readyState === 'complete') {
      revealPage();
    } else {
      window.addEventListener('load', revealPage, { once: true });
      window.setTimeout(revealPage, 120);
    }
  }

  // Language switch
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!DATA[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) { }
      render();
    });
  });

  // Hero jump pill highlight
  document.querySelectorAll('.av2-jump-pills .av2-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.av2-jump-pills .av2-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
    });
  });

  // Philosophy / Company tab switch (shows ONLY active panel with smooth animation)
  const tabSection = document.getElementById('our-philosophy');
  const philPanel = document.getElementById('av2PhilPolicyPanel');
  const compSection = document.getElementById('company');
  const mapWrapEl = document.getElementById('access');

  const triggerPanelAnim = (el, cls) => {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  };

  let mapObserver = null;
  if (mapWrapEl) {
    mapWrapEl.classList.add('av2-reveal-el');
    if ('IntersectionObserver' in window) {
      mapObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              mapObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      mapObserver.observe(mapWrapEl);
    } else {
      mapWrapEl.classList.add('is-visible');
    }
  }

  const setCompanyTab = (tabName) => {
    const active = tabName === 'company' ? 'company' : 'philosophy';
    document.body.dataset.companyTab = active;
    document.querySelectorAll('#av2SectionTabs .av2-sec-tag').forEach((btn) => {
      const isMatch = btn.dataset.tab === active;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    if (philPanel) philPanel.hidden = active !== 'philosophy';
    if (compSection) compSection.hidden = active !== 'company';
    if (tabSection) tabSection.classList.toggle('is-tabs-only', active === 'company');

    if (active === 'philosophy') {
      triggerPanelAnim(philPanel, 'is-animating');
      if (typeof window.altApplyHeadingReveal === 'function') {
        window.altApplyHeadingReveal(document.getElementById('av2PhilPolicyHeading'), { forceReplay: true });
      }
    } else {
      triggerPanelAnim(compSection, 'is-panel-animating');
      if (typeof window.altApplyHeadingReveal === 'function') {
        window.altApplyHeadingReveal(document.querySelector('.av2-comp-title'), { forceReplay: true });
      }
      if (mapWrapEl && mapObserver && !mapWrapEl.classList.contains('is-visible')) {
        mapObserver.observe(mapWrapEl);
      }
    }
  };

  document.querySelectorAll('#av2SectionTabs .av2-sec-tag').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCompanyTab(btn.dataset.tab);
    });
  });

  setCompanyTab(shouldJumpCompany ? 'company' : 'philosophy');

  // Access office filter
  document.querySelectorAll('.av2-access-tabs .av2-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.office;
      document.querySelectorAll('.av2-access-tabs .av2-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.querySelectorAll('[data-office-card]').forEach((card) => {
        const show = target === 'all' || card.dataset.officeCard === target;
        card.classList.toggle('is-hidden', !show);
      });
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

  // Contact Modal
  const modal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeContactModal');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const resetModalBtn = document.getElementById('resetContactModal');

  const openModal = () => {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  render();
  if (shouldJumpCompany) snapToCompany();
})();
