(() => {
  'use strict';

  const NEWS_ITEMS = [
    // Page 1
    {
      id: 'jetro-vol3',
      category: 'EVENT',
      date: '2026.12.03',
      href: 'blog.html?id=dx-ai-2026',
      ja: 'JETROバンコク「タイ製造業DX・AI」2026シリーズ Vol.3（Glowfish Sathorn）の企画・マッチング・現地運営を担当',
      en: 'Delivering JETRO Bangkok Manufacturing DX & AI 2026 Series Vol. 3 at Glowfish Sathorn',
      th: 'รับหน้าที่ดำเนินงาน JETRO กรุงเทพฯ “Manufacturing DX & AI 2026” Vol.3 ณ Glowfish Sathorn',
    },
    {
      id: 'jetro-vol2',
      category: 'EVENT',
      date: '2026.10.20',
      href: 'blog.html?id=dx-ai-2026',
      ja: 'JETROバンコク 製造業DX・AI Vol.2（Glowfish PLAZA Sathorn）にて日本企業11社のピッチ・商談マッチングを実施',
      en: 'Completed JETRO Bangkok Manufacturing DX & AI Vol. 2 with 11 Japanese Companies Pitching',
      th: 'จัดงาน JETRO กรุงเทพฯ Manufacturing DX & AI Vol.2 พร้อมบริษัทญี่ปุ่น 11 แห่งร่วม Pitch',
    },
    {
      id: 'site-2026-news',
      category: 'CO-CREATION',
      date: '2026.06.26',
      href: 'blog.html?id=sync-site-2026',
      ja: 'バンコクにて「SYNC Design & Innovation at SITE 2026」（主催：NIKKEI BP／共催：FOURDIGIT・NIA）を開催',
      en: 'Hosted SYNC Design & Innovation at SITE 2026 in Bangkok with NIKKEI BP, FOURDIGIT & NIA',
      th: 'จัดงาน SYNC Design & Innovation at SITE 2026 ณ กรุงเทพฯ ร่วมกับ NIKKEI BP, FOURDIGIT และ NIA',
    },
    {
      id: 'techsauce-2025-news',
      category: 'WORKS',
      date: '2025.08.15',
      href: 'work-detail.html?id=techsauce',
      ja: '「Techsauce Global Summit 2025」ジャパンパビリオン（東京都・福岡市・JETRO／13社）およびSushi Pitchを統括',
      en: 'Produced Japan Pavilion & Sushi Pitch at Techsauce Global Summit 2025 (13 Startups)',
      th: 'บริหาร Japan Pavilion และ Sushi Pitch งาน Techsauce Global Summit 2025 (13 สตาร์ทอัพ)',
    },
    {
      id: 'asew-2025-news',
      category: 'WORKS',
      date: '2025.07.10',
      href: 'work-detail.html?id=asew',
      ja: '「Asia Sustainable Energy Week 2025」JETROバンコク ジャパンパビリオン（9社）およびJapan Business Tourを支援',
      en: 'Delivered Japan Pavilion at Asia Sustainable Energy Week 2025 (9 Exhibitors) & Business Tour',
      th: 'บริหาร Japan Pavilion งาน Asia Sustainable Energy Week 2025 (9 บริษัท) และ Business Tour',
    },
    // Page 2
    {
      id: 'sansan-lp-news',
      category: 'WORKS',
      date: '2025.06.05',
      href: 'work-detail.html?id=sansan',
      ja: 'Sansan Global「2026年 海外ビジネス戦略LP」および多言語プロモーション設計を担当',
      en: 'Designed & Built Sansan Global 2026 Overseas Business Strategy LP & Multilingual Campaign',
      th: 'ออกแบบและพัฒนา Sansan Global 2026 Overseas Business Strategy LP และแคมเปญหลายภาษา',
    },
    {
      id: 'urec-research-news',
      category: 'CO-CREATION',
      date: '2025.04.18',
      href: 'about.html',
      ja: 'チュラロンコン大学・大阪公立大学（UReC）と都市レジリエンスおよびUXリサーチ共同研究を推進',
      en: 'Advancing Urban Resilience & UX Research with Chulalongkorn University & Osaka Metropolitan Univ.',
      th: 'ร่วมวิจัยด้าน Urban Resilience และ UX กับจุฬาลงกรณ์มหาวิทยาลัยและ Osaka Metropolitan University',
    },
    {
      id: 'fukuoka-tour-news',
      category: 'EVENT',
      date: '2025.03.12',
      href: 'works.html',
      ja: '福岡市スタートアップ視察団向け「Bangkok Innovation & Ecosystem Tour」を企画・運営',
      en: 'Planned & Operated Bangkok Innovation & Ecosystem Tour for Fukuoka City Startup Delegation',
      th: 'วางแผนและดำเนินงาน Bangkok Innovation & Ecosystem Tour สำหรับคณะสตาร์ทอัพเมืองฟุกุโอกะ',
    },
    {
      id: 'green-carbon-news',
      category: 'EVENT',
      date: '2025.02.04',
      href: 'works.html',
      ja: 'Green Carbon社 タイ市場向けカーボン・サステナビリティ共創セミナーの現地運営・通訳を支援',
      en: 'Supported Green Carbon Thailand Sustainability Co-Creation Seminar & Live Interpretation',
      th: 'สนับสนุนการจัดสัมมนาและล่ามด้านความยั่งยืนและคาร์บอนเครดิตในไทยให้แก่ Green Carbon Inc.',
    },
    {
      id: 'nikkei-media-feature',
      category: 'MEDIA',
      date: '2024.11.22',
      href: 'blog.html?id=sync-site-2026',
      ja: '日タイ越境ビジネス・デザイン支援の取り組みがメディアに掲載されました',
      en: 'Featured in Business Media for Japan–Thailand Cross-Border Design & Market Entry Initiatives',
      th: 'บทสัมภาษณ์และรายงานสื่อเกี่ยวกับการสนับสนุนธุรกิจและการออกแบบข้ามพรมแดนไทย–ญี่ปุ่น',
    },
    // Page 3
    {
      id: 'deloitte-open-innovation',
      category: 'CO-CREATION',
      date: '2024.09.14',
      href: 'works.html',
      ja: 'Deloitte Tohmatsu Venture Supportと日タイ越境オープンイノベーション連携プログラムを実施',
      en: 'Collaborated with Deloitte Tohmatsu Venture Support on Japan–Thailand Open Innovation',
      th: 'ร่วมมือกับ Deloitte Tohmatsu Venture Support จัดโปรแกรม Open Innovation ข้ามพรมแดนไทย–ญี่ปุ่น',
    },
    {
      id: 'tat-license-news',
      category: 'MEDIA',
      date: '2024.07.08',
      href: 'about.html#company',
      ja: 'タイ政府観光庁（TAT）正式ライセンス（No. 11/14322）を取得し、法人向けビジネスツアー事業を強化',
      en: 'Obtained Official Tourism Authority of Thailand (TAT) License No. 11/14322 for Business Tours',
      th: 'ได้รับใบอนุญาตธุรกิจนำเที่ยว ททท. (TAT License No. 11/14322) อย่างเป็นทางการ',
    },
    {
      id: 'bitec-exhibition-news',
      category: 'WORKS',
      date: '2024.05.19',
      href: 'works.html',
      ja: 'バンコク国際展示場（BITEC）にて日系企業ブースの空間デザイン・施工・現地PRを一貫サポート',
      en: 'Delivered End-to-End Exhibition Booth Design, Build & Local PR at BITEC Bangkok',
      th: 'ออกแบบ ผลิต และประชาสัมพันธ์บูธนิทรรศการครบวงจร ณ ไบเทค บางนา สำหรับองค์กรชั้นนำจากญี่ปุ่น',
    },
    {
      id: 'tokyo-hub-news',
      category: 'MEDIA',
      date: '2024.03.01',
      href: 'about.html?office=tokyo#company',
      ja: '日本関連法人「Alt Design Office, Inc.」（東京拠点）との二拠点連携体制を拡充',
      en: 'Expanded Dual-Hub Operations with Japan Affiliate Alt Design Office, Inc. in Tokyo',
      th: 'ขยายความร่วมมือสองฐานปฏิบัติการร่วมกับบริษัทในเครือ Alt Design Office, Inc. ณ กรุงโตเกียว',
    },
    {
      id: 'ai-advisory-news',
      category: 'WORKS',
      date: '2024.01.15',
      href: 'service-detail.html?id=tech',
      ja: 'タイ進出企業向けデータ分析・AIシステム開発支援サービス（多言語対応）の提供を開始',
      en: 'Launched Multilingual Data Analytics & AI System Development Advisory for Market Entrants',
      th: 'เปิดตัวบริการวิเคราะห์ข้อมูลและพัฒนาระบบ AI หลายภาษาสำหรับองค์กรญี่ปุ่นที่ขยายตลาดสู่ไทย',
    },
    {
      id: 'zeroboard-th-news',
      category: 'WORKS',
      date: '2023.11.28',
      href: 'works.html',
      ja: 'Zeroboard社 タイ・ASEAN向け脱炭素ソリューションの現地パートナー連携・プロモーションを支援',
      en: 'Supported Zeroboard Thailand & ASEAN Decarbonization Partner Outreach and Promotion',
      th: 'สนับสนุนการเชื่อมโยงพันธมิตรและการตลาดโซลูชันลดคาร์บอนในไทยและอาเซียนให้แก่ Zeroboard',
    },
    {
      id: 'studist-bkk-news',
      category: 'EVENT',
      date: '2023.09.21',
      href: 'works.html',
      ja: 'バンコクにて製造業向け業務標準化・DXワークショップを共催',
      en: 'Co-Hosted Manufacturing Operations & DX Standardization Workshop in Bangkok',
      th: 'ร่วมจัดเวิร์กชอปด้านมาตรฐานการทำงานและ DX สำหรับภาคการผลิต ณ กรุงเทพฯ',
    },
    {
      id: 'nia-ecosystem-news',
      category: 'CO-CREATION',
      date: '2023.07.18',
      href: 'about.html',
      ja: 'タイ国家イノベーション庁（NIA）関連プログラムにて日タイスタートアップ共創セッションを実施',
      en: 'Facilitated Japan–Thailand Startup Co-Creation Session with NIA Innovation Ecosystem',
      th: 'จัดเซสชันความร่วมมือสตาร์ทอัพไทย–ญี่ปุ่นภายใต้เครือข่ายนวัตกรรมร่วมกับ NIA',
    },
    {
      id: 'bangkok-tokyo-media-news',
      category: 'MEDIA',
      date: '2023.05.10',
      href: 'about.html',
      ja: '「東京 × バンコク」二拠点デザインファームとしての越境事業開発モデルが特集されました',
      en: 'Featured in Cross-Border Business Report for Our Tokyo × Bangkok Dual-Hub Design Model',
      th: 'รายงานสื่อพิเศษเกี่ยวกับโมเดลธุรกิจออกแบบสองฐาน กรุงเทพฯ–โตเกียว ของ ALT Design Office',
    },
  ];

  const BLOG_ITEMS = [
    {
      id: 'thai-performing-arts',
      category: 'Co-Creation',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2025.11.12',
      image: '../../assets/images/blog/blog-01.jpg',
      href: 'blog.html',
      ja: 'タイの民俗芸能に触れて、デザインの現場を考える',
      en: 'Experiencing Thai Performing Arts & Rethinking the Craft of Design',
      th: 'สัมผัสรากวัฒนธรรมและศิลปะการแสดงไทย สู่แนวคิดการทำงานออกแบบ',
    },
    {
      id: 'exhibition-design-flow',
      category: 'Exhibition',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2025.10.05',
      image: '../../assets/images/blog/blog-02.jpg',
      href: 'blog.html',
      ja: '展示会デザインは「人が動く仕組み」をつくること。弊社の空間設計とマネジメントの現場',
      en: 'Exhibition Design Is About Creating Systems That Move People',
      th: 'การออกแบบงานแสดงสินค้าคือการสร้างกลไกที่ขับเคลื่อนผู้คน',
    },
    {
      id: 'research-and-practice',
      category: 'Co-Creation',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2025.09.17',
      image: '../../assets/images/blog/blog-03.jpg',
      href: 'blog.html',
      ja: '研究と実践をつなぐ作法—人が一歩を踏み出す接点をどう設計するか',
      en: 'Bridging Research and Practice: Designing Touchpoints That Inspire Action',
      th: 'เชื่อมโยงงานวิจัยสู่การปฏิบัติจริง: ออกแบบจุดเชื่อมต่อที่สร้างการตัดสินใจ',
    },
    {
      id: 'generative-ai-value',
      category: 'DX & AI',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2025.08.23',
      image: '../../assets/images/blog/blog-04.jpg',
      href: 'blog.html',
      ja: '生成AI時代に問われる人間の価値—タイ拠点の制作現場から考えるクリエイティブの本質',
      en: 'Human Value in the Generative AI Era: Reflections from Bangkok',
      th: 'คุณค่าของมนุษย์ในยุค Generative AI จากมุมมองทีมสร้างสรรค์ในกรุงเทพฯ',
    },
    {
      id: 'ai-human-development',
      category: 'DX & AI',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2025.08.02',
      image: '../../assets/images/blog/blog-05.jpg',
      href: 'blog.html',
      ja: 'AI社会実装を支える「人づくり」',
      en: 'Human Capacity Building Behind Real-World AI Implementation',
      th: 'การพัฒนาบุคลากรเบื้องหลังการนำ AI มาใช้งานจริงในสังคม',
    },
    {
      id: 'slum-research-design',
      category: 'Co-Creation',
      tagLabel: { ja: '学会発表', en: 'Conference', th: 'งานวิชาการ' },
      date: '2025.07.07',
      image: '../../assets/images/blog/blog-06.jpg',
      href: 'blog.html',
      ja: 'スラム調査の学びを事業に活かす ― 現場デザインの視点',
      en: 'Applying Field Research Insights to Business — A Field Design Perspective',
      th: 'นำบทเรียนจากการวิจัยภาคสนามมาประยุกต์ใช้ในธุรกิจ',
    },
    {
      id: 'ec-seo-consulting',
      category: 'DX & AI',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2024.09.07',
      image: '../../assets/images/blog/blog-07.jpg',
      href: 'blog.html',
      ja: '売上にダイレクトに直結。ECサイト改善コンサルティング事例を大公開！',
      en: 'Directly Linked to Revenue: E-Commerce Site Optimization Consulting Case Study',
      th: 'กรณีศึกษาการให้คำปรึกษาปรับปรุงเว็บไซต์อีคอมเมิร์ซที่ส่งผลตรงต่อยอดขาย',
    },
    {
      id: 'bangladesh-university-rd',
      category: 'Co-Creation',
      tagLabel: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      date: '2023.06.03',
      image: '../../assets/images/blog/blog-08.jpg',
      href: 'blog.html',
      ja: 'バングラデシュの公立大学と研究開発プロジェクトをスタート',
      en: 'Launched Joint R&D Project with a Public University in Bangladesh',
      th: 'เริ่มต้นโครงการวิจัยและพัฒนาร่วมกับมหาวิทยาลัยของรัฐในบังกลาเทศ',
    },
    {
      id: 'art-meets-care-2021',
      category: 'Exhibition',
      tagLabel: { ja: '学会発表', en: 'Conference', th: 'งานวิชาการ' },
      date: '2021.12.04',
      image: '../../assets/images/blog/blog-09.jpg',
      href: 'blog.html',
      ja: '「アートミーツケア学会 2021年度大会」にて発表いたしました',
      en: 'Presented Research at the Art Meets Care Society 2021 Annual Conference',
      th: 'นำเสนอผลงานวิจัยในงานประชุมวิชาการ Art Meets Care Society 2021',
    },
  ];

  const VOICE_ITEMS = [
    {
      id: 'jetro',
      category: 'market',
      company: 'JETRO BANGKOK',
      image: '../../assets/images/voice-1.jpg',
      href: 'voice-detail.html?id=jetro',
      ja: {
        title: '「企画・集客から11社ピッチ・商談フォローまで一貫して完遂」',
        excerpt: '2026年「タイ製造業DX・AI」全3回シリーズにて、Glowfish Sathornでの現地開催、日本企業11社のピッチ運営、アウトリーチ・マッチングから事後フォローまで現場主導で支援いただきました。',
        credit: 'JETRO Bangkok / Manufacturing DX & AI 2026 プロジェクト',
      },
      en: {
        title: '“End-to-end delivery from planning & 11-company pitch to post-event follow-up”',
        excerpt: 'Across the 3-volume 2026 Thailand Manufacturing DX & AI series at Glowfish Sathorn, ALT led local operations, 11 Japanese pitches, outreach, matching, and follow-up.',
        credit: 'JETRO Bangkok / Manufacturing DX & AI 2026 Project',
      },
      th: {
        title: '“ดูแลครบวงจรตั้งแต่การวางแผน เวที Pitch 11 บริษัท จนถึงติดตามผลการเจรจา”',
        excerpt: 'ในซีรีส์ Thailand Manufacturing DX & AI 2026 ทั้ง 3 ครั้ง ณ Glowfish Sathorn ทีม ALT ดูแลงานหน้างาน การประสานงาน จับคู่ธุรกิจ และติดตามผลอย่างใกล้ชิด',
        credit: 'JETRO Bangkok / โครงการ Manufacturing DX & AI 2026',
      },
    },
    {
      id: 'pavilion',
      category: 'event',
      company: 'JAPAN PAVILION',
      image: '../../assets/images/service-stage.jpg',
      href: 'voice-detail.html?id=pavilion',
      ja: {
        title: '「パビリオン設計・施工からSushi Pitch・商談創出まで一気通貫」',
        excerpt: 'Techsauce Global Summit 2025（13社）やAsia Sustainable Energy Week 2025（9社）にて、展示コンセプト設計・施工管理・出展社サポート・ビジネスマッチングを高品質に統括してくれました。',
        credit: '東京都・福岡市・JETRO連携 / Japan Pavilion 出展プロジェクト',
      },
      en: {
        title: '“Seamless execution from Japan Pavilion build to Sushi Pitch & B2B deals”',
        excerpt: 'For Techsauce Global Summit 2025 (13 startups) and ASEW 2025 (9 exhibitors), ALT unified pavilion concept, build supervision, exhibitor support, and matching.',
        credit: 'Tokyo / Fukuoka / JETRO — Japan Pavilion Projects',
      },
      th: {
        title: '“บริหารครบตั้งแต่การออกแบบก่อสร้าง Pavilion จนถึง Sushi Pitch และจับคู่ธุรกิจ”',
        excerpt: 'ในงาน Techsauce Global Summit 2025 (13 บริษัท) และ ASEW 2025 (9 บริษัท) ทีม ALT คุมคุณภาพตั้งแต่แนวคิดบูธ การก่อสร้าง และการจับคู่ธุรกิจได้ยอดเยี่ยม',
        credit: 'ความร่วมมือโตเกียว・ฟุกุโอกะ・JETRO / Japan Pavilion',
      },
    },
    {
      id: 'tech',
      category: 'web',
      company: 'TECH & B2B',
      image: '../../assets/images/service-seminar.jpg',
      href: 'voice-detail.html?id=tech',
      ja: {
        title: '「タイ市場に根ざしたローカライズと継続的なB2B開拓を実現」',
        excerpt: 'Sansan Global、Zeroboard、Studistをはじめとする日系テクノロジー・サービス企業や金融機関のタイ展開において、市場理解・Webコミュニケーション・現地パートナー接続を統合的に推進しています。',
        credit: '日系テクノロジー・エンタープライズ企業 / タイ現地法人チーム',
      },
      en: {
        title: '“Localized digital communication and sustained B2B expansion in Thailand”',
        excerpt: 'Supporting leading Japanese technology and enterprise teams with deep market insight, localized web platforms, and ongoing local partner introductions.',
        credit: 'Japanese Technology & Enterprise Clients / Thailand',
      },
      th: {
        title: '“ยกระดับโลคัลไลเซชันและการขยายตลาด B2B ในไทยอย่างต่อเนื่อง”',
        excerpt: 'สนับสนุนองค์กรเทคโนโลยีชั้นนำจากญี่ปุ่นในการสื่อสารดิจิทัล ปรับเนื้อหาให้เข้ากับตลาดไทย และเชื่อมโยงพันธมิตรในพื้นที่อย่างเป็นระบบ',
        credit: 'องค์กรเทคโนโลยีและธุรกิจจากญี่ปุ่น / ทีมประจำประเทศไทย',
      },
    },
    {
      id: 'sansan',
      category: 'web',
      company: 'SANSAN GLOBAL PTE. LTD.',
      image: '../../assets/images/service-web.jpg',
      href: 'voice-detail.html?id=sansan',
      ja: {
        title: '「海外ビジネス戦略LPの設計から多言語展開までスピード感高く実装」',
        excerpt: 'タイ市場の意思決定者に刺さる訴求構成の整理から、日・英・タイ語のLPデザインと実装、公開後の改善提案まで一貫して伴走いただきました。',
        credit: 'Sansan Global / 海外ビジネス戦略プロジェクト',
      },
      en: {
        title: '“Fast, strategic execution from overseas LP architecture to multilingual launch”',
        excerpt: 'From framing value propositions for Thai decision-makers to trilingual LP design, build, and post-launch optimization.',
        credit: 'Sansan Global / Overseas Strategy Project',
      },
      th: {
        title: '“วางโครงสร้างและพัฒนาแคมเปญ LP หลายภาษาได้อย่างรวดเร็วและตรงจุด”',
        excerpt: 'ดูแลตั้งแต่การวางเนื้อหาให้โดนใจผู้บริหารในไทย ออกแบบและพัฒนาหน้า LP 3 ภาษา จนถึงการปรับปรุงผลลัพธ์หลังเปิดใช้งาน',
        credit: 'Sansan Global / โครงการกลยุทธ์ตลาดต่างประเทศ',
      },
    },
    {
      id: 'sync',
      category: 'event',
      company: 'FOURDIGIT (THAILAND)',
      image: '../../assets/images/works-stage.jpg',
      href: 'voice-detail.html?id=sync',
      ja: {
        title: '「日タイ共創イベントでの空間設計とバイリンガル進行力に高い信頼」',
        excerpt: 'SYNC Design & Innovation at SITE 2026にて、日タイのビジネス・デザインリーダーが集う場づくりと現地運営・パートナー調整を的確に支えていただきました。',
        credit: 'FOURDIGIT (Thailand) / SYNC 2026 共創プロジェクト',
      },
      en: {
        title: '“Trusted spatial direction and bilingual facilitation for cross-border co-creation”',
        excerpt: 'Supported SYNC Design & Innovation at SITE 2026 with seamless local coordination, executive networking, and bilingual operations.',
        credit: 'FOURDIGIT (Thailand) / SYNC 2026 Co-Creation',
      },
      th: {
        title: '“มั่นใจในการออกแบบพื้นที่และการประสานงานสองภาษาสำหรับงาน Co-Creation”',
        excerpt: 'ร่วมผลักดันงาน SYNC Design & Innovation at SITE 2026 ด้วยการบริหารหน้างานและการเชื่อมโยงผู้นำธุรกิจไทย–ญี่ปุ่นอย่างมืออาชีพ',
        credit: 'FOURDIGIT (Thailand) / โครงการ SYNC 2026',
      },
    },
    {
      id: 'fukuoka',
      category: 'market',
      company: 'MUNICIPAL & ECOSYSTEM',
      image: '../../assets/images/bangkok-skyline.jpg',
      href: 'voice-detail.html?id=fukuoka',
      ja: {
        title: '「現地エコシステムへの確かなネットワークと視察ツアー運営力」',
        excerpt: 'スタートアップ視察団向けのバンコク企業・大学・公的機関訪問およびピッチ交流会を、TAT正式ライセンスのもと安全かつ実りあるプログラムとして完遂いただきました。',
        credit: '自治体・スタートアップ支援機関 / Bangkok Innovation Tour',
      },
      en: {
        title: '“Trusted local ecosystem access and seamless corporate tour execution”',
        excerpt: 'Operated a high-impact Bangkok startup delegation tour visiting Thai corporates, universities, and agencies under ALT’s official TAT license.',
        credit: 'Municipal & Startup Partners / Bangkok Innovation Tour',
      },
      th: {
        title: '“เครือข่ายระบบนิเวศนวัตกรรมที่แข็งแกร่งและการจัดคณะดูงานที่ราบรื่น”',
        excerpt: 'วางแผนและนำคณะสตาร์ทอัพเยี่ยมชมองค์กร มหาวิทยาลัย และหน่วยงานรัฐในกรุงเทพฯ ภายใต้ใบอนุญาต ททท. อย่างปลอดภัยและได้ผลลัพธ์จริง',
        credit: 'หน่วยงานภาครัฐและพันธมิตรสตาร์ทอัพ / Bangkok Innovation Tour',
      },
    },
  ];

  const TAB_FILTERS = {
    news: [
      { id: 'all', ja: 'すべて', en: 'ALL', th: 'ทั้งหมด' },
      { id: 'EVENT', ja: 'イベント', en: 'EVENT', th: 'อีเวนต์' },
      { id: 'CO-CREATION', ja: '共創', en: 'CO-CREATION', th: 'การร่วมสร้างสรรค์' },
      { id: 'WORKS', ja: '実績', en: 'WORKS', th: 'ผลงาน' },
      { id: 'MEDIA', ja: 'メディア', en: 'MEDIA', th: 'สื่อ' },
    ],
    blog: [
      { id: 'all', ja: 'すべて', en: 'All', th: 'ทั้งหมด' },
      { id: 'DX & AI', ja: 'DX・AI', en: 'DX & AI', th: 'DX และ AI' },
      { id: 'Co-Creation', ja: '共創', en: 'Co-Creation', th: 'การร่วมสร้างสรรค์' },
      { id: 'Exhibition', ja: '展示会', en: 'Exhibition', th: 'นิทรรศการ' },
    ],
    voice: [
      { id: 'all', ja: 'すべて', en: 'All', th: 'ทั้งหมด' },
      { id: 'market', ja: 'タイ進出支援', en: 'Market Entry', th: 'ขยายตลาดไทย' },
      { id: 'event', ja: '展示会・イベント', en: 'Events & Expo', th: 'งานแสดงสินค้าและอีเวนต์' },
      { id: 'web', ja: 'Web・デジタル', en: 'Web & Digital', th: 'เว็บและดิจิทัล' },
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
      page_sub: 'お知らせ・ブログ・お客様の声',
      blog_sub: 'コラム・ブログ',
      type_label: 'Contentsの3構成：',
      tab_news: 'お知らせ News',
      tab_blog: 'コラム・ブログ Blog',
      tab_voice: 'お客様の声 Voice',
      read_more: '詳しく見る',
      read_article: '記事を読む',
      empty: '該当する記事が見つかりませんでした。フィルターを切り替えてご覧ください。',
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
      page_sub: 'News · Blog · Client Voice',
      blog_sub: 'Columns & Blog',
      type_label: '3 Content Pillars:',
      tab_news: 'News',
      tab_blog: 'Blog & Insights',
      tab_voice: 'Client Voice',
      read_more: 'Read more',
      read_article: 'Read Article',
      empty: 'No matching articles found. Try switching the filter above.',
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
      nav_voice: 'เสียงจากลูกค้า',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      page_sub: 'ข่าวสาร · บทความ · เสียงจากลูกค้า',
      blog_sub: 'บทความและบล็อก',
      type_label: 'หมวดหมู่เนื้อหา:',
      tab_news: 'ข่าวสาร News',
      tab_blog: 'บทความ Blog',
      tab_voice: 'เสียงจากลูกค้า Voice',
      read_more: 'ดูรายละเอียด',
      read_article: 'อ่านบทความ',
      empty: 'ไม่พบบทความในหมวดหมู่นี้ กรุณาลองเลือกตัวกรองอื่น',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
    },
  };

  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get('tab');

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  let activeType = ['news', 'blog', 'voice'].includes(initialTab) ? initialTab : 'news';
  let activeCat = 'all';
  let currentPage = 1;

  const filterRowEl = document.getElementById('ncFilterRow');
  const heroFiltersEl = document.getElementById('ncHeroFilters');
  const featuredSectionEl = document.getElementById('ncFeaturedSection');
  const featuredImg = document.getElementById('ncFeaturedImg');
  const featuredTitle = document.getElementById('ncFeaturedTitle');
  const featuredDate = document.getElementById('ncFeaturedDate');
  const featuredCat = document.getElementById('ncFeaturedCat');
  const featuredBtn = document.getElementById('ncFeaturedBtn');
  const gridEl = document.getElementById('ncGrid');
  const paginationEl = document.getElementById('ncPagination');

  const splitDate = (dateStr) => {
    const parts = String(dateStr || '').split('.');
    if (parts.length === 3) {
      return { day: parts[2], ym: `${parts[0]}.${parts[1]}` };
    }
    return { day: '--', ym: dateStr || '' };
  };

  const renderFilters = () => {
    const targetEl = (activeType === 'news' || activeType === 'blog') ? heroFiltersEl : filterRowEl;
    if (!targetEl) return;
    const filters = TAB_FILTERS[activeType] || TAB_FILTERS.news;
    targetEl.innerHTML = '';
    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nc-filter-pill${f.id === activeCat ? ' is-active' : ''}`;
      btn.dataset.cat = f.id;
      btn.textContent = f[currentLang] || f.ja;
      btn.addEventListener('click', () => {
        activeCat = f.id;
        currentPage = 1;
        renderUI();
      });
      targetEl.appendChild(btn);
    });
  };

  const renderUI = () => {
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

    document.querySelectorAll('.nc-type-tab').forEach((tab) => {
      const isAct = tab.dataset.type === activeType;
      tab.classList.toggle('is-active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });

    // Keep Navbar active state synced with active tab (News / Blog / Voice)
    const navNews = document.querySelector('.hv2-main-nav a[data-i18n="nav_news"]');
    const navBlog = document.querySelector('.hv2-main-nav a[data-i18n="nav_blog"]');
    const navVoice = document.querySelector('.hv2-main-nav a[data-i18n="nav_voice"]');
    if (navNews) navNews.classList.toggle('is-current', activeType === 'news');
    if (navBlog) navBlog.classList.toggle('is-current', activeType === 'blog');
    if (navVoice) navVoice.classList.toggle('is-current', activeType === 'voice');

    // Sync News / Blog / Voice modes (all use light top hero)
    const isNewsMode = activeType === 'news';
    const isBlogMode = activeType === 'blog';
    document.body.classList.toggle('is-news-mode', isNewsMode);
    document.body.classList.toggle('is-blog-mode', isBlogMode);
    const siteHeader = document.getElementById('siteHeader');
    if (siteHeader) {
      siteHeader.classList.add('is-light-top');
    }

    // Sync hero heading, subtitle & breadcrumb per active tab
    const heroTitleEl = document.getElementById('ncHeroTitle');
    const heroSubEl = document.querySelector('.nc-subtitle');
    const bcCurrentEl = document.getElementById('ncBreadcrumbCurrent');
    const countEl = document.getElementById('ncCount');
    if (heroTitleEl) {
      if (isBlogMode) {
        heroTitleEl.textContent = 'BLOG';
      } else if (activeType === 'voice') {
        heroTitleEl.innerHTML = 'CLIENT <span class="is-yellow">VOICE</span>';
      } else {
        heroTitleEl.innerHTML = 'NEWS &amp; CONTENTS';
      }
    }
    if (heroSubEl) {
      heroSubEl.textContent = isBlogMode ? (ui.blog_sub || 'コラム・ブログ') : ui.page_sub;
    }
    if (bcCurrentEl) {
      bcCurrentEl.textContent = isBlogMode ? 'BLOG' : activeType === 'voice' ? 'VOICE' : 'CONTENTS';
    }

    renderFilters();

    // Choose dataset per active tab
    const sourceList =
      activeType === 'blog' ? BLOG_ITEMS : activeType === 'voice' ? VOICE_ITEMS : NEWS_ITEMS;
    const filtered = sourceList.filter(
      (item) => activeCat === 'all' || item.category === activeCat
    );

    if (countEl) {
      const unit = activeType === 'blog' ? 'ARTICLES' : activeType === 'voice' ? 'STORIES' : 'NEWS';
      countEl.textContent = `${String(filtered.length).padStart(2, '0')} ${unit}`;
    }

    const perPage = 9;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = 1;
    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    const NEWS_FALLBACK_IMGS = [
      '../../assets/images/about-expo.jpg',
      '../../assets/images/works-stage.jpg',
      '../../assets/images/about-japan-pavilion.jpg',
      '../../assets/images/about-expo.jpg',
      '../../assets/images/tokyo-skyline.jpg',
      '../../assets/images/blog-1.jpg',
    ];

    // News uses 2-column editorial date-list; Blog & Voice use 3-column Works-style card grid
    gridEl.className = isNewsMode ? 'nc-news-editorial-grid' : 'nc-cards-grid-3';
    gridEl.innerHTML = '';

    if (!pageItems.length) {
      gridEl.innerHTML = `<div class="nc-empty">${ui.empty}</div>`;
    } else if (isNewsMode) {
      pageItems.forEach((item, idx) => {
        const title = item[currentLang] || item.ja;
        const { day, ym } = splitDate(item.date);
        const row = document.createElement('a');
        row.href = 'news-detail.html';
        row.className = 'nc-news-row';
        row.style.animationDelay = `${idx * 65}ms`;
        row.innerHTML = `
          <div class="nc-news-date">
            <span class="nc-news-day">${day}</span>
            <span class="nc-news-ym">${ym}</span>
          </div>
          <div class="nc-news-cat-col">
            <span class="nc-news-cat">${item.category}</span>
          </div>
          <h3 class="nc-news-title">${title}</h3>
          <span class="nc-news-more">${ui.read_more} <span class="nc-news-more-arrow" aria-hidden="true">→</span></span>
        `;
        gridEl.appendChild(row);
      });
    } else if (activeType === 'voice') {
      pageItems.forEach((item, idx) => {
        const v = item[currentLang] || item.ja;
        const card = document.createElement('a');
        card.href = item.href;
        card.className = 'nc-wk-card';
        card.style.animationDelay = `${idx * 80}ms`;
        card.innerHTML = `
          <div class="nc-wk-thumb">
            <img src="${item.image}" alt="${v.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="nc-wk-body">
            <div class="nc-wk-meta">
              <span class="nc-wk-tag">${item.category}</span>
              <span class="nc-wk-sub">${item.company}</span>
            </div>
            <h3 class="nc-wk-title">${v.title}</h3>
            <div class="nc-wk-foot">
              <span class="nc-wk-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        `;
        gridEl.appendChild(card);
      });
    } else {
      const BLOG_TAG_MAP = {
        'DX & AI': { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
        'Co-Creation': { ja: '学会発表', en: 'Co-Creation', th: 'ความร่วมมือ' },
        Exhibition: { ja: 'コラム', en: 'Exhibition', th: 'นิทรรศการ' },
      };
      pageItems.forEach((item, idx) => {
        const title = item[currentLang] || item.ja;
        const imgSrc = item.image || NEWS_FALLBACK_IMGS[idx % NEWS_FALLBACK_IMGS.length];
        const tagObj = BLOG_TAG_MAP[item.category];
        const tagLabel = item.tagLabel
          ? (item.tagLabel[currentLang] || item.tagLabel.ja)
          : (tagObj ? (tagObj[currentLang] || tagObj.ja) : item.category);
        const card = document.createElement('a');
        card.href = item.href;
        card.className = 'nc-blog-card';
        card.style.animationDelay = `${idx * 70}ms`;
        card.innerHTML = `
          <div class="nc-blog-thumb">
            <img src="${imgSrc}" alt="${title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="nc-blog-body">
            <time class="nc-blog-date" datetime="${item.date.replace(/\./g, '-')}">${item.date}</time>
            <h3 class="nc-blog-title">${title}</h3>
            <span class="nc-blog-tag">${tagLabel}</span>
          </div>
        `;
        gridEl.appendChild(card);
      });
    }

    // Circular Pagination (Matches Works)
    paginationEl.innerHTML = '';
    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nc-page-btn${p === currentPage ? ' is-active' : ''}`;
      btn.textContent = String(p);
      btn.setAttribute('aria-label', `Page ${p}`);
      if (p === currentPage) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', () => {
        if (currentPage === p) return;
        currentPage = p;
        renderUI();
        const scrollTarget = isNewsMode
          ? document.querySelector('.nc-grid-section')
          : document.querySelector('.nc-filter-bar');
        scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      paginationEl.appendChild(btn);
    }

    if (totalPages > 1) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'nc-page-btn is-next';
      nextBtn.textContent = '→';
      nextBtn.setAttribute('aria-label', 'Next page');
      nextBtn.addEventListener('click', () => {
        currentPage = currentPage >= totalPages ? 1 : currentPage + 1;
        renderUI();
        const scrollTarget = isNewsMode
          ? document.querySelector('.nc-grid-section')
          : document.querySelector('.nc-filter-bar');
        scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      paginationEl.appendChild(nextBtn);
    }
  };

  // Type tab clicks (syncs URL ?tab=news|blog|voice)
  const switchTab = (nextType) => {
    activeType = ['news', 'blog', 'voice'].includes(nextType) ? nextType : 'news';
    activeCat = 'all';
    currentPage = 1;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('tab', activeType);
      history.replaceState(null, '', u.toString());
    } catch (_) {}
    renderUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.nc-type-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.type || 'news'));
  });

  // Intercept Navbar News / Blog clicks while already on news.html for instant switching
  document.querySelectorAll('a[data-i18n="nav_news"], a[data-i18n="nav_blog"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute('data-i18n') === 'nav_blog' ? 'blog' : 'news';
      switchTab(targetTab);
    });
  });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderUI();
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

  renderUI();
})();
