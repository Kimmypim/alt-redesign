(() => {
  'use strict';

  // Always reset scroll to Landing Page (top) on page reload (Matches V1)
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  const scrollToTop = () => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };
  scrollToTop();
  window.addEventListener('pageshow', scrollToTop);
  window.addEventListener('beforeunload', scrollToTop);

  /* ---------- Trilingual Copy (JA / EN / TH) ---------- */
  const I18N = {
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
      hero_kicker: '市場を知り　人をつなぎ　事業をつくる',
      hero_tagline: '<span class="tl-d">日本とタイで<span class="is-big">ビジネスをデザインする</span></span><span class="tl-m"><span class="tl-line">日本とタイで</span><span class="tl-line">ビジネスをデザインする</span></span>',
      about_title: '日本とタイで、<br />事業開発とデザインを<br />手がけています。',
      about_p1: 'バンコクと東京を拠点に、日本とタイで事業を始める企業や、新しい顧客を探す企業を支援しています。市場を調べ、現地の取引先を探し、商談の準備からその後の交渉まで担当します。',
      about_p2: '日本国内の採用サイトや企業カタログ、タイ向けの多言語サイトもつくります。ブランディングや広告運用、システム開発も、それぞれ単独でご依頼いただけます。',
      about_btn_1: 'オルトについて',
      about_btn_2: '会社概要・拠点を見る',
      proof_1: '日タイ両法人の累計案件数',
      proof_2: '代表・信藤のタイでの実務・研究歴（年）',
      proof_3: 'バンコク本社・東京法人',
      service_lead: '6つの専門領域を統合したアプローチ。<br />タイと日本における市場理解から現地実行まで一貫してご支援します。',
      srv_2_t: '日タイ事業開発',
      srv_2_d: '現地パートナー探索、アウトリーチ、B2B商談アレンジから継続的な市場開拓まで伴走します。',
      srv_3_t: 'デザイン・マーケティング',
      srv_3_d: 'ブランド戦略、ウェブサイト制作、ローカライズ、リード獲得施策、コミュニケーション設計を提供します。',
      srv_4_t: 'テクノロジー・AI活用',
      srv_4_d: 'デジタルトランスフォーメーション（DX）、AI活用ワークフロー、業務自動化、システム構築を推進します。',
      srv_5_t: '展示会・イベント企画運営',
      srv_5_d: 'パビリオン、カンファレンス、ビジネスミッション、イベント制作およびビジネスマッチングを統括します。',
      srv_6_t: 'リサーチ・産官学連携',
      srv_6_d: '産業リサーチ、大学・研究機関との学術連携、イノベーションエコシステム構築を支援します。',
      srv_7_t: 'ヘルスケア・ウェルネス',
      srv_link_1: 'サービス詳細を見る',
      srv_link_2: '支援実績・事例を見る',
      proc_title: '市場を動かす、4つの越境プロセス。',
      proc_lead: 'リサーチによる洞察から戦略設計、意思決定者との接続、現場での定着運用までを一つの流れとして設計します。',
      proc_btn: '詳細なワークフローを見る',
      phase_01: 'フェーズ 01',
      phase_02: 'フェーズ 02',
      phase_03: 'フェーズ 03',
      phase_04: 'フェーズ 04',
      p1_t: '調査・市場理解',
      p1_d: '現地の市場構造・商習慣・顧客と競合のリアルなインサイトを調査します。',
      p1_o: '市場調査・顧客/競合インサイト',
      p2_t: '戦略・価値設計',
      p2_d: '調査データに基づき、市場参入戦略と現地の意思決定者に響く価値提案を設計します。',
      p2_o: '参入戦略・提案ストーリー設計',
      p3_t: 'パートナー接続',
      p3_d: '提携候補企業の探索から、経営層・実務キーパーソンとの商談接点を構築します。',
      p3_o: 'パートナー開拓・B2B/経営層接続',
      p4_t: '現地実装・定着',
      p4_d: 'イベント・Web・DX実装から商談後のフォローアップまで現地チームで完遂します。',
      p4_o: '市場施策実行・継続フォロー体制',
      works_sub: '実績',
      works_all: '実績一覧',
      why_title: '日タイをつなぎ、<br />現場の実行力で事業の未来を創り出します',
      why_desc: 'ALT DESIGN OFFICEは、バンコク主導・東京連携の2拠点体制と、グループ累計450+件のプロジェクト実績・代表の20年以上のタイ経験で、戦略から現地実行まで一貫伴走します。',
      why_btn_1: '私たちの強み',
      why_btn_2: '拠点・会社概要',
      why_p1: 'グループ累計450+件のプロジェクト実績',
      why_p2: '代表の20年以上のタイ経験',
      why_p3: 'バンコク主導×東京連携のクロスボーダー体制',
      pa_sub: '経営リーダーシップ、国境を越えたネットワーク、そして専門的な知見',
      pa_r1: '戦略パートナー ｜ Glowfish',
      pa_r2: '戦略パートナー ｜ Siam Kokopelli',
      pa_r3: '戦略アドバイザー ｜ TCELS 元CEO',
      pa_v1: '経営層とのリレーション',
      pa_v2: '越境ビジネス',
      pa_v3: 'サイエンス＆イノベーション',
      works_sub_alt: '— 厳選プロジェクト',
      works_all_alt: 'すべての実績を見る',
      wa_1_t: 'Sansan Global 2026年 海外事業戦略<br />ランディングページ',
      wa_1_d: 'Sansan Globalの2026年海外事業戦略イベント向けランディングページを制作。',
      wa_2_t: 'Hamanetsu 採用サイト',
      wa_2_d: '企業情報だけでなく、働く人や職場のカルチャーまで伝える採用サイトを構築。',
      wa_3_t: 'JETROバンコク イベントバックドロップ・空間設計',
      wa_3_d: '会場環境と調和するシンプルで機能的なバックドロップおよびイベント空間を実現。',
      voice_sub: '— お客様の声',
      voice_all: 'お客様の声をもっと読む',
      vf_all: 'すべて',
      vf_entry: 'タイ進出支援',
      vf_event: '展示会・イベント',
      vf_web: 'Web・デジタル',
      v1_t: "「タイ拠点でローカル事情に詳しく、多言語対応の制作実績が豊富な制作会社さんです。 頻繁に有益な改善提案をしていただけました。」",
      v1_d: "タイとシンガポールの海外営業拠点を持つ中、現地事情に詳しく多言語制作の実績が豊富なチームにウェブサイトを手がけていただきました。",
      v1_c: "Sansan Global Pte. Ltd",
      v2_t: "「長年のお付き合いの中で、コストを抑えつつ、ECからSEO・広告まで幅広くサポートいただき、とても助かっています。」",
      v2_d: "EC・ウェブサイトに加え、SEO施策や広告出稿まで、経験豊富なプロにワンストップで対応いただいています。",
      v2_c: "株式会社 ハマネツ",
      v3_t: "「コスト感やクライアント企業さまからの要望に、うまく対応できる制作会社。柔軟で丁寧に対応してもらえる点に満足しています。」",
      v3_d: "ESGサイト制作や大手企業向けレポート作成などの案件で、並走しながら柔軟かつ丁寧にご対応いただきました。",
      v3_c: "株式会社ベクトル",
      off_title: '日本とタイをつなぐ、越境ビジネスパートナー。',
      off_lead: 'バンコクと東京を拠点に、新規市場参入、パートナーシップ構築、成長プロジェクトの現地実行まで、企業と公的機関の挑戦を一貫して支援しています。',
      bkk_name: 'バンコク本社（ALT DESIGN OFFICE Co., Ltd.）',
      tyo_name: '日本関連法人（Alt Design Office, Inc.）',
      blog_sub: '— コラム・ブログ',
      blog_all: '記事をもっと読む',
      b1_t: 'タイの影絵芝居と、名刺を渡すタイミング',
      b2_t: '展示ブースを描く前に、立ち止まる場所を考える',
      b3_t: '内覧予約のボタンと子ども向けワークショップの時間割',
      news_sub: '— お知らせ',
      news_all: 'お知らせ一覧へ',
      n1_t: 'タイ企業2社と研究機関がStudioを導入',
      n2_t: '日タイで催しをつくる。信藤がJTBFに寄稿',
      n3_t: '6月26日、バンコクでSYNCを開催',
      n4_t: '数学のつまずきをAIとの対話で探る共同研究',
      n5_t: '信藤がIBERDの客員研究員に就任',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス・事例資料（PDF）',
      pf_recruit: '募集職種を見る',
      chat_hint: 'チャットボットに質問できます',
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
      hero_kicker: '<span class="kk">Know the market</span> <span class="kk">Connect people</span> <span class="kk">Build businesses</span>',
      hero_tagline: 'Designing businesses <span class="tl-line">in Japan and Thailand</span>',
      about_title: 'Business development<br />and design across<br />Japan and Thailand',
      about_p1: 'Our teams in Bangkok and Tokyo help businesses enter a new market or reach new customers in Japan and Thailand. We research the market, find potential partners, arrange meetings and follow up on negotiations.',
      about_p2: 'We also create recruitment sites and corporate catalogues in Japan and multilingual websites for Thailand. Branding, advertising and software development are available separately.',
      about_btn_1: 'About ALT',
      about_btn_2: 'Company & Offices',
      proof_1: 'Projects across both offices',
      proof_2: 'Years our founder has worked and studied in Thailand',
      proof_3: 'Bangkok head office and Tokyo affiliate',
      service_lead: 'Six integrated disciplines.<br />End-to-end support from market insight to local execution in Thailand and Japan.',
      srv_2_t: 'Japan–Thailand Business Development',
      srv_2_d: 'Partner discovery, outreach, B2B meetings and continued market development.',
      srv_3_t: 'Design & Marketing',
      srv_3_d: 'Brand strategy, websites, localization, lead generation and communications.',
      srv_4_t: 'Technology & AI',
      srv_4_d: 'Digital transformation, AI-enabled workflows, automation and systems.',
      srv_5_t: 'Events & Exhibitions',
      srv_5_d: 'Pavilions, conferences, business missions, event production and matching.',
      srv_6_t: 'Research & Innovation',
      srv_6_d: 'Industry research, academic collaboration and innovation ecosystems.',
      srv_7_t: 'Healthcare & Wellness',
      srv_link_1: 'Explore Service Details',
      srv_link_2: 'View Case Studies',
      proc_title: 'Four cross-border phases that move markets.',
      proc_lead: 'From research insights and strategic design to decision-maker connections and local implementation in one seamless flow.',
      proc_btn: 'View Detailed Workflow',
      phase_01: 'PHASE 01',
      phase_02: 'PHASE 02',
      phase_03: 'PHASE 03',
      phase_04: 'PHASE 04',
      p1_t: 'Research & Market Insight',
      p1_d: 'Uncover local market structure, business customs, and real customer/competitor insights.',
      p1_o: 'Market Research & Insights',
      p2_t: 'Strategy & Value Design',
      p2_d: 'Design data-backed market entry strategies and compelling value propositions for local buyers.',
      p2_o: 'Entry Strategy & Pitch Narrative',
      p3_t: 'Partner Connection',
      p3_d: 'Identify partner candidates and arrange executive & operational B2B meetings.',
      p3_o: 'Partner Discovery & B2B Access',
      p4_t: 'Local Execution & Growth',
      p4_d: 'Deliver exhibitions, web/DX builds, and post-meeting follow-ups with our on-site team.',
      p4_o: 'Execution & Continuous Follow-Up',
      works_sub: 'Works',
      works_all: 'All Works',
      why_title: 'Connecting Japan &<br class="m-hide" /> Thailand<br class="m-only" /> to build<br class="m-hide" /> your business future<br /> on the ground.',
      why_desc: 'With our Bangkok-led, Tokyo-connected dual structure, 450+ Group project experience and 20+ Years of founder’s Thailand experience, we accompany you seamlessly from strategy to local execution.',
      why_btn_1: 'Our Strengths',
      why_btn_2: 'Offices & Profile',
      why_p1: '450+ Group project experience',
      why_p2: '20+ Years of founder’s Thailand experience',
      why_p3: 'Bangkok-led × Tokyo-connected cross-border execution team',
      pa_sub: 'Business leadership, cross-border networks and specialist expertise',
      pa_r1: 'Strategic Partner | Glowfish',
      pa_r2: 'Strategic Partner | Siam Kokopelli',
      pa_r3: 'Strategic Advisor | Former CEO, TCELS',
      pa_v1: 'Executive Relations',
      pa_v2: 'Cross-Border Business',
      pa_v3: 'Science & Innovation',
      works_sub_alt: '— Selected projects',
      works_all_alt: 'View all projects',
      wa_1_t: 'Sansan Global — 2026 overseas strategy landing page',
      wa_1_d: 'A landing page for Sansan Global’s 2026 overseas business strategy event.',
      wa_2_t: 'Hamanetsu recruitment site',
      wa_2_d: 'A recruitment site that conveys not only the company profile, but also the people and the workplace culture',
      wa_3_t: 'JETRO Bangkok event backdrop & space',
      wa_3_d: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
      voice_sub: '— Client Voices',
      voice_all: 'Read more client stories',
      vf_all: 'All',
      vf_entry: 'Market Entry',
      vf_event: 'Events & Expo',
      vf_web: 'Web & Digital',
      v1_t: "“Strong local expertise in Thailand and rich multilingual experience, with valuable suggestions throughout.”",
      v1_d: "With sales offices in Thailand and Singapore, we relied on a team that knows the local markets well and has deep multilingual web production experience.",
      v1_c: "Sansan Global Pte. Ltd",
      v2_t: "“Over the years, they have provided comprehensive support across e-commerce, SEO, and advertising. Their ability to deliver effective solutions while maintaining cost efficiency has been invaluable to our business.”",
      v2_d: "Beyond e-commerce and websites, experienced professionals handle SEO and advertising as a one-stop service.",
      v2_c: "Hamanetsu Co., Ltd.",
      v3_t: "“A creative agency that skillfully balances budget considerations and client-specific needs. We are highly satisfied with their flexible and meticulous support.”",
      v3_d: "On ESG websites and reports for major corporations, they worked closely alongside us with flexible, attentive support.",
      v3_c: "Vector Inc.",
      off_title: 'Cross-border business partner connecting Japan and Thailand.',
      off_lead: 'Based in Bangkok and Tokyo, we support market entry, partnership building, and local project delivery for enterprises and public agencies.',
      bkk_name: 'Bangkok Headquarters (ALT DESIGN OFFICE Co., Ltd.)',
      tyo_name: 'Japan Affiliate (Alt Design Office, Inc.)',
      blog_sub: '— Insights & Blog',
      blog_all: 'Read more articles',
      b1_t: 'Thai shadow theatre and when to give out a card',
      b2_t: 'Where will visitors stop at your booth?',
      b3_t: 'A booking button and a workshop timetable',
      news_sub: '— Latest Updates',
      news_all: 'All news',
      n1_t: 'Three Thai organisations adopt Studio',
      n2_t: 'Creating an event together in Japan and Thailand',
      n3_t: 'SYNC comes to Bangkok on 26 June',
      n4_t: 'Can AI help a student stuck on maths?',
      n5_t: 'Nobuto joins IBERD as a visiting researcher',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Services and case studies (PDF)',
      pf_recruit: 'See open positions',
      chat_hint: 'Ask our chatbot',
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
      hero_kicker: '<span class="kk">เข้าใจตลาด</span> <span class="kk">เชื่อมโยงผู้คน</span> <span class="kk">สร้างธุรกิจ</span>',
      hero_tagline: 'ออกแบบธุรกิจ<span class="tl-line">ในไทยและญี่ปุ่น</span>',
      about_title: 'พัฒนาธุรกิจ<br />และออกแบบ<br />ในไทยและญี่ปุ่น',
      about_p1: 'ทีมของเราในกรุงเทพฯ และโตเกียวช่วยบริษัทที่กำลังเริ่มธุรกิจหรือมองหาลูกค้าใหม่ในไทยและญี่ปุ่น เราศึกษาตลาด หาคู่ค้า เตรียมการเจรจา และติดตามข้อเสนอหลังการประชุม',
      about_p2: 'เราทำเว็บรับสมัครงานและแค็ตตาล็อกองค์กรในญี่ปุ่น รวมถึงเว็บไซต์หลายภาษาสำหรับตลาดไทย คุณยังเลือกจ้างเฉพาะงานสร้างแบรนด์ ดูแลโฆษณา หรือพัฒนาระบบได้',
      about_btn_1: 'รู้จัก ALT',
      about_btn_2: 'ข้อมูลบริษัทและสาขา',
      proof_1: 'โครงการรวมของทั้งสองบริษัท',
      proof_2: 'ปีที่ผู้ก่อตั้งทำงานและวิจัยในไทย',
      proof_3: 'สำนักงานใหญ่กรุงเทพฯ และบริษัทในโตเกียว',
      service_lead: 'บูรณาการ 6 สาขาความเชี่ยวชาญ<br />สนับสนุนครบวงจรตั้งแต่เข้าใจตลาดจนถึงลงมือทำจริงในไทยและญี่ปุ่น',
      srv_2_t: 'พัฒนาธุรกิจไทย–ญี่ปุ่น',
      srv_2_d: 'ค้นหาพันธมิตรในพื้นที่ นัดหมายเจรจาธุรกิจ B2B และสนับสนุนการขยายตลาดอย่างต่อเนื่อง',
      srv_3_t: 'การออกแบบและการตลาด',
      srv_3_d: 'วางกลยุทธ์แบรนด์ พัฒนาเว็บไซต์ ปรับเนื้อหาให้เหมาะกับท้องถิ่น และออกแบบการสื่อสาร',
      srv_4_t: 'เทคโนโลยีและ AI',
      srv_4_d: 'ขับเคลื่อน DX ออกแบบเวิร์กโฟลว์ด้วย AI ระบบอัตโนมัติ และการพัฒนาระบบองค์กร',
      srv_5_t: 'การจัดอีเวนต์และนิทรรศการ',
      srv_5_d: 'บริหารพาวิลเลียน งานประชุม บิสซิเนสทัวร์ และการจับคู่เจรจาธุรกิจ B2B ครบวงจร',
      srv_6_t: 'การวิจัยและนวัตกรรม',
      srv_6_d: 'งานวิจัยอุตสาหกรรม ความร่วมมือกับมหาวิทยาลัย และสร้างระบบนิเวศนวัตกรรม',
      srv_7_t: 'สุขภาพและเวลเนส',
      srv_link_1: 'ดูรายละเอียดบริการ',
      srv_link_2: 'ดูผลงานและกรณีศึกษา',
      proc_title: '4 ขั้นตอนข้ามพรมแดนที่ขับเคลื่อนตลาดได้จริง',
      proc_lead: 'ออกแบบเส้นทางต่อเนื่องตั้งแต่การวิจัยเชิงลึก วางกลยุทธ์ เชื่อมต่อผู้มีอำนาจตัดสินใจ จนถึงการลงมือทำและติดตามผลในพื้นที่',
      proc_btn: 'ดูขั้นตอนการทำงานอย่างละเอียด',
      phase_01: 'เฟส 01',
      phase_02: 'เฟส 02',
      phase_03: 'เฟส 03',
      phase_04: 'เฟส 04',
      p1_t: 'วิจัยและเข้าใจตลาด',
      p1_d: 'วิเคราะห์โครงสร้างตลาด วัฒนธรรมธุรกิจ และอินไซต์ลูกค้า–คู่แข่งในพื้นที่จริง',
      p1_o: 'วิจัยตลาดและอินไซต์ลูกค้า/คู่แข่ง',
      p2_t: 'ออกแบบกลยุทธ์และคุณค่า',
      p2_d: 'วางกลยุทธ์เจาะตลาดและออกแบบข้อเสนอที่ตอบโจทย์ผู้มีอำนาจตัดสินใจในท้องถิ่น',
      p2_o: 'กลยุทธ์การเข้าตลาดและโครงเรื่องนำเสนอ',
      p3_t: 'เชื่อมต่อพันธมิตร',
      p3_d: 'คัดกรองพันธมิตรเป้าหมายและจัดเวทีเจรจากับผู้บริหารและผู้ดูแลโครงการจริง',
      p3_o: 'พัฒนาพันธมิตรและเข้าถึงผู้บริหาร B2B',
      p4_t: 'ลงมือทำและต่อยอดในพื้นที่',
      p4_d: 'ดำเนินงานอีเวนต์ เว็บไซต์ DX และการติดตามผลหลังเจรจาโดยทีมงานในพื้นที่',
      p4_o: 'ปฏิบัติการตลาดและระบบติดตามต่อเนื่อง',
      works_sub: 'ผลงาน',
      works_all: 'ดูผลงานทั้งหมด',
      why_title: 'เชื่อมไทยและญี่ปุ่น<br />สร้างอนาคตธุรกิจด้วยพลังลงมือทำจริงในพื้นที่',
      why_desc: 'ALT DESIGN OFFICE ผสานโครงสร้าง 2 สาขา กรุงเทพฯ–โตเกียว ผลงานกว่า 450+ โครงการ และประสบการณ์ในไทยของผู้ก่อตั้งกว่า 20 ปี เพื่อร่วมเดินเคียงข้างตั้งแต่กลยุทธ์จนถึงผลลัพธ์จริง',
      why_btn_1: 'จุดแข็งของเรา',
      why_btn_2: 'ข้อมูลบริษัทและสาขา',
      why_p1: 'ประสบการณ์โครงการในเครือกว่า 450+ โครงการ',
      why_p2: 'ประสบการณ์ในไทยของผู้ก่อตั้งกว่า 20 ปี',
      why_p3: 'ทีมข้ามพรมแดนนำโดยกรุงเทพฯ เชื่อมต่อตรงกับโตเกียว',
      pa_sub: 'ผู้นำธุรกิจ เครือข่ายข้ามพรมแดน และทีมผู้เชี่ยวชาญเฉพาะทาง',
      pa_r1: 'Strategic Partner | Glowfish',
      pa_r2: 'Strategic Partner | Siam Kokopelli',
      pa_r3: 'Strategic Advisor | Former CEO, TCELS',
      pa_v1: 'เครือข่ายผู้บริหาร',
      pa_v2: 'ธุรกิจข้ามพรมแดน',
      pa_v3: 'วิทยาศาสตร์และนวัตกรรม',
      works_sub_alt: '— ผลงานคัดสรร',
      works_all_alt: 'ดูผลงานทั้งหมด',
      wa_1_t: 'Sansan Global — แลนดิ้งเพจงานกลยุทธ์ธุรกิจต่างประเทศ 2026',
      wa_1_d: 'ออกแบบและพัฒนาแลนดิ้งเพจสำหรับงานกลยุทธ์ธุรกิจต่างประเทศปี 2026 ของ Sansan Global',
      wa_2_t: 'เว็บไซต์รับสมัครงาน Hamanetsu',
      wa_2_d: 'เว็บไซต์รับสมัครงานที่ถ่ายทอดทั้งข้อมูลองค์กร ผู้คน และวัฒนธรรมการทำงานอย่างชัดเจน',
      wa_3_t: 'ออกแบบฉากหลังและพื้นที่งานอีเวนต์ JETRO กรุงเทพฯ',
      wa_3_d: 'สร้างสรรค์พื้นที่งานอีเวนต์และฉากหลังที่เรียบง่าย ใช้งานได้จริง และกลมกลืนกับบรรยากาศ',
      voice_sub: '— ความคิดเห็นจากลูกค้า',
      voice_all: 'อ่านเรื่องราวจากลูกค้าเพิ่มเติม',
      vf_all: 'ทั้งหมด',
      vf_entry: 'ขยายตลาดไทย',
      vf_event: 'งานแสดงสินค้า',
      vf_web: 'เว็บ & ดิจิทัล',
      v1_t: "“เชี่ยวชาญตลาดไทยและมีประสบการณ์หลายภาษา พร้อมข้อเสนอแนะที่มีคุณค่าตลอดโครงการ”",
      v1_d: "มีสำนักงานขายในไทยและสิงคโปร์ จึงได้ทีมที่เข้าใจตลาดท้องถิ่นและเชี่ยวชาญการทำเว็บหลายภาษามาดูแลเว็บไซต์",
      v1_c: "Sansan Global Pte. Ltd",
      v2_t: "“ดูแลครบทั้ง EC, SEO และโฆษณามาหลายปี ได้ผลดีและคุ้มค่าต่อธุรกิจของเรา”",
      v2_d: "นอกจาก EC และเว็บไซต์ ยังดูแล SEO และโฆษณาครบในที่เดียวโดยทีมมืออาชีพ",
      v2_c: "Hamanetsu Co., Ltd.",
      v3_t: "“เอเจนซีที่บาลานซ์งบประมาณกับความต้องการของลูกค้าได้ดี เราพอใจกับการดูแลที่ยืดหยุ่นและละเอียด”",
      v3_d: "ร่วมงานในโครงการเว็บไซต์ ESG และรายงานให้องค์กรขนาดใหญ่ ดูแลเคียงข้างอย่างยืดหยุ่นและใส่ใจ",
      v3_c: "Vector Inc.",
      off_title: 'พาร์ทเนอร์ธุรกิจข้ามพรมแดน เชื่อมโยงญี่ปุ่นและไทย',
      off_lead: 'ด้วยสาขาในกรุงเทพฯ และโตเกียว เราพร้อมสนับสนุนการขยายตลาด การสร้างพันธมิตร และการดำเนินโครงการจริงอย่างครบวงจร',
      bkk_name: 'สำนักงานใหญ่กรุงเทพฯ (ALT DESIGN OFFICE Co., Ltd.)',
      tyo_name: 'สาขาประเทศญี่ปุ่น (Alt Design Office, Inc.)',
      blog_sub: '— บทความและบล็อก',
      blog_all: 'อ่านบทความเพิ่มเติม',
      b1_t: 'หนังใหญ่ของไทยกับจังหวะที่ควรยื่นนามบัตร',
      b2_t: 'คนจะหยุดตรงไหนในบูทของคุณ',
      b3_t: 'ปุ่มจองเข้าชมกับตารางเวิร์กช็อปเด็ก',
      news_sub: '— ข่าวสารล่าสุด',
      news_all: 'ดูข่าวทั้งหมด',
      n1_t: 'บริษัทไทย 2 แห่งและสถาบันวิจัย 1 แห่งใช้ Studio',
      n2_t: 'เมื่อทีมไทยและญี่ปุ่นร่วมกันจัดงาน',
      n3_t: 'พบกับ SYNC ที่กรุงเทพฯ วันที่ 26 มิถุนายน',
      n4_t: 'AI ช่วยเด็กที่ติดโจทย์คณิตศาสตร์ได้อย่างไร',
      n5_t: 'โนบุโตะเป็นนักวิจัยรับเชิญที่ IBERD Thailand',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'เอกสารบริการและผลงาน (PDF)',
      pf_recruit: 'ดูตำแหน่งที่เปิดรับ',
      chat_hint: 'ถามแชทบอทได้เลย',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && I18N[saved]) currentLang = saved;
  } catch (_) { }

  /* ---------- 0. V1 Intro Choreography (Decode Hero -> Centered Logo -> Circle Expansion) ---------- */
  const introLoader = document.getElementById('hv2IntroLoader');
  const finishIntroImmediately = () => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('hero-expanding', 'hero-ready', 'hero-done');
    if (introLoader) introLoader.classList.add('is-done');
  };

  if (introLoader) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPhone = window.matchMedia('(max-width: 768px)').matches;
    if (reducedMotion || isPhone) {
      finishIntroImmediately();
    } else {
      const heroPreload = new Image();
      heroPreload.src = 'assets/images/home-v2/f4c9e.png';
      const readyPromise = heroPreload.decode
        ? heroPreload.decode().catch(() => { })
        : new Promise((resolve) => {
            heroPreload.onload = resolve;
            heroPreload.onerror = resolve;
          });

      requestAnimationFrame(() => introLoader.classList.add('is-visible'));

      const minBeat = new Promise((resolve) => window.setTimeout(resolve, 1150));
      Promise.all([readyPromise, minBeat]).then(() => {
        requestAnimationFrame(() => {
          document.body.classList.add('hero-expanding');
          introLoader.classList.add('is-expanding');
        });
        window.setTimeout(() => {
          document.body.classList.remove('is-loading');
          document.body.classList.add('hero-ready');
        }, 820);
        window.setTimeout(() => {
          document.body.classList.add('hero-done');
          introLoader.classList.add('is-done');
        }, 1950);
      });
    }
  } else {
    finishIntroImmediately();
  }

  /* ---------- Language Application ---------- */
  const barRevealTargets = Array.from(
    document.querySelectorAll(
      '.hv2-about-title, .hv2-title-en-lg, .hv2-process-title, .hv2-wa-title, .hv2-pa-title, .hv2-row-title-en, .hv2-offices-title'
    )
  );

  const decodeEntities = (str) => {
    const tmp = document.createElement('textarea');
    tmp.innerHTML = str;
    return tmp.value;
  };

  const splitGraphemes = (str) => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const seg = new Intl.Segmenter(currentLang || 'ja', { granularity: 'grapheme' });
      return Array.from(seg.segment(str), (s) => s.segment);
    }
    return Array.from(str);
  };

  /* Split into words so a title never breaks in the middle of a word */
  const splitWords = (str) => {
    const lang = currentLang || 'ja';
    if (lang === 'en' || typeof Intl === 'undefined' || !Intl.Segmenter) {
      return str.split(/(\s+)/).filter(Boolean);
    }
    const seg = new Intl.Segmenter(lang, { granularity: 'word' });
    const words = [];
    Array.from(seg.segment(str), (x) => x.segment).forEach((w) => {
      const prev = words[words.length - 1];
      if (/^[、。，．,.!?！？）」』】・：:;；]+$/.test(w) && prev && !/^\s+$/.test(prev)) {
        words[words.length - 1] = prev + w;
      } else {
        words.push(w);
      }
    });
    return words;
  };

  const ensureBarWrapper = (el) => {
    if (!el.classList.contains('bar-reveal')) el.classList.add('bar-reveal');
    if (!el.querySelector(':scope > .bar-line-row')) {
      const lines = el.innerHTML
        .split(/<br\s*\/?>/gi)
        .map((line) => decodeEntities(line.replace(/<[^>]+>/g, '')).trim())
        .filter((line) => line.length > 0);

      let charIndex = 0;
      const stepSec = 0.08;
      el.innerHTML = lines
        .map((line) => {
          const charsHtml = splitWords(line)
            .map((word) => {
              if (/^\s+$/.test(word)) return ' ';
              const chars = splitGraphemes(word)
                .map((ch) => {
                  const safeCh = ch
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;');
                  const delay = (charIndex * stepSec).toFixed(3);
                  charIndex += 1;
                  return `<span class="bar-char" style="--char-delay: ${delay}s"><span class="bar-char-text">${safeCh}</span></span>`;
                })
                .join('');
              return `<span class="bar-word">${chars}</span>`;
            })
            .join('');
          return `<span class="bar-line-row">${charsHtml}</span>`;
        })
        .join('');
    }
  };

  /* ---------- HOME V3 COPY (merged into I18N) ---------- */
  const V3 = {
    ja: {
      dia_1: '事業開発・', dia_2: '市場調査', dia_3: 'デザイン・', dia_4: '開発', cmp_l: '設計パース', cmp_r: '実際の会場', cmp_aria: 'ASEW 2025 日本パビリオンの設計パースと施工後の会場写真 · 左右に動かして比べる', prev: '前へ', next: '次へ', page_title: 'オルトデザインオフィス｜日本とタイの事業開発・デザイン・システム開発', page_desc: 'バンコクと東京に拠点を置くオルトデザインオフィス。日タイの販路開拓や商談、ブランディング、Web制作、システム開発、展示会の企画・運営を手がけています。',
      pickup_t: 'バンコクでジェトロのDX・AI商談会を運営',
      svc_s2: '日本とタイで販売・提携先を探し、候補企業への打診から商談、条件交渉、販促まで担います。',
      svc_s3: '企業や商品の強みを取材し、Webサイトや会社案内を制作。検索対策や広告で集客を支えます。', svc_s4: 'Webシステムを開発し、日々の業務を自動化。ECの商品画像づくりにもAIを活用します。',
      svc_s5: '商談したい企業への招待から、展示ブースの設計・施工、当日の運営、企業視察まで担います。', svc_s6: '利用者の行動を観察し、製品の改善点を探ります。大学や行政との共同研究も進めています。', svc_s7: '医療・美容・健康分野で、専門家とタイFDAへの申請を支援し、販路開拓や販促も担います。',
      service_all: 'サービス一覧を見る',
      w3_1c: '日本貿易振興機構 バンコク事務所', w3_1t: 'ASEWで日本のエネルギー技術を紹介する展示', w3_1d: 'スタートアップ支援', w3_2c: '日本貿易振興機構 バンコク事務所', w3_2t: 'ジェトロの製造業向けDX・AI商談会を企画', w3_2d: 'イベント運営', w3_3c: '日本貿易振興機構 バンコク事務所', w3_3t: 'タイ企業の東京視察と商談を企画・運営', w3_3d: '企業視察',
      v1_q: 'タイとシンガポールの営業を支える多言語サイト', v2_q: 'EC運営も検索対策も、同じチームに相談', v3_q: '予算と顧客の要望に応じたESGサイト制作',
      voice_read: 'インタビューを読む', res_media: 'タイのビジネス情報を読む', res_doc: '会社案内をダウンロード（PDF）', res_careers: '採用・インターンの問い合わせ',
    },
    en: {
      dia_1: 'BUSINESS', dia_2: 'DEVELOPMENT', dia_3: 'DESIGN &', dia_4: 'TECHNOLOGY', cmp_l: 'Design rendering', cmp_r: 'On site', cmp_aria: 'Design rendering and completed Japan Pavilion at ASEW 2025 · Slide to compare', prev: 'Previous', next: 'Next', page_title: 'ALT Design Office | Business Development, Design & Technology in Japan and Thailand', page_desc: 'ALT Design Office helps companies find partners in Japan and Thailand. Our teams in Bangkok and Tokyo also build brands, websites and software and run exhibitions.',
      pickup_t: 'JETRO’s DX and AI business matching event in Bangkok',
      svc_s2: 'We find and contact partners in Japan and Thailand, negotiate terms and promote sales.',
      svc_s3: 'We tell your brand’s story through websites and brochures, then run SEO and ad campaigns.', svc_s4: 'We build web systems, automate routine tasks and use AI to create product images.',
      svc_s5: 'We invite buyers, design and build stands, run events and arrange business visits.', svc_s6: 'We observe how people use products and conduct research with universities and agencies.', svc_s7: 'We help health and beauty brands with Thai FDA filings, distribution and marketing.',
      service_all: 'See all services',
      w3_1c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_1t: 'Japan’s energy pavilion at ASEW 2025', w3_1d: 'Startup support', w3_2c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_2t: 'Planning JETRO’s DX and AI business meetings', w3_2d: 'Events', w3_3c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_3t: 'Company visits in Tokyo for Thai businesses', w3_3d: 'Business visits',
      v1_q: 'A multilingual site for two sales teams', v2_q: 'One team for e-commerce, SEO and ads', v3_q: 'An ESG site within the client’s budget',
      voice_read: 'Read the interview', res_media: 'Read about business in Thailand', res_doc: 'Download our profile (PDF)', res_careers: 'Ask about jobs and internships',
    },
    th: {
      dia_1: 'พัฒนาธุรกิจ', dia_2: 'และวิจัยตลาด', dia_3: 'ออกแบบ', dia_4: 'และพัฒนาระบบ', cmp_l: 'ภาพจำลอง', cmp_r: 'สถานที่จริง', cmp_aria: 'ภาพจำลองและภาพหลังสร้างจริงของเจแปนพาวิลเลียนในงาน ASEW 2025 · เลื่อนเพื่อเปรียบเทียบ', prev: 'ก่อนหน้า', next: 'ถัดไป', page_title: 'ALT Design Office | พัฒนาธุรกิจ ออกแบบ และพัฒนาระบบในไทยและญี่ปุ่น', page_desc: 'ALT Design Office มีทีมในกรุงเทพฯ และโตเกียว เราช่วยหาคู่ค้าและจัดเจรจาธุรกิจในไทยและญี่ปุ่น รวมถึงสร้างแบรนด์ ทำเว็บไซต์ พัฒนาระบบ และจัดงานแสดงสินค้า',
      pickup_t: 'ALT ดูแลงานจับคู่ธุรกิจด้าน DX และ AI ของเจโทรในกรุงเทพฯ',
      svc_s2: 'เราหาและติดต่อคู่ค้าในไทยและญี่ปุ่น นัดเจรจาเงื่อนไข และช่วยทำการตลาดเพื่อส่งเสริมการขาย',
      svc_s3: 'เราสัมภาษณ์ทีมงานเพื่อถ่ายทอดจุดเด่นของแบรนด์ผ่านเว็บไซต์และโบรชัวร์ พร้อมทำ SEO และลงโฆษณา', svc_s4: 'เราพัฒนาระบบเว็บ ทำให้งานประจำเป็นอัตโนมัติ และใช้ AI ช่วยทำภาพสินค้าสำหรับร้านค้าออนไลน์',
      svc_s5: 'เราเชิญคู่ค้า ออกแบบและสร้างบูท ดูแลงานในวันจริง และประสานการดูงานกับบริษัทต่าง ๆ', svc_s6: 'เราสังเกตวิธีใช้ผลิตภัณฑ์เพื่อหาจุดปรับปรุง และทำวิจัยร่วมกับมหาวิทยาลัยและหน่วยงานภาครัฐ', svc_s7: 'เราช่วยธุรกิจการแพทย์ สุขภาพ และความงามเตรียมยื่น อย. ร่วมกับผู้เชี่ยวชาญ หาคู่ค้า และทำตลาด',
      service_all: 'ดูบริการทั้งหมด',
      w3_1c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_1t: 'พาวิลเลียนพลังงานญี่ปุ่นในงาน ASEW 2025', w3_1d: 'สตาร์ทอัพ', w3_2c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_2t: 'วางแผนงานจับคู่ธุรกิจ DX และ AI ของ JETRO', w3_2d: 'การจัดงาน', w3_3c: 'Japan External Trade Organization (JETRO) Bangkok Office', w3_3t: 'จัดดูงานและเจรจาธุรกิจในโตเกียวให้บริษัทไทย', w3_3d: 'ดูงานธุรกิจ',
      v1_q: 'เว็บหลายภาษาเพื่อทีมขายในไทยและสิงคโปร์', v2_q: 'คุยกับทีมเดียวทั้งร้านค้าออนไลน์และ SEO', v3_q: 'เว็บ ESG ที่ตอบโจทย์ลูกค้าภายในงบที่มี',
      voice_read: 'อ่านบทสัมภาษณ์', res_media: 'อ่านข้อมูลธุรกิจในไทย', res_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)', res_careers: 'สอบถามเรื่องงานและฝึกงาน',
    },
  };
  Object.keys(V3).forEach((l) => Object.assign(I18N[l], V3[l]));

  /* ---------- Line breaks on phones ----------
     Words that belong together are wrapped in .kp, which stays on one line
     (see .kp in home-v3.css). Japanese is split into phrases automatically. */
  const KEEP = {
    ja: ['営業を支える', '場所を考える', '展示ブースを描く前に、', '立ち止まる場所を考える', '子ども向け', '支援しています', '担当します', 'ブランディングや', 'ALT DESIGN OFFICE Co., Ltd.', 'Alt Design Office, Inc.', '「タイ製造業DX・AI」', '（Glowfish Sathorn）の', '2026シリーズ', 'PR TIMESに掲載', '「SYNC Design', '& Innovation', 'in SITE 2026」', '2拠点を', '20年以上に', '2004年以降の', '2004年以降', '日タイ協力の', '現在地', 'AI・テクノロジー、', '人が一歩を', '「人が動く仕組み」を', '制作会社さんです。', '一貫して', '仕組みづくりを', '販路づくりまで', '連携づくりを', 'つくること。', '改善提案を', '日本法人', 'JTBFに寄稿｜', 'していただけました。'],
    en: ['“Thai Manufacturing DX & AI”', '2026 series', 'Vol. 3', '(Glowfish Sathorn)', 'JETRO Bangkok’s', 'on-site', 'we support', 'we integrate', 'ALT DESIGN OFFICE Co., Ltd.', 'Alt Design Office, Inc.', 'project execution', '450+ Group', '20+ Years', 'Tokyo-Connected', 'Dual HQ', 'we map', 'with DX and AI', 'in Thailand', 'in NNA', 'PR TIMES', 'JTBF Relay Essay Series', 'SYNC Design & Innovation', 'in SITE 2026', 'with NIA', 'First Step', 'Spatial Design', 'Co-hosted with NIA', 'and Real'],
    th: ['เราศึกษาตลาด', 'คุณยังเลือกจ้าง', 'และดำเนินงานหน้างาน', 'ดำเนินงานหน้างาน', 'และหน่วยงานภาครัฐ', 'และประสบการณ์ในประเทศไทย', 'เราผสาน', 'ตั้งแต่วิจัยตลาด', 'พร้อมข้อเสนอแนะ', 'กว่า 20 ปี', 'นัดเจรจา', 'วิจัยและร่วมมือ', 'ภาครัฐ–เอกชน–สถาบัน', 'สู่การปฏิบัติ:', 'และมีประสบการณ์หลายภาษา', 'และพื้นที่', 'ให้ JETRO กรุงเทพฯ', '“DX และ AI', 'ในภาคการผลิตไทย”', '2026 ครั้งที่ 3', '(Glowfish Sathorn)', 'ALT DESIGN OFFICE Co., Ltd.', 'Alt Design Office, Inc.', 'หน่วยงานภาครัฐ', 'จนถึงการดำเนินโครงการจริง', 'ในพื้นที่', 'ประสบการณ์ในประเทศไทย', 'ทั้งที่ปรึกษาธุรกิจ', 'การพัฒนาธุรกิจ', 'การจัดงานแสดงสินค้า', 'โครงการที่ส่งมอบ', 'สะสมในเครือ', 'ปีประสบการณ์', 'ในไทยของผู้ก่อตั้ง', 'โครงสร้าง 2 สาขา', 'นำโดยกรุงเทพฯ', 'เชื่อมต่อโตเกียว', 'กลยุทธ์เข้าตลาด', 'มีประสบการณ์หลายภาษา', 'ที่มีคุณค่า', 'ตลอดโครงการ', 'ที่เชื่อมดิจิทัล', 'กับโลกจริง', 'ออกแบบช่วงเวลา', 'ที่คนก้าวก้าวแรก', 'นำ Studio', 'เข้าสู่ประเทศไทย', 'ได้รับการเผยแพร่', 'ใน NNA', 'และ PR TIMES', 'ร่วมเขียนบทความ', 'ในคอลัมน์', 'Relay Essay', 'ของ JTBF', 'SYNC Design & Innovation', 'in SITE 2026', 'จัดร่วมกับ NIA'],
  };
  const keepPhrases = (lang) => {
    const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const list = (KEEP[lang] || []).slice().sort((a, b) => b.length - a.length).map(esc).join('|');
    if (!list) return;
    const ja = lang === 'ja' ? '|[「（【]*[^ぁ-ん、。・｜「（【\\s\\u200b]{1,14}[ぁ-ん]{0,10}[、。・｜」）】]*' : '';
    const re = new RegExp(`[（(「“\\[]*(?:${list})[,.:」）]*${ja}`, 'g');
    document.querySelectorAll('.h3-news-title, .h3-post-title, .h3-work-title, .h3-work-kind, .h3-res-desc, .h3-svc-title, .h3-svc-desc > [data-i18n], .h3-quote-text, .hv2-body-text, .hv2-proof-label').forEach((el) => {
      if (el.children.length) return;
      const text = el.textContent;
      const out = document.createDocumentFragment();
      let at = 0;
      for (const m of text.matchAll(re)) {
        if (m.index > at) out.append(text.slice(at, m.index));
        const span = document.createElement('span');
        span.className = 'kp';
        span.textContent = m[0];
        out.append(span);
        at = m.index + m[0].length;
      }
      if (at < text.length) out.append(text.slice(at));
      el.replaceChildren(out);
    });
  };

  const applyLanguage = (lang) => {
    const dict = I18N[lang] || I18N.ja;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k]) el.innerHTML = dict[k];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (dict[k]) el.setAttribute('aria-label', dict[k]);
    });
    document.title = dict.page_title;
    document.querySelector('meta[name="description"]').content = dict.page_desc;

    document.querySelectorAll('.hv2-lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });

    keepPhrases(lang);
    barRevealTargets.forEach((el) => ensureBarWrapper(el));
  };

  document.querySelectorAll('.hv2-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!I18N[next]) return;
      try {
        localStorage.setItem('alt_lang', next);
      } catch (_) { }
      applyLanguage(next);
    });
  });

  /* ---------- Voice Filter Tabs ---------- */
  const voiceTabs = Array.from(document.querySelectorAll('#hv2VoiceTabs .hv2-voice-tab'));
  const voiceCards = Array.from(document.querySelectorAll('#hv2VoiceGrid .hv2-voice-card'));

  voiceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter || 'all';
      voiceTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      let visIdx = 0;
      voiceCards.forEach((card) => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
        card.classList.remove('is-filter-enter');
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = `${visIdx * 70}ms`;
          card.classList.add('is-filter-enter');
          visIdx += 1;
        }
      });
    });
  });

  /* ---------- Header Scroll State & Dropdown ---------- */
  const header = document.getElementById('hv2Header');
  const onScroll = () => {
    if (!header) return;
    /* clear bar at the top, dark capsule after scrolling (same as the other pages) */
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const dropdown = document.getElementById('hv2AboutDropdown');
  if (dropdown) {
    const trigger = dropdown.querySelector('.hv2-dropdown-trigger');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !dropdown.classList.contains('is-open');
        dropdown.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
      });
    }
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Mobile Drawer ---------- */
  const mobileBtn = document.getElementById('hv2MobileBtn');
  const mobileDrawer = document.getElementById('hv2MobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Section titles: shown at once, no animation on scroll
  barRevealTargets.forEach((el) => {
    ensureBarWrapper(el);
    el.classList.add('is-bar-revealed');
  });

  /* ---------- Bangkok / Tokyo Circular Photo Page Transition (Matches V1) ---------- */
  let officeTransitionLocked = false;
  const cleanupCircleTransition = () => {
    officeTransitionLocked = false;
    document.querySelectorAll('.circle-page-transition').forEach((el) => el.remove());
  };
  window.addEventListener('pageshow', cleanupCircleTransition);
  window.addEventListener('pagehide', cleanupCircleTransition);

  document.querySelectorAll('.js-office-jump').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      /* phones: open the page directly, without the circle transition */
      if (window.matchMedia('(max-width: 768px)').matches) return;
      e.preventDefault();
      if (officeTransitionLocked) return;
      officeTransitionLocked = true;
      document.querySelectorAll('.circle-page-transition').forEach((el) => el.remove());

      const office = card.dataset.office || 'bangkok';
      const imgEl = card.querySelector('img');
      const imgSrc = imgEl
        ? imgEl.getAttribute('src')
        : office === 'tokyo'
          ? 'assets/images/home-v2/7ab65.jpg'
          : 'assets/images/home-v2/15ac5.jpg';

      const veil = document.createElement('div');
      veil.className = office === 'tokyo' ? 'circle-page-transition from-right' : 'circle-page-transition';
      const photo = document.createElement('img');
      photo.className = 'circle-page-transition-img';
      photo.src = imgSrc;
      photo.alt = '';
      photo.decoding = 'sync';
      veil.appendChild(photo);
      document.body.appendChild(veil);

      try {
        sessionStorage.setItem('alt_circle_reveal', office);
      } catch (_) { }

      const targetUrl = `pages/about.html?office=${encodeURIComponent(office)}#company`;
      let navigated = false;
      const go = () => {
        if (navigated) return;
        navigated = true;
        window.location.href = targetUrl;
      };

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          veil.classList.add('is-expanding');
        });
      });

      veil.addEventListener('transitionend', go, { once: true });
      window.setTimeout(go, 460);
    });
  });

  /* ---------- Soft Ethereal Aurora Ribbon Cursor Tail (Matches V1) ---------- */
  const auroraCanvas = document.getElementById('auroraCursorCanvas');
  const supportsFinePointer =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (supportsFinePointer && auroraCanvas) {
    const ctx = auroraCanvas.getContext('2d', { alpha: true });
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      auroraCanvas.width = Math.floor(width * dpr);
      auroraCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const points = [];
    const pulses = [];
    let isPointerDown = false;
    let rafId = null;

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(renderAurora);
    };

    window.addEventListener(
      'mousemove',
      (e) => {
        const now = performance.now();
        points.push({
          x: e.clientX,
          y: e.clientY,
          born: now,
          life: isPointerDown ? 700 : 480,
          boost: isPointerDown ? 1.45 : 1,
        });
        if (points.length > 26) points.shift();
        ensureLoop();
      },
      { passive: true }
    );

    window.addEventListener(
      'mousedown',
      (e) => {
        isPointerDown = true;
        pulses.push({
          x: e.clientX,
          y: e.clientY,
          born: performance.now(),
          life: 540,
        });
        ensureLoop();
      },
      { passive: true }
    );

    window.addEventListener('mouseup', () => {
      isPointerDown = false;
    }, { passive: true });

    const renderAurora = (now) => {
      ctx.clearRect(0, 0, width, height);

      while (points.length && now - points[0].born > points[0].life) {
        points.shift();
      }

      if (points.length > 2) {
        const head = points[points.length - 1];
        const tail = points[0];

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(180, 180, 184, 0)');
        grad.addColorStop(0.35, 'rgba(160, 160, 166, 0.12)');
        grad.addColorStop(0.7, 'rgba(218, 212, 198, 0.2)');
        grad.addColorStop(0.92, 'rgba(245, 213, 43, 0.24)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.16)');

        // Fast dual-ribbon without expensive per-segment ctx.shadowBlur
        const passes = [
          { widthMul: 20, alpha: 0.24 },
          { widthMul: 7, alpha: 0.58 },
        ];

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = grad;

        passes.forEach((pass) => {
          for (let i = 1; i < points.length - 1; i++) {
            const p0 = points[i - 1];
            const p1 = points[i];
            const p2 = points[i + 1];
            const age = 1 - (now - p1.born) / p1.life;
            const progress = i / (points.length - 1);
            const taper = Math.sin(progress * Math.PI);
            const alpha = Math.max(0, age * taper * pass.alpha);
            if (alpha <= 0.008) continue;

            const mid1x = (p0.x + p1.x) * 0.5;
            const mid1y = (p0.y + p1.y) * 0.5;
            const mid2x = (p1.x + p2.x) * 0.5;
            const mid2y = (p1.y + p2.y) * 0.5;

            ctx.beginPath();
            ctx.moveTo(mid1x, mid1y);
            ctx.quadraticCurveTo(p1.x, p1.y, mid2x, mid2y);
            ctx.globalAlpha = alpha;
            ctx.lineWidth = Math.max(1.5, pass.widthMul * taper * p1.boost * age);
            ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        const t = (now - pulse.born) / pulse.life;
        if (t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - t, 3);
        const radius = 12 + ease * 46;
        const alpha = (1 - t) * 0.26;
        const rg = ctx.createRadialGradient(pulse.x, pulse.y, 0, pulse.x, pulse.y, radius);
        rg.addColorStop(0, `rgba(245, 213, 43, ${alpha})`);
        rg.addColorStop(0.55, `rgba(210, 206, 198, ${alpha * 0.55})`);
        rg.addColorStop(1, 'rgba(180, 180, 184, 0)');

        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (points.length > 0 || pulses.length > 0) {
        rafId = requestAnimationFrame(renderAurora);
      } else {
        rafId = null;
      }
    };
  }

  /* ---------- ALT Concierge AI Chatbot Widget (Matches Home V1) ---------- */
  const chatFab = document.getElementById('altChatFab');
  const chatPanel = document.getElementById('altChatPanel');
  const chatClose = document.getElementById('altChatClose');
  const chatMessages = document.getElementById('altChatMessages');
  const chatForm = document.getElementById('altChatForm');
  const chatInput = document.getElementById('altChatInput');
  const chatChips = document.getElementById('altChatChips');

  if (chatFab && chatPanel && chatMessages && chatForm) {
    const toggleChat = (forceState) => {
      const isOpen = typeof forceState === 'boolean' ? forceState : !chatPanel.classList.contains('open');
      chatPanel.classList.toggle('open', isOpen);
      chatPanel.setAttribute('aria-hidden', String(!isOpen));
      chatFab.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        window.setTimeout(() => chatInput?.focus(), 180);
      }
    };

    chatFab.addEventListener('click', () => toggleChat());
    chatClose?.addEventListener('click', () => toggleChat(false));

    const appendMessage = (html, sender = 'bot') => {
      const wrap = document.createElement('div');
      wrap.className = `chat-msg ${sender}`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      if (sender === 'user') {
        bubble.textContent = html;
      } else {
        bubble.innerHTML = html;
      }
      wrap.appendChild(bubble);
      chatMessages.appendChild(wrap);
      chatMessages.scrollTop = chatMessages.scrollHeight;

      wrap.querySelectorAll('.js-chat-open-contact').forEach((btn) => {
        btn.addEventListener('click', () => {
          toggleChat(false);
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    };

    const detectChatLang = (text) => {
      if (/[\u0E00-\u0E7F]/.test(text)) return 'th';
      if (/[\u3040-\u30FF\u4E00-\u9FAF]/.test(text)) return 'ja';
      if (/[a-zA-Z]{2,}/.test(text)) return 'en';
      return currentLang || 'th';
    };

    const contactBtnHtml = (lang) => {
      const label =
        lang === 'ja'
          ? 'お問い合わせセクションへ →'
          : lang === 'en'
            ? 'Go to Contact →'
            : 'ไปยังส่วนติดต่อ ALT →';
      return `<br/><button type="button" class="chat-action-btn js-chat-open-contact">${label}</button>`;
    };

    const pdfKnowledgeBase = [
      {
        id: 'greeting',
        exact: ['hi', 'hello', 'hey', 'สวัสดี', 'หวัดดี', 'ดีครับ', 'ดีค่ะ', 'こんにちは', 'はじめまして', 'おはよう'],
        keywords: [],
        followUps: {
          th: [
            { q: 'service', label: '6 บริการหลัก' },
            { q: 'market', label: 'Market Entry 4 ขั้นตอน' },
            { q: 'clients', label: 'รายชื่อลูกค้าและผลงาน' },
            { q: 'office', label: 'ข้อมูลบริษัท' },
          ],
          en: [
            { q: 'service', label: 'Six Capabilities' },
            { q: 'market', label: '4-Step Market Entry' },
            { q: 'clients', label: 'Clients & Track Record' },
            { q: 'office', label: 'Corporate Info' },
          ],
          ja: [
            { q: 'service', label: '6つの提供領域' },
            { q: 'market', label: 'Market Entry 4ステップ' },
            { q: 'clients', label: '実績・クライアント' },
            { q: 'office', label: '会社概要' },
          ],
        },
        answer: {
          th: 'สวัสดีครับ! ผมคือ <strong>ALT Concierge</strong> ผู้ช่วย AI ที่เทรนข้อมูลจาก <em>ALT Corporate Profile 2026</em> ครบทุกหน้าครับ<br/>สอบถามได้หมดเลยครับ ทั้ง <strong>6 บริการหลัก</strong>, <strong>ขั้นตอนขยายตลาด</strong>, <strong>ลูกค้าในไทย/ญี่ปุ่น</strong>, <strong>โครงการ JETRO DX / SITE 2026 / Techsauce</strong>, <strong>ผู้บริหารและพาร์ตเนอร์</strong> หรือ <strong>ข้อมูลนิติบุคคล</strong>',
          en: 'Hello! I am <strong>ALT Concierge</strong>, trained on the full <em>ALT Corporate Profile 2026</em>.<br/>Ask me anything about our <strong>Six Capabilities</strong>, <strong>4-Step Market Entry</strong>, <strong>Thailand &amp; Japan clients</strong>, <strong>JETRO DX / SITE 2026 / Techsauce projects</strong>, <strong>leadership &amp; partners</strong>, or <strong>corporate details</strong>.',
          ja: 'こんにちは！<strong>ALT Concierge</strong>です。<em>ALT Corporate Profile 2026</em>の全データをもとにご案内します。<br/><strong>6つの提供領域</strong>、<strong>市場参入プロセス</strong>、<strong>日タイ実績・クライアント</strong>、<strong>JETRO DX / SITE 2026 / Techsauce</strong>、<strong>代表・パートナー</strong>、<strong>会社概要</strong>など何でもお尋ねください。',
        },
      },
      {
        id: 'about',
        keywords: ['who we are', 'about', 'คือใคร', 'เกี่ยวกับ', 'ประสบการณ์', 'กี่ปี', 'กี่โปรเจกต์', '450', '2004', 'overview', 'profile', '会社について', 'どんな会社', '実績数', 'beyond borders'],
        followUps: {
          th: [
            { q: 'service', label: '6 บริการหลัก' },
            { q: 'team', label: 'ผู้ก่อตั้ง & พาร์ตเนอร์' },
            { q: 'clients', label: 'รายชื่อลูกค้าจริง' },
            { q: 'office', label: 'ข้อมูลนิติบุคคล' },
          ],
          en: [
            { q: 'service', label: 'Six Capabilities' },
            { q: 'team', label: 'Founder & Partners' },
            { q: 'clients', label: 'Selected Clients' },
            { q: 'office', label: 'Corporate Info' },
          ],
          ja: [
            { q: 'service', label: '6つの提供領域' },
            { q: 'team', label: '代表・パートナー' },
            { q: 'clients', label: '主要クライアント' },
            { q: 'office', label: '会社概要' },
          ],
        },
        answer: {
          th: '<strong>ALT DESIGN OFFICE — Business beyond borders.</strong><br/>เราเป็นพันธมิตรธุรกิจข้ามพรมแดนญี่ปุ่น–ไทย (Bangkok &amp; Tokyo) ที่เชื่อม <strong>กลยุทธ์ธุรกิจเข้ากับการลงมือทำจริงในพื้นที่</strong>:<br/>• <strong>450+ โปรเจกต์</strong> ประสบการณ์สะสมภายในกลุ่มบริษัท<br/>• <strong>20+ ปี</strong> ประสบการณ์วิจัยและปฏิบัติงานในไทยของผู้ก่อตั้ง (ตั้งแต่ปี 2004)<br/>• สนับสนุนทั้งภาคเอกชนและหน่วยงานภาครัฐในการเข้าตลาดใหม่ สร้างพันธมิตร และขับเคลื่อนโครงการเติบโต',
          en: '<strong>ALT DESIGN OFFICE — Business beyond borders.</strong><br/>A Japan–Thailand business partner based in <strong>Bangkok and Tokyo</strong>, connecting business strategy directly with local execution:<br/>• <strong>450+</strong> cumulative group project experience<br/>• <strong>20+ years</strong> of our founder’s research and professional activity in Thailand (since 2004)<br/>• Supporting companies and institutions entering new markets, developing partnerships, and implementing growth initiatives.',
          ja: '<strong>ALT DESIGN OFFICE — Business beyond borders.</strong><br/>バンコクと東京を拠点に、<strong>ビジネス戦略と現地実行を直結させる日タイ越境パートナー</strong>です。<br/>• <strong>450+件</strong> グループ累計プロジェクト実績<br/>• <strong>20年以上</strong> 代表のタイでの研究・実務経験（2004年〜）<br/>• 企業・公的機関の新規市場参入、パートナー構築、成長プロジェクト実行を一貫支援しています。',
        },
      },
      {
        id: 'service',
        keywords: ['service', 'what we do', 'capabilit', 'บริการ', 'ทำอะไร', 'รับทำ', 'ช่วยอะไร', 'サービス', '事業内容', '支援内容', 'consulting', 'consult', 'ที่ปรึกษา', 'wellness', 'healthcare', 'fda', 'อย.', 'สุขภาพ', 'เวลเนส', 'ウェルネス', 'ヘルスケア', '医療'],
        followUps: {
          th: [
            { q: 'market', label: 'Market Entry 4 ขั้นตอน' },
            { q: 'tech', label: 'Technology & AI' },
            { q: 'events', label: 'Events & Exhibitions' },
            { q: 'contact', label: 'ขอคำปรึกษาฟรี' },
          ],
          en: [
            { q: 'market', label: '4-Step Market Entry' },
            { q: 'tech', label: 'Technology & AI' },
            { q: 'events', label: 'Events & Exhibitions' },
            { q: 'contact', label: 'Start Consultation' },
          ],
          ja: [
            { q: 'market', label: 'Market Entry 4ステップ' },
            { q: 'tech', label: 'テクノロジー・AI' },
            { q: 'events', label: '展示会・イベント' },
            { q: 'contact', label: '無料相談' },
          ],
        },
        answer: {
          th: '<strong>What We Do — 6 ความเชี่ยวชาญหลัก (Six Capabilities)</strong>:<br/>01. <strong>พัฒนาธุรกิจไทย–ญี่ปุ่น</strong> — ค้นหาพันธมิตร ติดต่อเชิงรุก นัดเจรจา B2B และพัฒนาตลาดต่อเนื่อง<br/>02. <strong>การออกแบบและการตลาด</strong> — กลยุทธ์แบรนด์ เว็บไซต์ โลคัลไลเซชัน สร้างลีด และการสื่อสาร<br/>03. <strong>เทคโนโลยีและ AI</strong> — DX, AI-enabled workflows, ระบบอัตโนมัติ และการพัฒนาระบบ<br/>04. <strong>การจัดอีเวนต์และนิทรรศการ</strong> — พาวิลเลียน งานสัมมนา คณะดูงานธุรกิจ ผลิตงานอีเวนต์ และจับคู่ธุรกิจ<br/>05. <strong>การวิจัยและนวัตกรรม</strong> — วิจัยอุตสาหกรรม ความร่วมมือมหาวิทยาลัย และระบบนิเวศนวัตกรรม<br/>06. <strong>สุขภาพและเวลเนส</strong> — เราช่วยธุรกิจการแพทย์ สุขภาพ และความงามเตรียมยื่น อย. ร่วมกับผู้เชี่ยวชาญ หาคู่ค้า และทำตลาด',
          en: '<strong>What We Do — Six Capabilities (One Integrated Approach)</strong>:<br/>01. <strong>Japan–Thailand Business Development</strong> — Partner discovery, outreach, B2B meetings &amp; continued market development<br/>02. <strong>Design &amp; Marketing</strong> — Brand strategy, websites, localization, lead generation &amp; communications<br/>03. <strong>Technology &amp; AI</strong> — Digital transformation, AI-enabled workflows, automation &amp; systems<br/>04. <strong>Events &amp; Exhibitions</strong> — Pavilions, conferences, business missions, event production &amp; matching<br/>05. <strong>Research &amp; Innovation</strong> — Industry research, academic collaboration &amp; innovation ecosystems<br/>06. <strong>Healthcare &amp; Wellness</strong> — We help health and beauty brands with Thai FDA filings, distribution and marketing',
          ja: '<strong>What We Do — 6つの統合領域（Six Capabilities）</strong>：<br/>01. <strong>日タイ事業開発</strong> — パートナー探索、アウトリーチ、B2B商談・継続開拓<br/>02. <strong>デザイン・マーケティング</strong> — ブランド戦略、Web制作、ローカライズ、リード獲得<br/>03. <strong>テクノロジー・AI活用</strong> — DX、AIワークフロー、業務自動化、システム構築<br/>04. <strong>展示会・イベント企画運営</strong> — パビリオン、カンファレンス、ビジネスミッション、マッチング<br/>05. <strong>リサーチ・産官学連携</strong> — 産業リサーチ、大学連携、イノベーションエコシステム<br/>06. <strong>ヘルスケア・ウェルネス</strong> — 医療・美容・健康分野で、専門家とタイFDAへの申請を支援し、販路開拓や販促も担います',
        },
      },
      {
        id: 'market',
        keywords: ['market entry', 'market', 'ขั้นตอน', 'กระบวนการ', 'discover', 'connect', 'execute', 'ขยายตลาด', 'เข้าตลาด', 'プロセス', '進出', '参入', 'workflow'],
        followUps: {
          th: [
            { q: 'jetro', label: 'โครงการ JETRO DX 2026' },
            { q: 'clients', label: 'ลูกค้าที่เคยดูแล' },
            { q: 'contact', label: 'ปรึกษาแผนเข้าตลาด' },
          ],
          en: [
            { q: 'jetro', label: 'JETRO DX 2026 Program' },
            { q: 'clients', label: 'Selected Clients' },
            { q: 'contact', label: 'Discuss Market Entry' },
          ],
          ja: [
            { q: 'jetro', label: 'JETRO DX 2026実績' },
            { q: 'clients', label: '導入クライアント' },
            { q: 'contact', label: '進出相談をする' },
          ],
        },
        answer: {
          th: '<strong>Market Entry Process 4 ขั้นตอน</strong> (<em>Strategy that moves into the market</em>):<br/>• <strong>01 DISCOVER (Insight)</strong> — วิจัยตลาด อินไซต์ลูกค้าและคู่แข่ง<br/>• <strong>02 DESIGN (Strategy)</strong> — วางกลยุทธ์การเข้าตลาดและข้อเสนอเชิงพาณิชย์<br/>• <strong>03 CONNECT (Relationships)</strong> — ค้นหาพันธมิตร เชื่อมต่อระดับผู้บริหารและคู่ค้า B2B<br/>• <strong>04 EXECUTE (Implementation)</strong> — ขับเคลื่อนกิจกรรมสู่ตลาดจริงและติดตามผลต่อเนื่อง<br/><code>INSIGHT → STRATEGY → RELATIONSHIPS → IMPLEMENTATION</code>',
          en: '<strong>4-Step Cross-Border Market Entry Process</strong> (<em>Strategy that moves into the market</em>):<br/>• <strong>01 DISCOVER</strong> — Market research · Customer and competitor insights<br/>• <strong>02 DESIGN</strong> — Market entry strategy · Commercial proposition<br/>• <strong>03 CONNECT</strong> — Partner identification · Executive and B2B engagement<br/>• <strong>04 EXECUTE</strong> — Market activation · Ongoing follow-through<br/><code>INSIGHT → STRATEGY → RELATIONSHIPS → IMPLEMENTATION</code>',
          ja: '<strong>4つの越境マーケットエントリー・プロセス</strong>：<br/>• <strong>01 DISCOVER</strong> — 市場調査・顧客/競合インサイト<br/>• <strong>02 DESIGN</strong> — 市場参入戦略・商業的価値提案<br/>• <strong>03 CONNECT</strong> — パートナー特定・経営層/B2B接続<br/>• <strong>04 EXECUTE</strong> — 市場アクティベーション・継続フォロー<br/><code>INSIGHT → STRATEGY → RELATIONSHIPS → IMPLEMENTATION</code>',
        },
      },
      {
        id: 'tech',
        keywords: ['ai', 'dx', 'tech', 'technology', 'automation', 'web', 'website', 'design', 'marketing', 'เว็บไซต์', 'เว็บ', 'เอไอ', 'อัตโนมัติ', 'การตลาด', 'แบรนด์', 'テクノロジー', '自動化', 'デザイン'],
        followUps: {
          th: [
            { q: 'jetro', label: 'โครงการ JETRO DX & AI' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'contact', label: 'ปรึกษาโปรเจกต์' },
          ],
          en: [
            { q: 'jetro', label: 'JETRO DX & AI Series' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'contact', label: 'Start a Project' },
          ],
          ja: [
            { q: 'jetro', label: 'JETRO製造業DX・AI' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'contact', label: 'プロジェクト相談' },
          ],
        },
        answer: {
          th: 'ด้าน <strong>การออกแบบและการตลาด</strong> และ <strong>เทคโนโลยีและ AI</strong> เราดูแลครบตั้งแต่:<br/>• <strong>การออกแบบและการตลาด</strong>: กลยุทธ์แบรนด์, พัฒนาเว็บไซต์หลายภาษา, โลคัลไลเซชันให้เหมาะกับตลาดไทย–ญี่ปุ่น, การสร้างลีด และการสื่อสาร<br/>• <strong>เทคโนโลยีและ AI</strong>: ขับเคลื่อน Digital Transformation (DX), ออกแบบ AI-enabled workflows, ระบบอัตโนมัติ และการพัฒนาระบบ<br/>พร้อมแกนทีมปฏิบัติการ 3 ด้านหลัก: <strong>Business · Creative · Technology</strong>',
          en: 'Across <strong>Design &amp; Marketing</strong> and <strong>Technology &amp; AI</strong>, we deliver:<br/>• <strong>Design &amp; Marketing</strong>: Brand strategy, websites, localization, lead generation, and communications<br/>• <strong>Technology &amp; AI</strong>: Digital transformation (DX), AI-enabled workflows, automation, and custom systems<br/>Delivered by our three core operational pillars: <strong>Business · Creative · Technology</strong>.',
          ja: '<strong>デザイン・マーケティング</strong>および<strong>テクノロジー・AI活用</strong>の領域では以下を一貫支援します：<br/>• <strong>デザイン・マーケティング</strong>：ブランド戦略、Web制作、ローカライズ、リード獲得、コミュニケーション設計<br/>• <strong>テクノロジー・AI活用</strong>：DX推進、AI活用ワークフロー、業務自動化、システム開発<br/><strong>Business · Creative · Technology</strong>の3本柱で実装します。',
        },
      },
      {
        id: 'jetro',
        keywords: ['jetro', 'manufacturing', 'glowfish', 'sathorn', 'vol.2', 'vol.3', 'jetro-dx', '11', 'เจโทร', 'อุตสาหกรรมการผลิต', 'โรงงาน', '製造業'],
        followUps: {
          th: [
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce & ASEW 2025' },
            { q: 'contact', label: 'สอบถามข้อมูลเพิ่มเติม' },
          ],
          en: [
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce & ASEW 2025' },
            { q: 'contact', label: 'Inquire Now' },
          ],
          ja: [
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce・ASEW実績' },
            { q: 'contact', label: 'お問い合わせ' },
          ],
        },
        answer: {
          th: '<strong>โครงการภาครัฐ: JETRO Bangkok Manufacturing DX &amp; AI (2026 Series)</strong><br/>• จัดต่อเนื่อง <strong>3 ครั้งในปี 2026</strong> (กันยายน / ตุลาคม / ธันวาคม)<br/>• <strong>Vol. 2</strong>: วันอังคารที่ 20 ต.ค. 2026 ณ <strong>Glowfish PLAZA Sathorn</strong> มีบริษัทญี่ปุ่นร่วม Pitch <strong>11 บริษัท</strong><br/>• <strong>Vol. 3</strong>: วันที่ <strong>3 ธ.ค. 2026</strong> ณ Glowfish Sathorn<br/>• ขอบเขตงานของ ALT: Planning / Outreach / Matching / On-site delivery / Follow-up<br/>• เว็บไซต์โครงการ: <strong>jetro-dx.com</strong> · อีเมล: <strong>dx@alt-design.tech</strong>',
          en: '<strong>Public-Sector Project: JETRO Bangkok Manufacturing DX &amp; AI (2026 Series)</strong><br/>• <strong>03 Events</strong> in the 2026 series (September, October &amp; December)<br/>• <strong>Vol. 2</strong>: Tue 20 Oct 2026 at <strong>Glowfish PLAZA Sathorn</strong> with <strong>11 Japanese companies</strong> pitching<br/>• <strong>Vol. 3</strong>: <strong>03 Dec 2026</strong> at Glowfish Sathorn<br/>• Scope: Planning / Outreach / Matching / On-site delivery / Follow-up<br/>• Program info: <strong>jetro-dx.com</strong> · Contact: <strong>dx@alt-design.tech</strong>',
          ja: '<strong>公的機関プロジェクト：JETROバンコク「タイ製造業DX・AI」2026シリーズ</strong><br/>• 2026年 <strong>全3回</strong> 連続開催（9月・10月・12月）<br/>• <strong>Vol. 2</strong>：2026年10月20日（火）<strong>Glowfish PLAZA Sathorn</strong>にて日本企業<strong>11社</strong>がピッチ登壇<br/>• <strong>Vol. 3</strong>：2026年<strong>12月3日</strong>（Glowfish Sathorn）<br/>• 担当領域：企画 / アウトリーチ / マッチング / 現地運営 / フォローアップ<br/>• 詳細：<strong>jetro-dx.com</strong> / <strong>dx@alt-design.tech</strong>',
        },
      },
      {
        id: 'site2026',
        keywords: ['sync', 'site 2026', 'site2026', 'nikkei bp', 'fourdigit', 'nia', 'ambassador', 'ทูต', '26 june', 'มิถุนายน', '大使'],
        followUps: {
          th: [
            { q: 'jetro', label: 'โครงการ JETRO DX 2026' },
            { q: 'events', label: 'Techsauce & ASEW 2025' },
            { q: 'clients', label: 'รายชื่อลูกค้าทั้งหมด' },
          ],
          en: [
            { q: 'jetro', label: 'JETRO DX 2026' },
            { q: 'events', label: 'Techsauce & ASEW 2025' },
            { q: 'clients', label: 'All Clients' },
          ],
          ja: [
            { q: 'jetro', label: 'JETRO DX 2026' },
            { q: 'events', label: 'Techsauce・ASEW 2025' },
            { q: 'clients', label: 'クライアント一覧' },
          ],
        },
        answer: {
          th: '<strong>SYNC Design &amp; Innovation at SITE 2026</strong> (<em>Where design meets business.</em>)<br/>• จัดวันที่ <strong>26 มิถุนายน 2026 ณ กรุงเทพฯ</strong><br/>• แพลตฟอร์ม Co-creation เชื่อมผู้นำไทย–ญี่ปุ่นด้านธุรกิจ ดีไซน์ เทคโนโลยี และนวัตกรรม<br/>• พันธมิตรจัดงาน: <strong>NIKKEI BP</strong> (Host), <strong>FOURDIGIT</strong> (Co-host &amp; Planning/Production), <strong>NIA</strong> (Collaboration &amp; Co-host)<br/>• ไฮไลต์: งานเลี้ยงรับรอง ณ <strong>ทำเนียบเอกอัครราชทูตญี่ปุ่นประจำประเทศไทย</strong> และ Design Company Meetup',
          en: '<strong>SYNC Design &amp; Innovation at SITE 2026</strong> (<em>Where design meets business.</em>)<br/>• Date &amp; Location: <strong>26 June 2026 / Bangkok</strong><br/>• A co-creation platform bringing together Japanese and Thai leaders across business, design, technology, and innovation.<br/>• Partners: Host <strong>NIKKEI BP</strong> · Co-host &amp; Planning/Production <strong>FOURDIGIT</strong> · Collaboration &amp; Co-host <strong>NIA</strong><br/>• Included a reception at the <strong>Japanese Ambassador’s residence</strong> and a Design company meetup.',
          ja: '<strong>SYNC Design &amp; Innovation at SITE 2026</strong>（<em>Where design meets business.</em>）<br/>• 開催：<strong>2026年6月26日 / バンコク</strong><br/>• ビジネス・デザイン・テクノロジー・イノベーション分野の日タイリーダーが集う共創プラットフォーム<br/>• 体制：主催 <strong>NIKKEI BP</strong> / 共催・企画制作 <strong>FOURDIGIT</strong> / 連携・共催 <strong>NIA</strong><br/>• 在タイ日本国大使公邸でのレセプションやデザイン企業ミートアップも実施しました。',
        },
      },
      {
        id: 'events',
        keywords: ['techsauce', 'asew', 'sustainable energy', 'sushi pitch', 'pavilion', 'business tour', 'tour', 'mission', 'exhibition', 'event', 'งานแสดงสินค้า', 'บูธ', 'พาวิลเลียน', 'ดูงาน', '展示会', 'パビリオン', 'ツアー'],
        followUps: {
          th: [
            { q: 'jetro', label: 'JETRO DX & AI 2026' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'office', label: 'ใบอนุญาต TAT License' },
          ],
          en: [
            { q: 'jetro', label: 'JETRO DX & AI 2026' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'office', label: 'TAT Tourism License' },
          ],
          ja: [
            { q: 'jetro', label: 'JETRO DX・AI 2026' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'office', label: '旅行業ライセンス情報' },
          ],
        },
        answer: {
          th: '<strong>ผลงานงานแสดงสินค้าและคณะดูงานธุรกิจ (Exhibitions &amp; Missions)</strong>:<br/>• <strong>Techsauce Global Summit 2025</strong> (<strong>13 Startups</strong> · Tokyo / Fukuoka / JETRO) — Japan Pavilion &amp; Sushi Pitch<br/>• <strong>Asia Sustainable Energy Week 2025</strong> (<strong>9 Exhibitors</strong> · JETRO Bangkok) — Japan Pavilion<br/>• <strong>Japan Business Tour</strong> (JETRO Bangkok) — พาบริษัทและสตาร์ทอัพไทยดูงานองค์กรญี่ปุ่นด้าน Decarbonization <em>(มีใบอนุญาต TAT License No. 11/14322)</em>',
          en: '<strong>Selected Exhibitions &amp; Business Missions</strong>:<br/>• <strong>Techsauce Global Summit 2025</strong> (<strong>13 Startups</strong> · Tokyo / Fukuoka / JETRO) — Japan Pavilion &amp; Sushi Pitch<br/>• <strong>Asia Sustainable Energy Week 2025</strong> (<strong>09 Exhibitors</strong> · JETRO Bangkok) — Japan Pavilion<br/>• <strong>Japan Business Tour</strong> (JETRO Bangkok) — Japan corporate visits &amp; decarbonization B2B matching <em>(Licensed: TAT No. 11/14322)</em>',
          ja: '<strong>主な展示会・ビジネスミッション実績</strong>：<br/>• <strong>Techsauce Global Summit 2025</strong>（<strong>13社</strong>・東京都 / 福岡市 / JETRO）— ジャパンパビリオン＆Sushi Pitch<br/>• <strong>Asia Sustainable Energy Week 2025</strong>（<strong>9社</strong>・JETROバンコク）— ジャパンパビリオン<br/>• <strong>Japan Business Tour</strong>（JETROバンコク）— 日本企業視察＆脱炭素マッチング<em>（TAT License No. 11/14322取得）</em>',
        },
      },
      {
        id: 'clients',
        keywords: ['client', 'track record', 'brand', 'work', 'portfolio', 'ลูกค้า', 'ผลงาน', 'แบรนด์', 'เคยทำกับ', 'sansan', 'zeroboard', 'studist', 'smbc', 'caltex', 'nikkei', 'orix', 'pola', 'hakuhodo', 'deloitte', 'クライアント', '導入企業', '実績'],
        followUps: {
          th: [
            { q: 'jetro', label: 'โครงการ JETRO DX' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce & ASEW' },
          ],
          en: [
            { q: 'jetro', label: 'JETRO DX 2026' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce & ASEW' },
          ],
          ja: [
            { q: 'jetro', label: 'JETRO DX 2026' },
            { q: 'site2026', label: 'SYNC at SITE 2026' },
            { q: 'events', label: 'Techsauce・ASEW' },
          ],
        },
        answer: {
          th: '<strong>ผลงานและรายชื่อลูกค้า (Selected Track Record &amp; Group Experience)</strong>:<br/>🇹🇭 <strong>Thailand Clients</strong>: JETRO Bangkok, Tokyo Metropolitan Gov., Fukuoka City, Embassy of Japan in Thailand, Sansan Global, Zeroboard, Studist / Teachme Biz, SMBC Bangkok, Caltex Thailand, Belix Dental Clinic<br/>🇯🇵 <strong>Group Experience (Japan)</strong>: Nikkei Inc., ORIX, POLA, Asahi Broadcasting TV, JINS, Hakuhodo Products, Deloitte Tohmatsu Venture Support, Infomart, Nagase &amp; Co. ฯลฯ',
          en: '<strong>Selected Track Record &amp; Group Experience</strong>:<br/>🇹🇭 <strong>Thailand Clients</strong>: JETRO Bangkok, Tokyo Metropolitan Gov., Fukuoka City, Embassy of Japan in Thailand, Sansan Global, Zeroboard, Studist / Teachme Biz, SMBC Bangkok, Caltex Thailand, Belix Dental Clinic<br/>🇯🇵 <strong>Group Experience (Japan)</strong>: Nikkei Inc., ORIX, POLA, Asahi Broadcasting TV, JINS, Hakuhodo Products, Deloitte Tohmatsu Venture Support, Infomart, Nagase &amp; Co.',
          ja: '<strong>主な取引先・グループ実績</strong>：<br/>🇹🇭 <strong>タイ主要クライアント</strong>：JETROバンコク、東京都、福岡市、在タイ日本国大使館、Sansan Global、Zeroboard、Studist / Teachme Biz、SMBCバンコク、Caltex Thailand<br/>🇯🇵 <strong>日本グループ実績</strong>：日本経済新聞社、オリックス、ポーラ、朝日放送テレビ、JINS、博報堂プロダクツ、デロイトトーマツベンチャーサポート、インフォマート、長瀬産業 他',
        },
      },
      {
        id: 'team',
        keywords: ['ceo', 'founder', 'nobuto', 'hiroyuki', 'parin', 'sarasin', 'chinnatip', 'picco', 'phornprapha', 'nares', 'damrongchai', 'tcels', 'partner', 'advisor', 'team', 'leadership', 'ผู้ก่อตั้ง', 'ผู้บริหาร', 'พาร์ตเนอร์', 'ทีมงาน', 'ที่ปรึกษา', '代表', '信藤', '延藤', 'パートナー', 'チーム'],
        followUps: {
          th: [
            { q: 'about', label: '450+ โปรเจกต์ / 20+ ปี' },
            { q: 'office', label: 'ข้อมูลบริษัท' },
            { q: 'contact', label: 'ติดต่อทีมงาน' },
          ],
          en: [
            { q: 'about', label: '450+ Projects / 20+ Yrs' },
            { q: 'office', label: 'Corporate Info' },
            { q: 'contact', label: 'Contact Team' },
          ],
          ja: [
            { q: 'about', label: '450+件 / 20年以上' },
            { q: 'office', label: '会社概要' },
            { q: 'contact', label: 'お問い合わせ' },
          ],
        },
        answer: {
          th: '<strong>ผู้ก่อตั้งและทีมพันธมิตรเชิงกลยุทธ์</strong>:<br/>• <strong>Hiroyuki Nobuto, Ph.D.</strong> (Founder &amp; CEO)<br/>• <strong>Parin Sarasin</strong> (Strategic Partner, <em>Glowfish</em>)<br/>• <strong>Chinnatip Phornprapha (Picco)</strong> (Strategic Partner, <em>Siam Kokopelli</em>)<br/>• <strong>Dr. Nares Damrongchai</strong> (Strategic Advisor, <em>Former CEO, TCELS</em>)',
          en: '<strong>Founder, Strategic Partners &amp; Advisor</strong>:<br/>• <strong>Hiroyuki Nobuto, Ph.D.</strong> (Founder &amp; CEO)<br/>• <strong>Parin Sarasin</strong> (Strategic Partner, <em>Glowfish</em>)<br/>• <strong>Chinnatip Phornprapha (Picco)</strong> (Strategic Partner, <em>Siam Kokopelli</em>)<br/>• <strong>Dr. Nares Damrongchai</strong> (Strategic Advisor, <em>Former CEO, TCELS</em>)',
          ja: '<strong>代表・戦略パートナー・アドバイザー</strong>：<br/>• <strong>Hiroyuki Nobuto, Ph.D.</strong>（Founder &amp; CEO）<br/>• <strong>Parin Sarasin</strong>（Strategic Partner / <em>Glowfish</em>）<br/>• <strong>Chinnatip Phornprapha (Picco)</strong>（Strategic Partner / <em>Siam Kokopelli</em>）<br/>• <strong>Dr. Nares Damrongchai</strong>（Strategic Advisor / <em>元TCELS CEO</em>）',
        },
      },
      {
        id: 'office',
        keywords: ['office', 'corporate', 'address', 'location', 'capital', 'tax', 'license', 'tat', 'founded', 'incorporat', 'din daeng', 'bangkok', 'tokyo', 'สำนักงาน', 'บริษัท', 'ที่อยู่', 'ทุนจดทะเบียน', 'เลขผู้เสียภาษี', 'ใบอนุญาต', 'ก่อตั้ง', 'ดินแดง', 'กรุงเทพ', 'โตเกียว', '会社概要', '所在地', '資本金', '東京', 'バンコク'],
        followUps: {
          th: [
            { q: 'team', label: 'ผู้ก่อตั้ง & พาร์ตเนอร์' },
            { q: 'service', label: '6 บริการหลัก' },
            { q: 'contact', label: 'ติดต่อทีมงาน' },
          ],
          en: [
            { q: 'team', label: 'Founder & Partners' },
            { q: 'service', label: 'Six Capabilities' },
            { q: 'contact', label: 'Contact ALT' },
          ],
          ja: [
            { q: 'team', label: '代表・パートナー' },
            { q: 'service', label: '6つの提供領域' },
            { q: 'contact', label: 'お問い合わせ' },
          ],
        },
        answer: {
          th: '<strong>ข้อมูลบริษัทอย่างเป็นทางการ (Corporate Information)</strong>:<br/>🇹🇭 <strong>ALT DESIGN OFFICE Co., Ltd.</strong> (Head Office)<br/>• ที่อยู่: <strong>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</strong><br/>• ทุนจดทะเบียน: <strong>THB 2,000,000</strong> · TAT License: <strong>11/14322</strong><br/>• โทร: <strong>+66 (0)2 063 8145</strong> · อีเมล: <strong>contact@alt-design.tech</strong><br/>🇯🇵 <strong>Japan Affiliate</strong>: <strong>Alt Design Office, Inc.</strong> (〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階)',
          en: '<strong>Official Corporate Information</strong>:<br/>🇹🇭 <strong>ALT DESIGN OFFICE Co., Ltd.</strong> (Head Office)<br/>• Address: <strong>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</strong><br/>• Capital: <strong>THB 2,000,000</strong> · TAT License: <strong>11/14322</strong><br/>• Phone: <strong>+66 (0)2 063 8145</strong> · Email: <strong>contact@alt-design.tech</strong><br/>🇯🇵 <strong>Japan Affiliate</strong>: <strong>Alt Design Office, Inc.</strong> (Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo)',
          ja: '<strong>会社概要（Corporate Information）</strong>：<br/>🇹🇭 <strong>ALT DESIGN OFFICE Co., Ltd.</strong>（バンコク本社）<br/>• 所在地：<strong>8 Soi Pen Lea Peaun, Din Daeng, Bangkok 10400, Thailand</strong><br/>• 資本金：<strong>THB 2,000,000</strong> / TAT License：<strong>11/14322</strong><br/>• TEL：<strong>+66 (0)2 063 8145</strong> / Mail：<strong>contact@alt-design.tech</strong><br/>🇯🇵 <strong>日本関連法人</strong>：<strong>Alt Design Office, Inc.</strong>（〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階）',
        },
      },
      {
        id: 'contact',
        keywords: ['contact', 'email', 'phone', 'tel', 'call', 'price', 'cost', 'quote', 'budget', 'consult', 'ติดต่อ', 'เบอร์', 'โทร', 'อีเมล', 'ปรึกษา', 'ราคา', 'ค่าใช้จ่าย', 'ใบเสนอราคา', '問い合わせ', '連絡', '電話', 'メール', '費用', '見積', '相談'],
        followUps: {
          th: [
            { q: 'service', label: 'ดู 6 บริการหลัก' },
            { q: 'office', label: 'ที่อยู่สำนักงาน' },
          ],
          en: [
            { q: 'service', label: 'View Six Capabilities' },
            { q: 'office', label: 'Office Address' },
          ],
          ja: [
            { q: 'service', label: '6つの提供領域' },
            { q: 'office', label: '会社概要・所在地' },
          ],
        },
        answer: {
          th: 'สามารถติดต่อหรือนัดปรึกษาเบื้องต้นกับทีม <strong>ALT DESIGN OFFICE</strong> ได้ที่:<br/>• อีเมล: <strong>contact@alt-design.tech</strong><br/>• โทรศัพท์: <strong>+66 (0)2 063 8145</strong><br/>ทีมงานกรุงเทพฯ/โตเกียวจะติดต่อกลับภายใน 1 วันทำการครับ',
          en: 'Reach the <strong>ALT DESIGN OFFICE</strong> team directly:<br/>• Email: <strong>contact@alt-design.tech</strong><br/>• Phone: <strong>+66 (0)2 063 8145</strong><br/>Our Bangkok/Tokyo team responds within 1 business day.',
          ja: '<strong>ALT DESIGN OFFICE</strong>へのお問い合わせ・無料相談はこちら：<br/>• メール：<strong>contact@alt-design.tech</strong><br/>• 電話：<strong>+66 (0)2 063 8145</strong><br/>バンコク・東京拠点の担当者より1営業日以内にご連絡いたします。',
        },
        withContactBtn: true,
      },
    ];

    const renderFollowUpChips = (chips) => {
      if (!chatChips || !chips || !chips.length) return;
      chatChips.innerHTML = chips
        .map((c) => `<button type="button" class="chat-chip" data-q="${c.q}">${c.label}</button>`)
        .join('');
      chatChips.querySelectorAll('.chat-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          sendUserQuery(chip.textContent, chip.dataset.q);
        });
      });
    };

    const getBotReply = (text, keyOverride = null) => {
      const lang = detectChatLang(text);
      const q = (keyOverride || text).toLowerCase().trim();

      const direct = pdfKnowledgeBase.find((item) => item.id === q);
      if (direct) {
        const html = direct.answer[lang] + (direct.withContactBtn ? contactBtnHtml(lang) : '');
        return { html, followUps: direct.followUps[lang] };
      }

      const greetingItem = pdfKnowledgeBase[0];
      if (greetingItem.exact.some((g) => q === g || q.startsWith(g + ' '))) {
        return { html: greetingItem.answer[lang], followUps: greetingItem.followUps[lang] };
      }

      const scored = pdfKnowledgeBase
        .filter((item) => item.id !== 'greeting')
        .map((item) => {
          let score = 0;
          item.keywords.forEach((kw) => {
            if (q.includes(kw)) score += kw.length >= 6 ? 3 : 2;
          });
          return { item, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score);

      if (scored.length > 0) {
        const top = scored[0].item;
        let html = top.answer[lang];
        if (scored.length > 1 && scored[1].score >= 2 && scored[1].item.id !== top.id) {
          html += '<hr style="border:none;border-top:1px solid rgba(17,17,17,0.1);margin:10px 0;"/>' + scored[1].item.answer[lang];
        }
        if (top.withContactBtn || (scored[1] && scored[1].item.withContactBtn)) {
          html += contactBtnHtml(lang);
        }
        return { html, followUps: top.followUps[lang] };
      }

      const fallback = {
        th: 'ขออภัยครับ ผมยังไม่พบข้อมูลที่ตรงกับคำถามนี้โดยตรง ลองถามเกี่ยวกับ <strong>6 บริการหลัก</strong>, <strong>Market Entry 4 ขั้นตอน</strong>, <strong>ลูกค้าในไทย/ญี่ปุ่น</strong>, <strong>JETRO DX 2026</strong>, <strong>SITE 2026</strong>, <strong>Techsauce</strong>, <strong>ผู้บริหาร</strong> หรือ <strong>ข้อมูลบริษัท</strong> ได้เลยครับ' + contactBtnHtml('th'),
        en: 'I couldn’t find an exact match for that question. Try asking about our <strong>Six Capabilities</strong>, <strong>4-Step Market Entry</strong>, <strong>Clients</strong>, <strong>JETRO DX 2026</strong>, <strong>SITE 2026</strong>, <strong>Techsauce 2025</strong>, <strong>Founder &amp; Partners</strong>, or <strong>Corporate Info</strong>:' + contactBtnHtml('en'),
        ja: '該当する情報を特定できませんでした。<strong>6つの提供領域</strong>、<strong>Market Entry 4ステップ</strong>、<strong>実績・クライアント</strong>、<strong>JETRO DX 2026</strong>、<strong>SITE 2026</strong>、<strong>Techsauce</strong>、<strong>代表・パートナー</strong>、<strong>会社概要</strong>などについてお尋ねください。' + contactBtnHtml('ja'),
      };
      return { html: fallback[lang], followUps: greetingItem.followUps[lang] };
    };

    const sendUserQuery = (displayText, keyOverride = null) => {
      const trimmed = displayText.trim();
      if (!trimmed) return;
      appendMessage(trimmed, 'user');

      const typingEl = document.createElement('div');
      typingEl.className = 'chat-msg bot';
      typingEl.innerHTML = '<div class="chat-typing"><span></span><span></span><span></span></div>';
      chatMessages.appendChild(typingEl);
      chatMessages.scrollTop = chatMessages.scrollHeight;

      window.setTimeout(() => {
        typingEl.remove();
        const reply = getBotReply(trimmed, keyOverride);
        appendMessage(reply.html, 'bot');
        renderFollowUpChips(reply.followUps);
      }, 420);
    };

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = chatInput.value;
      chatInput.value = '';
      sendUserQuery(val);
    });

    chatChips?.querySelectorAll('.chat-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        sendUserQuery(chip.textContent, chip.dataset.q);
      });
    });

    // Auto-invert AI Chatbot FAB to white when overlapping dark sections (Hero, Contact, Footer)
    const darkSections = Array.from(document.querySelectorAll('.hv2-hero, .hv2-contact, .hv2-footer'));
    let fabTicking = false;
    const updateFabTheme = () => {
      fabTicking = false;
      const rect = chatFab.getBoundingClientRect();
      const cy = rect.top + rect.height * 0.5;
      const onDark = darkSections.some((sec) => {
        const sr = sec.getBoundingClientRect();
        return cy >= sr.top && cy <= sr.bottom;
      });
      chatFab.classList.toggle('is-on-dark', onDark);
    };
    const scheduleFabTheme = () => {
      if (!fabTicking) {
        fabTicking = true;
        requestAnimationFrame(updateFabTheme);
      }
    };
    updateFabTheme();
    window.addEventListener('scroll', scheduleFabTheme, { passive: true });
    window.addEventListener('resize', scheduleFabTheme, { passive: true });
  }

  /* ---------- Floating Back-to-Top Button ---------- */
  if (!document.getElementById('altBackToTop')) {
    const btt = document.createElement('button');
    btt.type = 'button';
    btt.id = 'altBackToTop';
    btt.className = 'alt-back-to-top';
    btt.setAttribute('aria-label', 'Back to top');
    btt.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    document.body.appendChild(btt);

    const toggleBtt = () => {
      btt.classList.toggle('is-visible', window.scrollY > 320);
    };
    toggleBtt();
    window.addEventListener('scroll', toggleBtt, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Footer Page Top Button ---------- */
  document.querySelectorAll('.alt-ft-pagetop').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  applyLanguage(currentLang);
})();

/* phones: scale the desktop-width process grid to the screen (see home-v2.css) */
(() => {
  const grid = document.querySelector('#market-entry .hv2-v1-steps-grid');
  if (!grid || !grid.parentElement) return;
  const fit = () => {
    const box = grid.parentElement;
    const cs = getComputedStyle(box);
    const width = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (width > 0) grid.style.setProperty('--pz', String(width / 440));
  };
  fit();
  window.addEventListener('resize', fit);
})();


/* phones: draw the three partner cards as one SVG picture (diagonal steps) */
(() => {
  const stairs = document.querySelector('#partners-advisor .hv2-pa-staircase');
  if (!stairs) return;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 360, CW = 184, CH = 236, GAP = 22, XS = [4, 76, 148];
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'pa-svg');
  svg.setAttribute('role', 'img');
  stairs.after(svg);

  const add = (parent, tag, attrs, text) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (text !== undefined) el.textContent = text;
    parent.appendChild(el);
    return el;
  };
  const read = (card, sel) => (card.querySelector(sel)?.textContent || '').trim();

  const draw = () => {
    const cards = Array.from(stairs.querySelectorAll('.hv2-pa-card'));
    const H = cards.length * CH + (cards.length - 1) * GAP;
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const defs = add(svg, 'defs', {});
    const grad = add(defs, 'linearGradient', { id: 'pa-shade', x1: 0, y1: 0, x2: 0, y2: 1 });
    add(grad, 'stop', { offset: '0.45', 'stop-color': '#18150a', 'stop-opacity': '0' });
    add(grad, 'stop', { offset: '1', 'stop-color': '#262008', 'stop-opacity': '0.9' });

    const labels = [];
    cards.forEach((card, i) => {
      const x = XS[i % XS.length];
      const y = i * (CH + GAP);
      const name = read(card, '.hv2-pa-name');
      const role = read(card, '.hv2-pa-role');
      const side = read(card, '.hv2-pa-vertical');
      const clip = add(defs, 'clipPath', { id: `pa-clip-${i}` });
      add(clip, 'rect', { x, y, width: CW, height: CH, rx: 14 });

      const g = add(svg, 'g', { 'clip-path': `url(#pa-clip-${i})` });
      add(g, 'image', { href: card.querySelector('img').getAttribute('src'), x, y, width: CW, height: CH, preserveAspectRatio: 'xMidYMin slice' });
      add(g, 'rect', { x, y, width: CW, height: CH, fill: 'url(#pa-shade)' });
      /* role splits at the divider, long names at the last space; stacked from the bottom */
      const cut = name.lastIndexOf(' ');
      const nameLines = name.length > 15 && cut > 0 ? [name.slice(0, cut), name.slice(cut + 1)] : [name];
      const roleLines = role.split(/\s*[｜|]\s*/);
      let base = y + CH - 10;
      nameLines.slice().reverse().forEach((line) => {
        labels.push(add(g, 'text', { x: x + 12, y: base, fill: '#ffffff', 'font-size': 14, 'font-weight': 800 }, line));
        base -= 17;
      });
      roleLines.slice().reverse().forEach((line) => {
        labels.push(add(g, 'text', { x: x + 12, y: base, fill: '#ffffff', 'font-size': 10.5, 'font-weight': 500 }, line));
        base -= 14;
      });

      const vertical = add(svg, 'text', { x: x + CW + 13, y: y + 4, fill: '#3a3935', 'font-size': 11, 'letter-spacing': '0.1em' }, side);
      vertical.style.writingMode = 'vertical-rl';
      vertical.style.textOrientation = (document.documentElement.lang || 'ja') === 'ja' ? 'upright' : 'mixed';
    });
    svg.setAttribute('aria-label', cards.map((c) => `${read(c, '.hv2-pa-name')} — ${read(c, '.hv2-pa-role')}`).join(', '));

    /* squeeze any caption that is wider than its card */
    requestAnimationFrame(() => labels.forEach((t) => {
      if (t.getComputedTextLength() > CW - 22) {
        t.setAttribute('textLength', CW - 22);
        t.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
    }));
  };

  draw();
  new MutationObserver(draw).observe(stairs, { subtree: true, childList: true, characterData: true });
  window.addEventListener('resize', draw);
})();

/* phones: endless service carousel with dots */
(() => {
  const track = document.querySelector('#service .hv2-service-grid');
  if (!track) return;
  const cards = Array.from(track.querySelectorAll('.hv2-service-card'));
  const n = cards.length;
  if (n < 3) return;

  /* two copies on each side, so the last service peeks in before the first */
  const copy = (card) => {
    const c = card.cloneNode(true);
    c.classList.remove('hv2-reveal');
    c.classList.add('srv-clone');
    c.setAttribute('aria-hidden', 'true');
    c.setAttribute('tabindex', '-1');
    return c;
  };
  const head = cards.slice(-2).map(copy);
  const tail = cards.slice(0, 2).map(copy);
  head.forEach((c) => track.insertBefore(c, cards[0]));
  tail.forEach((c) => track.appendChild(c));
  const all = [...head, ...cards, ...tail];

  const dots = document.createElement('div');
  dots.className = 'srv-dots';
  track.after(dots);

  const phone = () => window.matchMedia('(max-width: 768px)').matches;
  const offset = (card) => {
    const c = card.getBoundingClientRect();
    const t = track.getBoundingClientRect();
    return c.left + c.width / 2 - (t.left + t.width / 2);
  };
  const nearest = () => {
    const d = all.map((card) => Math.abs(offset(card)));
    return d.indexOf(Math.min(...d));
  };
  const real = (i) => (i - head.length + n) % n;
  let current = 0;

  const buttons = cards.map((card, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Service ${i + 1}`);
    b.addEventListener('click', () => track.scrollBy({ left: offset(card), behavior: 'smooth' }));
    dots.appendChild(b);
    return b;
  });
  const mark = () => {
    current = real(nearest());
    buttons.forEach((b, i) => b.classList.toggle('is-active', i === current));
  };
  const jump = (card) => { track.scrollLeft += offset(card); };

  /* once the swipe settles on a copy, move silently to the original */
  let timer;
  let touching = false;
  const settle = () => {
    if (touching || !phone()) return;
    const i = nearest();
    if (all[i].classList.contains('srv-clone')) jump(cards[real(i)]);
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(settle, 140); };
  track.addEventListener('scroll', () => { requestAnimationFrame(mark); later(); }, { passive: true });
  track.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach((type) =>
    track.addEventListener(type, () => { touching = false; later(); }, { passive: true }));

  /* start on service 01; re-centre only when the width changes */
  let width = 0;
  const place = () => {
    if (!phone() || window.innerWidth === width) return;
    width = window.innerWidth;
    jump(cards[current]);
    mark();
  };
  window.addEventListener('resize', place);
  window.addEventListener('load', () => { width = 0; place(); });
  place();
})();

/* ---------- HOME V3: service list highlight + voice slider ---------- */
(() => {
  const rows = Array.from(document.querySelectorAll('.h3-svc-row'));
  const visual = document.querySelector('.h3-svc-visual');
  const photos = visual ? Array.from(visual.querySelectorAll('img')) : [];
  const phone = window.matchMedia('(max-width: 768px)');
  // Accordion: opens on click, or when a mouse rests on an item; one item at a time. The picture follows the open item.
  const open = (row) => {
    rows.forEach((r) => {
      const on = r === row;
      r.classList.toggle('is-active', on);
      r.querySelector('.h3-svc-head').setAttribute('aria-expanded', String(on));
    });
    if (row) photos.forEach((p, i) => p.classList.toggle('is-on', i === rows.indexOf(row)));
  };
  let timer = 0;
  let byMouse = null; // item the mouse has just opened: the first click keeps it open, the next one closes it
  rows.forEach((r) => {
    r.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || phone.matches) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (r.classList.contains('is-active')) return;
        open(r);
        byMouse = r;
      }, 150);
    });
    r.addEventListener('pointerleave', () => {
      clearTimeout(timer);
      byMouse = null;
    });
    r.querySelector('.h3-svc-head').addEventListener('click', () => {
      clearTimeout(timer);
      const isOpen = r.classList.contains('is-active');
      const keep = byMouse === r;
      byMouse = null;
      // on phones one item always stays open, so the page keeps its height
      if (isOpen && (phone.matches || keep)) return;
      open(isOpen ? null : r);
    });
  });
  // Phones: every description gets the height of the tallest one, so switching items never moves the page
  const list = document.querySelector('.h3-svc-list');
  const texts = Array.from(document.querySelectorAll('.h3-svc-desc'));
  const fit = () => {
    if (!list) return;
    list.style.removeProperty('--svc-desc-h');
    if (phone.matches) list.style.setProperty('--svc-desc-h', `${Math.max(...texts.map((t) => t.offsetHeight))}px`);
  };
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  new MutationObserver(() => requestAnimationFrame(fit)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const stage = document.querySelector('.h3-voice-stage');
  if (!stage) return;
  const slides = Array.from(stage.querySelectorAll('.h3-slide'));
  let at = 0;
  const go = (step) => {
    at = (at + step + slides.length) % slides.length;
    stage.dataset.theme = slides[at].dataset.theme || 'yellow';
    slides.forEach((s, i) => {
      const on = i === at;
      s.classList.toggle('is-active', on);
      s.toggleAttribute('inert', !on);
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
    });
  };
  stage.querySelector('.is-prev').addEventListener('click', () => go(-1));
  stage.querySelector('.is-next').addEventListener('click', () => go(1));
  let x0 = null;
  let y0 = 0;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchcancel', () => { x0 = null; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* ---------- WORK lead card: before / after divider ---------- */
(() => {
  const box = document.querySelector('.h3-cmp');
  if (!box) return;
  const range = box.querySelector('.h3-cmp-range');
  const [tagL, tagR] = box.querySelectorAll('.h3-cmp-tag');
  let dragging = false;
  // a label shows only while its own picture is behind it
  const tags = () => {
    const x = (box.clientWidth * range.value) / 100;
    tagL.classList.toggle('is-off', x < tagL.offsetLeft + tagL.offsetWidth);
    tagR.classList.toggle('is-off', x > tagR.offsetLeft);
  };
  const set = (v) => {
    const n = Math.min(100, Math.max(0, v));
    range.value = n;
    box.style.setProperty('--pos', n + '%');
    tags();
  };
  const move = (e) => {
    const r = box.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  box.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    dragging = true;
    box.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') move(e);
  });
  box.addEventListener('pointermove', (e) => { if (dragging) move(e); });
  ['pointerup', 'pointercancel'].forEach((n) => box.addEventListener(n, () => { dragging = false; }));
  range.addEventListener('input', () => set(+range.value));
  if ('ResizeObserver' in window) [box, tagL, tagR].forEach((el) => new ResizeObserver(tags).observe(el));
})();

// Hide the floating buttons (chat, back to top) while they would cover a button: SERVICE at every width.
// On phones they look after every button and arrow of the page, and each one steps aside on its own.
(() => {
  const buttons = Array.from(document.querySelectorAll('main .hv2-dark-pill, .h3-vnav.is-next, .h3-svc-icon, .h3-work-cap .h3-ring, .h3-res-arrow'));
  const service = Array.from(document.querySelectorAll('.h3-service .hv2-dark-pill'));
  if (!buttons.length) return;
  const phone = window.matchMedia('(max-width: 860px)');
  let queued = false;
  const check = () => {
    queued = false;
    const hint = document.getElementById('altChatHint');
    const floats = [document.getElementById('altChatFab'), document.querySelector('.alt-back-to-top'), hint && hint.classList.contains('is-shown') ? hint : null].filter(Boolean);
    const small = phone.matches;
    const gap = small ? 4 : 8;
    const boxes = (small ? buttons : service).map((el) => el.getBoundingClientRect());
    const panel = document.getElementById('altChatPanel');
    const open = small && panel && panel.classList.contains('open');
    const hits = floats.map((el) => {
      const f = el.getBoundingClientRect();
      return !open && boxes.some((a) => a.left < f.right + gap && a.right > f.left - gap && a.top < f.bottom + gap && a.bottom > f.top - gap);
    });
    floats.forEach((el, i) => el.classList.toggle('is-away', small && (hits[i] || (el === hint && hits[0]))));
    document.body.classList.toggle('is-voice-btn', !small && hits.includes(true));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  const list = document.querySelector('.h3-svc-list');
  if (list && 'ResizeObserver' in window) new ResizeObserver(queue).observe(list);
  check();
})();

// Speech bubble beside the chat button: appears once after the first screen, then hides by itself
// (8 seconds; on phones 4 seconds and only once per visit), leaving just the chat icon
(() => {
  const hint = document.getElementById('altChatHint');
  const fab = document.getElementById('altChatFab');
  if (!hint || !fab) return;
  const phone = window.matchMedia('(max-width: 768px)');
  const KEY = 'alt_chat_hint_seen';
  let done = false;
  try { done = phone.matches && sessionStorage.getItem(KEY) === '1'; } catch (e) { /* storage blocked */ }
  const show = (on) => {
    hint.classList.toggle('is-shown', on);
    hint.tabIndex = on ? 0 : -1;
  };
  const onScroll = () => {
    if (done || window.scrollY < window.innerHeight * 0.6) return;
    done = true;
    window.removeEventListener('scroll', onScroll);
    show(true);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* storage blocked */ }
    // on phones, time spent hidden behind the "step aside" rule does not count
    let left = phone.matches ? 4000 : 8000;
    const timer = window.setInterval(() => {
      if (!hint.classList.contains('is-away')) left -= 250;
      if (left <= 0) { window.clearInterval(timer); show(false); }
    }, 250);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  hint.addEventListener('click', () => { fab.click(); fab.focus(); });
  fab.addEventListener('click', () => { done = true; show(false); });
  onScroll();
})();

// Client logos on phones: 3 columns x 2 rows that drift slowly to the left and can be swiped
(() => {
  const strip = document.querySelector('.hv2-partners-strip');
  const track = strip && strip.querySelector('.hv2-partners-track');
  if (!track) return;
  const phone = window.matchMedia('(max-width: 768px)');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const SPEED = 18; // px per second
  let clones = [];
  let x = 0;
  let loop = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let drag = null;
  let glide = 0;
  let holdUntil = 0;

  const measure = () => { loop = track.scrollWidth / 2; };
  const place = () => {
    if (!loop) return;
    x = ((x % loop) + loop) % loop;
    track.style.setProperty('transform', `translate3d(${-x}px, 0, 0)`, 'important');
  };
  const tick = (now) => {
    const dt = Math.min(now - last, 64) / 1000;
    last = now;
    if (!drag) {
      if (Math.abs(glide) > 8) { x += glide * dt; glide *= Math.pow(0.03, dt); }
      else if (!still.matches && now > holdUntil) x += SPEED * dt;
      place();
    }
    frame = requestAnimationFrame(tick);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (clones.length && visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };
  const setup = () => {
    if (phone.matches && !clones.length) {
      track.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; img.draggable = false; img.classList.add('hv2-logo-img'); });
      clones = [...track.children].map((chip) => {
        const copy = chip.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelector('img').alt = '';
        return copy;
      });
      track.append(...clones);
      strip.classList.add('is-marquee');
      measure();
      place();
    } else if (!phone.matches && clones.length) {
      clones.forEach((copy) => copy.remove());
      clones = [];
      strip.classList.remove('is-marquee');
      track.style.removeProperty('transform');
    }
    run();
  };

  strip.addEventListener('pointerdown', (e) => {
    if (!clones.length) return;
    drag = { id: e.pointerId, at: e.clientX, time: e.timeStamp };
    glide = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.at - e.clientX;
    const ms = Math.max(e.timeStamp - drag.time, 1);
    x += moved;
    glide = Math.max(-900, Math.min(900, 0.6 * (moved / ms) * 1000 + 0.4 * glide));
    drag.at = e.clientX;
    drag.time = e.timeStamp;
    place();
  });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.timeStamp - drag.time > 90 || still.matches) glide = 0;
    drag = null;
    holdUntil = performance.now() + 1500;
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(strip);
  document.addEventListener('visibilitychange', run);
  window.addEventListener('resize', () => { if (clones.length) { measure(); place(); } });
  phone.addEventListener('change', setup);
  setup();
})();

// End of the page (CONTACT panel and footer): the floating buttons (chat, back to top) go away and stay away
(() => {
  const end = document.querySelector('.h3-contact') || document.querySelector('.alt-footer');
  if (!end) return;
  let queued = false;
  const check = () => {
    queued = false;
    const top = end.getBoundingClientRect().top;
    document.body.classList.toggle('is-at-footer', top < window.innerHeight);
    document.body.classList.toggle('is-nav-away', top < 80); // the panel has reached the menu bar
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  check();
})();
