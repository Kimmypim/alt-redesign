(() => {
  'use strict';

  const ROSTER = {
    bangkok: [
      {
        id: 'nobuto',
        initials: 'HN',
        loc: 'Bangkok / Tokyo',
        photo: '../assets/images/members/nobuto.jpg',
        name: { ja: '信藤博之', en: 'Hiroyuki Nobuto', th: 'Hiroyuki Nobuto' },
        role: { ja: '代表取締役 / UXリサーチャー', en: 'CEO / UX Researcher', th: 'CEO / UX Researcher' },
        bio: {
          ja: '国際交流基金バンコク日本文化センター、慶應義塾大学での勤務を経て、日本とタイの企業・行政・大学を結ぶ越境プロジェクトを多数統括。専門は戦略デザイン、Web制作、展示会デザイン、DX支援。研究者として、アートとデザインが社会的包摂や地域活性化に果たす役割についても探求している。',
          en: 'After working at The Japan Foundation, Bangkok and Keio University, he has been leading cross-sector projects that bridge corporations, governments, and universities in both Japan and Thailand. His expertise spans strategic design, web production, exhibition design, and digital transformation. As a researcher, he explores how art and design can contribute to social inclusion and community revitalization.',
          th: 'หลังจากร่วมงานกับ The Japan Foundation กรุงเทพฯ และมหาวิทยาลัยเคโอ ได้เป็นผู้นำโครงการข้ามภาคส่วนที่เชื่อมโยงองค์กร ภาครัฐ และมหาวิทยาลัยทั้งในญี่ปุ่นและไทย มีความเชี่ยวชาญด้านการออกแบบเชิงกลยุทธ์ การพัฒนาเว็บไซต์ การออกแบบนิทรรศการ และ Digital Transformation รวมถึงงานวิจัยด้านศิลปะและการออกแบบเพื่อการมีส่วนร่วมทางสังคมและการฟื้นฟูชุมชน',
        },
        tags: ['UX Research', 'Market Entry', 'Business Design'],
      },
      {
        id: 'navarat',
        initials: 'NP',
        loc: 'Bangkok',
        photo: '../assets/images/members/navarat.jpg',
        name: { ja: 'ナワラット', en: 'Navarat', th: 'นวรัตน์' },
        role: { ja: 'CTO / データアナリスト', en: 'CTO / Data Analyst', th: 'CTO / Data Analyst' },
        bio: {
          ja: 'マヒドン大学卒業後、英国にて修士号を取得。セントラル・グループにてデータアナリティクスマネージャーを歴任し、消費者行動分析およびEコマース最適化を専門とする。分析・実装・マネジメントを統合し、日系企業およびタイ現地クライアントのデータ駆動型プロジェクトを牽引。タイチームのCTOも務める。',
          en: 'Holds a master’s degree from the UK after graduating from Mahidol University. Formerly served as a data analytics manager at Central Group, specializing in consumer behavior analysis and e-commerce optimization. Integrates analytics, implementation, and management to lead data-driven projects for both Japanese and local clients. Also serves as CTO of the Thailand team.',
          th: 'สำเร็จการศึกษาระดับปริญญาตรีจากมหาวิทยาลัยมหิดล และปริญญาโทจากสหราชอาณาจักร เคยดำรงตำแหน่ง Data Analytics Manager ที่ Central Group เชี่ยวชาญด้านการวิเคราะห์พฤติกรรมผู้บริโภคและเพิ่มประสิทธิภาพอีคอมเมิร์ซ ผสานการวิเคราะห์ การพัฒนา และการบริหารโครงการเพื่อนำทีมขับเคลื่อนโปรเจกต์ด้วยข้อมูลให้ทั้งลูกค้าญี่ปุ่นและไทย พร้อมดำรงตำแหน่ง CTO ประจำทีมประเทศไทย',
        },
        tags: ['Data Analytics', 'AI & Systems', 'Digital Marketing'],
      },
      {
        id: 'sophawara',
        initials: 'SP',
        loc: 'Bangkok',
        photo: '../assets/images/members/sophawara.jpg',
        name: { ja: 'ソファワラ', en: 'Sophawara', th: 'โสภาวรา' },
        role: { ja: 'プロジェクトマネージャー', en: 'Project Manager', th: 'Project Manager' },
        bio: {
          ja: 'マヒドン大学情報通信技術学部卒業、タマサート大学情報システムマネジメント修士号取得。FWD生命およびサイアム商業銀行（SCB）にてフィンテックプロダクト開発に従事。要件定義とプロジェクトマネジメントのスキルを活かし、ビジネスとテクノロジーの架け橋としてDX推進を牽引している。',
          en: 'Earned a bachelor’s degree in Information and Communication Technology from Mahidol University and a master’s degree in Information Systems Management from Thammasat University. Experienced in fintech product development at FWD Insurance and Siam Commercial Bank. Skilled in requirement engineering and project management, driving DX initiatives as a bridge between business and technology.',
          th: 'สำเร็จการศึกษาระดับปริญญาตรีสาขาเทคโนโลยีสารสนเทศและการสื่อสารจากมหาวิทยาลัยมหิดล และปริญญาโทสาขาการจัดการระบบสารสนเทศจากมหาวิทยาลัยธรรมศาสตร์ มีประสบการณ์ด้านการพัฒนาผลิตภัณฑ์ฟินเทคที่ FWD Insurance และธนาคารไทยพาณิชย์ (SCB) เชี่ยวชาญด้าน Requirement Engineering และการบริหารโครงการ เพื่อขับเคลื่อน DX ในฐานะตัวกลางเชื่อมโยงธุรกิจและเทคโนโลยี',
        },
        tags: ['Project Management', 'Exhibitions', 'Bilingual Ops'],
      },
      {
        id: 'mind',
        initials: 'MD',
        loc: 'Bangkok',
        photo: '../assets/images/members/mind.jpg',
        name: { ja: 'マインド', en: 'Mind', th: 'มายด์' },
        role: { ja: 'ブランディングプランナー', en: 'Branding Planner', th: 'Branding Planner' },
        bio: {
          ja: '日本ブランドのタイ市場ローカライズ、SNS・PR戦略、ブランドストーリー設計およびクリエイティブディレクションを担当。',
          en: 'Crafts brand localization strategies, PR storytelling, and creative direction for Japanese brands entering Thailand.',
          th: 'วางแผนกลยุทธ์แบรนด์ การปรับภาพลักษณ์สินค้าญี่ปุ่นให้เข้ากับตลาดไทย และดูแลทิศทางครีเอทีฟ',
        },
        tags: ['Brand Strategy', 'Localization', 'PR Planning'],
      },
      {
        id: 'panjarin',
        initials: 'PJ',
        loc: 'Bangkok',
        photo: '../assets/images/members/panjarin.jpg',
        name: { ja: 'パンヴァリン', en: 'Panvarin', th: 'ปันวรินทร์' },
        role: { ja: 'マーケティングディレクター', en: 'Marketing Director', th: 'Marketing Director' },
        bio: {
          ja: '多言語Webサイト・LP・デジタルサービスのUIデザインとアクセシビリティ設計を担当。',
          en: 'Designs multilingual websites, landing pages, and accessible digital experiences for cross-border users.',
          th: 'ออกแบบ UI/UX สำหรับเว็บไซต์หลายภาษา และประสบการณ์ดิจิทัลที่ใช้งานง่ายสำหรับทุกคน',
        },
        tags: ['UI/UX Design', 'Accessibility', 'Design Systems'],
      },
      {
        id: 'nutthiya',
        initials: 'NT',
        loc: 'Bangkok',
        photo: '../assets/images/members/nutthiya.jpg',
        name: { ja: 'ティティマ', en: 'Thitima', th: 'ฐิติมา' },
        role: { ja: 'シニア UX/UIデザイナー', en: 'Senior UX/UI Designer', th: 'Senior UX/UI Designer' },
        bio: {
          ja: 'タイ現地メディア連携、B2Bリード獲得キャンペーン、展示会プロモーション運営を担当。',
          en: 'Drives local Thai media outreach, B2B lead generation campaigns, and exhibition PR programs.',
          th: 'ดูแลประชาสัมพันธ์สื่อท้องถิ่น แคมเปญการตลาด B2B และการโปรโมตงานแสดงสินค้าในไทย',
        },
        tags: ['B2B Marketing', 'Thai Media PR', 'Campaigns'],
      },
      {
        id: 'minto',
        initials: 'MT',
        loc: 'Bangkok',
        photo: '../assets/images/members/minto.jpg',
        name: { ja: 'ミント', en: 'Mint', th: 'มิ้นท์' },
        role: { ja: 'UX/UIデザイナー', en: 'UX/UI Designer', th: 'UX/UI Designer' },
        bio: {
          ja: 'JETROマッチングイベント、ビジネス視察ツアー、会場運営および現地パートナー調整を担当。',
          en: 'Coordinates JETRO matchmaking events, executive business tours, and on-site venue operations.',
          th: 'ประสานงานจัดอีเวนต์จับคู่ธุรกิจ JETRO ทัวร์ดูงานองค์กร และการบริหารงานหน้างาน',
        },
        tags: ['Event Operations', 'Business Tours', 'Hospitality'],
      },
      {
        id: 'yonamine',
        initials: 'YY',
        loc: 'Bangkok / Japan',
        photo: '../assets/images/members/yonamine.jpg',
        name: { ja: 'カタロエック', en: 'Khataruek', th: 'คทาฤกษ์' },
        role: { ja: 'フルスタックエンジニア', en: 'Full-Stack Engineer', th: 'Full-Stack Engineer' },
        bio: {
          ja: '日本企業のタイ進出初期相談、パートナー探索、商談マッチング設計をサポート。',
          en: 'Supports Japanese enterprises with initial Thailand market entry advisory, partner scouting, and B2B matchmaking.',
          th: 'ดูแลการพัฒนาธุรกิจ ค้นหาพาร์ทเนอร์ในไทย และออกแบบการจับคู่ธุรกิจสำหรับองค์กรญี่ปุ่น',
        },
        tags: ['Market Entry', 'Partner Scouting', 'B2B Sales'],
      },
      {
        id: 'mai',
        initials: 'MI',
        loc: 'Bangkok',
        photo: '../assets/images/members/mai.jpg',
        name: { ja: 'ワラ', en: 'Wara', th: 'วรา' },
        role: { ja: 'テクニカルリード', en: 'Technical Lead', th: 'Technical Lead' },
        bio: {
          ja: '日本語・タイ語・英語のコピーライティング、記事編集、展示会資料の多言語ローカライズを担当。',
          en: 'Handles trilingual copywriting, editorial articles, and culturally adapted exhibition collateral.',
          th: 'ดูแลงานเขียนคอนเทนต์ แปลและปรับเนื้อหา 3 ภาษา (ไทย อังกฤษ ญี่ปุ่น) สำหรับสื่อและนิทรรศการ',
        },
        tags: ['Trilingual Copy', 'Editorial', 'Localization'],
      },
      {
        id: 'pao',
        initials: 'PO',
        loc: 'Bangkok',
        photo: '../assets/images/members/pao.jpg',
        name: { ja: 'ベン', en: 'Ben', th: 'เบน' },
        role: { ja: 'フロントエンドエンジニア', en: 'Frontend Engineer', th: 'Frontend Engineer' },
        bio: {
          ja: 'フロントエンド・バックエンド開発、CMS構築、AIチャットボットおよび業務自動化ツールを実装。',
          en: 'Builds modern web applications, CMS platforms, AI concierge tools, and workflow automations.',
          th: 'พัฒนาเว็บไซต์ ระบบ CMS แชตบอต AI และระบบอัตโนมัติสำหรับองค์กร',
        },
        tags: ['Web Engineering', 'CMS', 'AI Integration'],
      },
      {
        id: 'pong',
        initials: 'PG',
        loc: 'Bangkok',
        photo: '../assets/images/members/pong.jpg',
        name: { ja: 'ネン', en: 'Nen', th: 'แนน' },
        role: { ja: 'ITサポート / 総務・経理', en: 'IT Support / General Affairs & Accounting', th: 'IT Support / ธุรการและบัญชี' },
        bio: {
          ja: '展示会ブース空間デザイン、カタログ、サイネージおよびイベントグラフィック制作を担当。',
          en: 'Creates exhibition pavilion architecture, product catalogs, signage, and event visual identities.',
          th: 'ออกแบบบูธนิทรรศการ แคตตาล็อก ป้ายสื่อสาร และกราฟิกสำหรับงานอีเวนต์นานาชาติ',
        },
        tags: ['Exhibition Design', 'Graphic Design', 'Catalogs'],
      },
    ],

    partners: [
      {
        id: 'p1',
        initials: 'KH',
        loc: 'Tokyo',
        photo: '../assets/images/members/p1.jpg',
        name: { ja: '松川祐子', en: 'Yuko Matsukawa', th: 'Yuko Matsukawa' },
        role: { ja: 'デザイナー / ディレクター', en: 'Designer / Director', th: 'Designer / Director' },
        bio: {
          ja: 'Alt Design Office, Inc.（東京）にて日本側クライアント窓口、提案設計、プロジェクト統括を担当。',
          en: 'Leads Japan-side client advisory and project direction at Alt Design Office, Inc. in Tokyo.',
          th: 'ดูแลลูกค้าและทิศทางโครงการฝั่งประเทศญี่ปุ่น ณ สำนักงานโตเกียว',
        },
        tags: ['Tokyo Hub', 'Account Direction', 'Consulting'],
      },
      {
        id: 'p2',
        initials: 'SM',
        loc: 'Osaka / Bangkok',
        photo: '../assets/images/members/p2.png',
        name: { ja: '荒木由香里', en: 'Yukari Araki', th: 'Yukari Araki' },
        role: { ja: 'デザイナー / ディレクター', en: 'Designer / Director', th: 'Designer / Director' },
        bio: {
          ja: '大阪公立大学・チュラロンコン大学との都市レジリエンスおよびデザイン研究連携を推進。',
          en: 'Collaborates on Urban Resilience and design research between Osaka Metropolitan University and Chulalongkorn University.',
          th: 'ร่วมวิจัยด้าน Urban Resilience และงานออกแบบระหว่างมหาวิทยาลัยในญี่ปุ่นและจุฬาลงกรณ์มหาวิทยาลัย',
        },
        tags: ['Academic R&D', 'Urban Resilience', 'UX'],
      },
      {
        id: 'p3',
        initials: 'KT',
        loc: 'Tokyo',
        photo: '../assets/images/members/p3.jpg',
        name: { ja: '加藤亮', en: 'Ryo Kato', th: 'Ryo Kato' },
        role: { ja: 'イベント・展示会ディレクター', en: 'Event & Exhibition Director', th: 'Event & Exhibition Director' },
        bio: {
          ja: '製造業向けAI導入、クラウド基盤設計、日タイ開発チームの技術アドバイザリーを担当。',
          en: 'Advises on manufacturing AI deployments, cloud architecture, and cross-border engineering.',
          th: 'ให้คำปรึกษาด้านสถาปัตยกรรมระบบ AI และ DX สำหรับภาคอุตสาหกรรม',
        },
        tags: ['Manufacturing DX', 'Cloud', 'AI Architecture'],
      },
      {
        id: 'p4',
        initials: 'YN',
        loc: 'Fukuoka',
        photo: '../assets/images/members/p4.png',
        name: { ja: '川島美桜', en: 'Mio Kawashima', th: 'Mio Kawashima' },
        role: { ja: 'デザイナー', en: 'Designer', th: 'Designer' },
        bio: {
          ja: '福岡市・東京都のスタートアップ海外展開プログラムおよびピッチイベント連携を支援。',
          en: 'Connects Japanese startups from Fukuoka and Tokyo with Southeast Asian investors and corporates.',
          th: 'เชื่อมโยงสตาร์ทอัพจากฟุกุโอกะและโตเกียวเข้ากับนักลงทุนและองค์กรในเอเชียตะวันออกเฉียงใต้',
        },
        tags: ['Startups', 'Open Innovation', 'Pitching'],
      },
      {
        id: 'p5',
        initials: 'AR',
        loc: 'Bangkok',
        photo: '../assets/images/members/p5.png',
        name: { ja: '飯野篤志', en: 'Atsushi Iino', th: 'Atsushi Iino' },
        role: { ja: 'フロントエンドエンジニア', en: 'Frontend Engineer', th: 'Frontend Engineer' },
        bio: {
          ja: 'BITEC・QSNCCなどタイ主要展示会場でのパビリオン施工・安全管理・現場ディレクションを担当。',
          en: 'Directs pavilion fabrication, compliance, and on-site installation at BITEC and QSNCC Bangkok.',
          th: 'ควบคุมการผลิตและติดตั้งบูธนิทรรศการ ณ ไบเทค และศูนย์ฯ สิริกิติ์',
        },
        tags: ['Pavilion Build', 'BITEC / QSNCC', 'Production'],
      },
      {
        id: 'p6',
        initials: 'MI2',
        loc: 'Tokyo',
        photo: '../assets/images/members/p6.jpg',
        name: { ja: '波形理世', en: 'Riyo Namigata', th: 'Riyo Namigata' },
        role: { ja: '空間デザイナー', en: 'Spatial Designer', th: 'Spatial Designer' },
        bio: {
          ja: 'コーポレートブランディング、アートディレクション、日系企業のグローバルCI刷新を牽引。',
          en: 'Directs corporate identity, visual systems, and global brand refreshes for Japanese enterprises.',
          th: 'ดูแลทิศทางงานสร้างสรรค์และอัตลักษณ์องค์กรสำหรับแบรนด์ญี่ปุ่นในตลาดต่างประเทศ',
        },
        tags: ['Art Direction', 'Corporate Identity', 'Branding'],
      },
      {
        id: 'p7',
        initials: 'CN',
        loc: 'Bangkok',
        photo: '../assets/images/members/p7.jpg',
        name: { ja: '丸山裕子', en: 'Yuko Maruyama', th: 'Yuko Maruyama' },
        role: { ja: 'イラストレーター', en: 'Illustrator', th: 'Illustrator' },
        bio: {
          ja: '政府系フォーラム、DXカンファレンス、役員商談での日タイ専門通訳を担当。',
          en: 'Provides executive-level Japanese–Thai interpretation for government forums and B2B negotiations.',
          th: 'ล่ามมืออาชีพไทย–ญี่ปุ่นสำหรับงานประชุมภาครัฐ ฟอรัม DX และการเจรจาธุรกิจระดับผู้บริหาร',
        },
        tags: ['Interpretation', 'B2B Negotiation', 'Forums'],
      },
      {
        id: 'p8',
        initials: 'HS',
        loc: 'Tokyo',
        photo: '../assets/images/members/p8.jpg',
        name: { ja: '赤垣敬典', en: 'Takanori Akagaki', th: 'Takanori Akagaki' },
        role: { ja: 'エンジニア / ディレクター', en: 'Engineer / Director', th: 'Engineer / Director' },
        bio: {
          ja: '脱炭素・カーボンクレジット・ESG関連プロジェクトの日タイ市場調査および戦略立案を支援。',
          en: 'Supports decarbonization, carbon credit, and ESG market entry projects across Thailand and Japan.',
          th: 'ที่ปรึกษาโครงการความยั่งยืน คาร์บอนเครดิต และกลยุทธ์ ESG ไทย–ญี่ปุ่น',
        },
        tags: ['Sustainability', 'Carbon', 'ESG Strategy'],
      },
      {
        id: 'p9',
        initials: 'KW',
        loc: 'Bangkok',
        photo: '../assets/images/members/p9.jpg',
        name: { ja: '広江彩子', en: 'Ayako Hiroe', th: 'Ayako Hiroe' },
        role: { ja: 'SEOエンジニア', en: 'SEO Engineer', th: 'SEO Engineer' },
        bio: {
          ja: '展示会アフタームービー、企業プロモーション映像、インタビュー撮影および編集を担当。',
          en: 'Produces exhibition aftermovies, executive interviews, and brand documentary photography.',
          th: 'ถ่ายทำและตัดต่อวิดีโองานนิทรรศการ บทสัมภาษณ์ผู้บริหาร และภาพนิ่งองค์กร',
        },
        tags: ['Videography', 'Photography', 'Storytelling'],
      },
      {
        id: 'p10',
        initials: 'FF',
        loc: 'Bangkok / Tokyo',
        photo: '../assets/images/members/p10.jpg',
        name: { ja: 'フィオナ・ツォイ', en: 'Fiona Tsoi', th: 'Fiona Tsoi' },
        role: { ja: 'SEOプランナー / ライター', en: 'SEO Planner / Writer', th: 'SEO Planner / Writer' },
        bio: {
          ja: 'タイ消費者インサイト調査、デプスインタビュー、競合ベンチマーク分析を担当。',
          en: 'Conducts Thai consumer insight studies, in-depth interviews, and competitive benchmarking.',
          th: 'วิจัยพฤติกรรมผู้บริโภคไทย สัมภาษณ์เชิงลึก และวิเคราะห์คู่แข่งในตลาด',
        },
        tags: ['Market Research', 'Interviews', 'Consumer Insights'],
      },
      {
        id: 'p11',
        initials: 'MK',
        loc: 'Tokyo',
        photo: '../assets/images/members/p11.jpg',
        name: { ja: '江尻亜由子', en: 'Ayuko Ejiri', th: 'Ayuko Ejiri' },
        role: { ja: '編集 / ライター', en: 'Editor / Writer', th: 'Editor / Writer' },
        bio: {
          ja: 'GA4設計、多言語SEO戦略、コンバージョン率最適化（CRO）を支援。',
          en: 'Optimizes GA4 measurement, multilingual SEO architecture, and conversion rate performance.',
          th: 'วางระบบวัดผล GA4 กลยุทธ์ SEO หลายภาษา และการเพิ่มอัตราการเปลี่ยนผู้ชมเป็นลูกค้า',
        },
        tags: ['GA4 Analytics', 'Multilingual SEO', 'CRO'],
      },
      {
        id: 'p12',
        initials: 'TN',
        loc: 'Osaka',
        photo: '../assets/images/members/p12.jpg',
        name: { ja: '喜多二三雄', en: 'Fumio Kita', th: 'Fumio Kita' },
        role: { ja: 'カメラマン', en: 'Photographer', th: 'Photographer' },
        bio: {
          ja: '在タイ日系工場ネットワークおよびサプライチェーン連携のアドバイザリーを担当。',
          en: 'Advises on Japanese factory networks and industrial supply-chain partnerships in Thailand.',
          th: 'ที่ปรึกษาเครือข่ายโรงงานญี่ปุ่นและซัพพลายเชนภาคอุตสาหกรรมในประเทศไทย',
        },
        tags: ['Manufacturing', 'Supply Chain', 'Industrial B2B'],
      },
      {
        id: 'p13',
        initials: 'PL',
        loc: 'Bangkok',
        photo: '../assets/images/members/p13.jpg',
        name: { ja: '森小百合', en: 'Sayuri Mori', th: 'Sayuri Mori' },
        role: { ja: 'デザイナー / 総務', en: 'Designer / General Affairs', th: 'Designer / General Affairs' },
        bio: {
          ja: 'Facebook・LINE OA・Instagramを中心としたタイ向けブランドコミュニティ運用を担当。',
          en: 'Manages Thai-market brand communities across Facebook, LINE OA, and Instagram.',
          th: 'บริหารช่องทางโซเชียลมีเดีย Facebook, LINE OA และชุมชนแบรนด์ในตลาดไทย',
        },
        tags: ['LINE OA', 'Social Media', 'Community'],
      },
    ],

    advisors: [
      {
        id: 'matsuda',
        initials: 'MM',
        loc: 'Japan',
        photo: '../assets/images/members/matsuda.jpg',
        name: { ja: '長田元気', en: 'Genki Nagata', th: 'Genki Nagata' },
        role: { ja: 'テクノロジー開発・AI活用領域（LINEヤフー研究所）', en: 'Technology Development & AI (LY Research)', th: 'พัฒนาเทคโนโลยีและ AI (LY Research)' },
        bio: {
          ja: '日本法に基づく契約法務、知的財産、日タイ越境取引のリーガルチェックおよび法務ガバナンスを支援。',
          en: 'Advises on Japanese corporate law, cross-border contracts, intellectual property, and governance.',
          th: 'ให้คำปรึกษาด้านกฎหมายธุรกิจญี่ปุ่น สัญญาข้ามพรมแดน และทรัพย์สินทางปัญญา',
        },
        tags: ['Japan Corporate Law', 'Cross-Border Contracts', 'Governance'],
      },
      {
        id: 'fujie',
        initials: 'DF',
        loc: 'Thailand',
        photo: '../assets/images/members/fujie.jpg',
        name: { ja: 'マトゥラダー', en: 'Mathurada', th: 'มธุรดา' },
        role: { ja: 'ブランディング・デザイン戦略領域（RMUTR）', en: 'Branding & Design Strategy (RMUTR)', th: 'กลยุทธ์แบรนด์และการออกแบบ (RMUTR)' },
        bio: {
          ja: 'タイ会社法、BOI・ライセンス規制、現地法人設立および労務コンプライアンスの専門アドバイスを提供。',
          en: 'Specializes in Thai corporate law, BOI licensing, entity setup, and cross-border regulatory compliance.',
          th: 'เชี่ยวชาญกฎหมายธุรกิจไทย การจัดตั้งบริษัท ใบอนุญาต และกฎระเบียบข้ามพรมแดน',
        },
        tags: ['Thailand Law', 'Compliance', 'Entity Setup'],
      },
      {
        id: 'haji',
        initials: 'HH',
        loc: 'Japan / Thailand',
        photo: '../assets/images/members/haji.png',
        name: { ja: 'ミザヌール', en: 'Mizanur', th: 'Mizanur' },
        role: { ja: '教育DX・ナレッジデザイン領域（BRUR）', en: 'Education DX & Knowledge Design (BRUR)', th: 'Education DX & Knowledge Design (BRUR)' },
        bio: {
          ja: '日タイ両国の法人税務、国際取引、移転価格および財務体制の構築をサポート（タイ側CPA：Prachaya Nimnuan氏と連携）。',
          en: 'Supports domestic and international tax structuring across Japan and Thailand alongside Thai CPA Prachaya Nimnuan.',
          th: 'ดูแลโครงสร้างภาษีทั้งในไทยและญี่ปุ่นสำหรับธุรกรรมข้ามพรมแดนร่วมกับผู้สอบบัญชีรับอนุญาตในไทย',
        },
        tags: ['International Tax', 'Japan–Thailand CPA', 'Finance'],
      },
    ],

    strategic: [
      {
        id: 'parin',
        initials: 'PS',
        loc: 'Bangkok',
        photo: '../assets/images/home-v2/partner-parin.jpg',
        name: { ja: 'Parin Sarasin', en: 'Parin Sarasin', th: 'Parin Sarasin' },
        role: {
          ja: '経営層とのリレーション｜戦略パートナー（Glowfish）',
          en: 'Executive Relations | Strategic Partner (Glowfish)',
          th: 'ความสัมพันธ์ระดับผู้บริหาร | พาร์ทเนอร์เชิงกลยุทธ์ (Glowfish)',
        },
        bio: {
          ja: 'バンコクのビジネスコミュニティおよびワークスペース「Glowfish」を通じ、経営層リレーションと日タイ企業の共創拠点形成を支援。',
          en: 'Connects Japanese and Thai executives through Glowfish’s premier Bangkok business community and executive leadership network.',
          th: 'เชื่อมโยงเครือข่ายผู้บริหารไทย–ญี่ปุ่นผ่านคอมมูนิตี้ธุรกิจ Glowfish ณ กรุงเทพฯ',
        },
        tags: ['Executive Relations', 'Glowfish', 'Community'],
      },
      {
        id: 'chinnatip',
        initials: 'CP',
        loc: 'Bangkok / Tokyo',
        photo: '../assets/images/home-v2/partner-chinnatip.jpg',
        name: { ja: 'Chinnatip Phornprapha', en: 'Chinnatip Phornprapha', th: 'Chinnatip Phornprapha' },
        role: {
          ja: '越境ビジネス｜戦略パートナー（Siam Kokopelli）',
          en: 'Cross-Border Business | Strategic Partner (Siam Kokopelli)',
          th: 'ธุรกิจข้ามพรมแดน | พาร์ทเนอร์เชิงกลยุทธ์ (Siam Kokopelli)',
        },
        bio: {
          ja: 'タイ有力ビジネスネットワークと越境事業開発の知見を活かし、日本企業の市場参入・パートナーシップ構築を戦略面から支援。',
          en: 'Advises on cross-border business development, enterprise partnerships, and Thailand market entry strategy.',
          th: 'ให้คำปรึกษาด้านการพัฒนาธุรกิจข้ามพรมแดนและการสร้างพันธมิตรองค์กรในประเทศไทย',
        },
        tags: ['Cross-Border Business', 'Siam Kokopelli', 'Partnerships'],
      },
      {
        id: 'nares',
        initials: 'ND',
        loc: 'Bangkok',
        photo: '../assets/images/home-v2/partner-nares.jpg',
        name: { ja: 'Dr. Nares Damrongchai', en: 'Dr. Nares Damrongchai', th: 'Dr. Nares Damrongchai' },
        role: {
          ja: 'サイエンス＆イノベーション｜戦略アドバイザー（TCELS 元CEO）',
          en: 'Science & Innovation | Strategic Advisor (Former CEO, TCELS)',
          th: 'วิทยาศาสตร์และนวัตกรรม | ที่ปรึกษาเชิงกลยุทธ์ (อดีต CEO, TCELS)',
        },
        bio: {
          ja: 'タイライフサイエンス研究センター（TCELS）元CEO。サイエンス・ヘルスケア・産官学イノベーション分野の戦略的助言を提供。',
          en: 'Former CEO of TCELS (Thailand Center of Excellence for Life Sciences). Advises on science, healthcare, and public-private innovation.',
          th: 'อดีต CEO ของ TCELS ให้คำปรึกษาเชิงกลยุทธ์ด้านวิทยาศาสตร์ นวัตกรรม และความร่วมมือภาครัฐ–เอกชน',
        },
        tags: ['Science & Innovation', 'Life Sciences', 'Policy & R&D'],
      },
    ],
  };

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
      nav_members: 'コアメンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      hero_sub: '主要メンバー',
      hero_lead: 'バンコク本社を拠点とするコアメンバーを中心に、日タイの大学教授・専門家・パートナーと連携し、事業デザインと現地実行を一貫して推進しています。',
      jump_bkk: 'バンコクオフィス (11)',
      jump_partners: '東京拠点・専門パートナー (13)',
      jump_advisors: '顧問・アドバイザー (3)',
      jump_gallery: 'Core Gallery View ↗',
      sec_bangkok: 'BANGKOK OFFICE / バンコクオフィス',
      sec_partners: 'PARTNERS & EXPERTS / 東京拠点・専門パートナー',
      sec_advisors: 'ADVISORS / 顧問・アドバイザー',
      sec_strategic: 'STRATEGIC PARTNERS & ADVISOR / 戦略パートナー・アドバイザー',
      prof_badge: 'プロフィール',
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
      hero_sub: 'Core Team, Partners & Advisors',
      hero_lead: 'Led by our core team in Bangkok and Tokyo, we collaborate closely with professors, domain experts, and legal/tax advisors across Thailand and Japan.',
      jump_bkk: 'Bangkok Office (11)',
      jump_partners: 'Tokyo & Partners (13)',
      jump_advisors: 'Advisors (3)',
      jump_gallery: 'Core Gallery View ↗',
      sec_bangkok: 'BANGKOK OFFICE',
      sec_partners: 'TOKYO & SPECIALIST PARTNERS',
      sec_advisors: 'LEGAL & TAX ADVISORS',
      sec_strategic: 'STRATEGIC PARTNERS & ADVISOR',
      prof_badge: 'Profile',
      contact_cta: 'Get in Touch for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our 2026 Corporate Profile & case study deck',
      pf_recruit: 'Collaborating across Bangkok and Tokyo',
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
      nav_voice: 'เสียงจากลูกค้า',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      hero_sub: 'ทีมงานหลัก พาร์ทเนอร์ และที่ปรึกษา',
      hero_lead: 'นำโดยทีมงานหลักในกรุงเทพฯ และโตเกียว ผสานความร่วมมือกับคณาจารย์ ผู้เชี่ยวชาญเฉพาะทาง และที่ปรึกษาด้านกฎหมาย–ภาษีทั้งไทยและญี่ปุ่น',
      jump_bkk: 'สำนักงานกรุงเทพฯ (11)',
      jump_partners: 'โตเกียวและพาร์ทเนอร์ (13)',
      jump_advisors: 'ที่ปรึกษาและผู้ทรงคุณวุฒิ (3)',
      jump_gallery: 'มุมมองแกลเลอรี Core ↗',
      sec_bangkok: 'BANGKOK OFFICE / สำนักงานกรุงเทพฯ',
      sec_partners: 'PARTNERS & EXPERTS / โตเกียวและพาร์ทเนอร์ผู้เชี่ยวชาญ',
      sec_advisors: 'ADVISORS / ที่ปรึกษาด้านกฎหมายและภาษี',
      sec_strategic: 'STRATEGIC PARTNERS & ADVISOR / พาร์ทเนอร์และที่ปรึกษาเชิงกลยุทธ์',
      prof_badge: 'โปรไฟล์',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสาร Corporate Profile 2026 และกรณีศึกษา',
      pf_recruit: 'ร่วมงานและสร้างความร่วมมือทั้งในกรุงเทพฯ และโตเกียว',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  const CATCHPHRASES = {
    nobuto: {
      ja: '社会システムのデザインを通じて、日本とタイをつなぐ。',
      en: 'Connecting Japan and Thailand through the design of social systems.',
      th: 'เชื่อมโยงญี่ปุ่นและไทยผ่านการออกแบบระบบสังคม',
    },
    navarat: {
      ja: 'データを戦略に変え、戦略を成長へとつなぐ。',
      en: 'Turning data into strategy, and strategy into growth.',
      th: 'เปลี่ยนข้อมูลให้เป็นกลยุทธ์ และเปลี่ยนกลยุทธ์ให้เป็นการเติบโต',
    },
    sophawara: {
      ja: 'ビジネスとテクノロジーを、確かな精度で橋渡しする。',
      en: 'Bridging business and technology with precision.',
      th: 'เชื่อมโยงธุรกิจและเทคโนโลยีเข้าด้วยกันอย่างแม่นยำ',
    },
    mind: {
      ja: 'ブランドの本質を現地に響くストーリーへ翻訳する',
      en: 'Translating brand essence into stories that resonate locally',
      th: 'ถ่ายทอดแก่นแท้ของแบรนด์ให้กลายเป็นเรื่องราวที่เข้าถึงใจตลาดไทย',
    },
  };

  const DEFAULT_CATCH = {
    ja: '専門性と誠実なクリエイティブで、日タイの新しい接点をつくる',
    en: 'Creating meaningful Japan–Thailand touchpoints through craft and expertise',
    th: 'สร้างจุดเชื่อมต่อใหม่ระหว่างไทย–ญี่ปุ่นด้วยความเชี่ยวชาญและความใส่ใจ',
  };

  let expandedMemberId = null;
  const revealedIds = new Set();
  let mbObserver = null;

  const observeMemberCards = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.mb-card.mb-reveal:not(.is-visible)');
    if (!targets.length) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => {
        el.classList.add('is-visible');
        if (el.dataset.memberId) revealedIds.add(el.dataset.memberId);
      });
      return;
    }
    if (mbObserver) mbObserver.disconnect();
    mbObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.dataset.memberId) revealedIds.add(entry.target.dataset.memberId);
            mbObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );
    targets.forEach((el) => mbObserver.observe(el));
  };

  const renderGroup = (containerId, list) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const ui = UI[currentLang] || UI.ja;
    container.innerHTML = '';

    list.forEach((m, index) => {
      const name = m.name[currentLang] || m.name.ja;
      const role = m.role[currentLang] || m.role.ja;
      const bio = m.bio[currentLang] || m.bio.ja;
      const catchObj = CATCHPHRASES[m.id] || DEFAULT_CATCH;
      const catchText = catchObj[currentLang] || catchObj.ja;
      const isExpanded = expandedMemberId === m.id;

      const alreadyShown = revealedIds.has(m.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.dataset.memberId = m.id;
      card.className = `mb-card${(index + 1) % 4 === 0 ? ' has-badge' : ''}${isExpanded ? ' is-expanded' : ''}${alreadyShown ? '' : ' mb-reveal'}`;
      if (!alreadyShown) {
        card.style.setProperty('--mb-delay', `${(index % 4) * 0.09}s`);
      }
      card.setAttribute('aria-expanded', String(isExpanded));
      card.setAttribute('aria-label', `${name} — ${role}`);

      const mediaHtml = m.photo
        ? `<img src="${m.photo}" alt="${name.replace(/"/g, '&quot;')}" loading="lazy" />`
        : `<div class="mb-monogram"><span class="mb-mono-letters">${m.initials}</span><span class="mb-mono-loc">${m.loc}</span></div>`;

      const tagsHtml = m.tags.map((tag) => `<span class="mb-inline-tag">${tag}</span>`).join('');

      card.innerHTML = `
        <div class="mb-card-visual">
          <div class="mb-photo-box">
            ${mediaHtml}
            <span class="mb-prof-badge">${ui.prof_badge}</span>
          </div>
          <div class="mb-card-meta">
            <span class="mb-card-role">${role}</span>
            <span class="mb-card-name">${name}</span>
          </div>
        </div>
        <div class="mb-inline-detail">
          <div class="mb-inline-top">
            <span class="mb-inline-role">${role} · ${m.loc}</span>
            <span class="mb-inline-close" aria-hidden="true">×</span>
          </div>
          <span class="mb-inline-name">${name}</span>
          <span class="mb-inline-catch">${catchText}</span>
          <p class="mb-inline-bio">${bio}</p>
          <div class="mb-inline-tags">${tagsHtml}</div>
        </div>
      `;

      card.addEventListener('click', () => {
        const wasExpanded = card.classList.contains('is-expanded');

        // Collapse any currently expanded card across all sections
        document.querySelectorAll('.mb-card.is-expanded').forEach((openCard) => {
          openCard.classList.remove('is-expanded');
          openCard.setAttribute('aria-expanded', 'false');
        });

        if (wasExpanded) {
          expandedMemberId = null;
        } else {
          expandedMemberId = m.id;
          card.classList.add('is-expanded');
          card.setAttribute('aria-expanded', 'true');
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      container.appendChild(card);
    });
  };

  const renderAll = () => {
    const ui = UI[currentLang] || UI.ja;
    document.documentElement.lang = currentLang;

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

    renderGroup('gridBangkok', ROSTER.bangkok);
    renderGroup('gridPartners', ROSTER.partners);
    renderGroup('gridAdvisors', ROSTER.advisors);
    renderGroup('gridStrategic', ROSTER.strategic);
    observeMemberCards();
  };

  // Language switch
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderAll();
    });
  });

  // Jump pill active state
  document.querySelectorAll('.mb-jump-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mb-jump-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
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
    if (e.key === 'Escape') {
      closeModal();
      expandedMemberId = null;
      document.querySelectorAll('.mb-card.is-expanded').forEach((openCard) => {
        openCard.classList.remove('is-expanded');
        openCard.setAttribute('aria-expanded', 'false');
      });
    }
  });

  renderAll();
})();
