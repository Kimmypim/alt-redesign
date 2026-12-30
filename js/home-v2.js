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
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_works: '制作実績',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_company: '会社概要',
      nav_about: '私たちについて',
      nav_message: '代表ご挨拶',
      nav_members: 'コアメンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      hero_kicker: '<span class="tl-d">東京・バンコク 事業デザイン事務所</span><span class="tl-m">東京 × バンコク 日タイ事業デザイン</span>',
      hero_tagline: '<span class="tl-d"><span class="is-big">日本</span><span class="hv2-hero-x">✕</span><span class="is-big">タイ</span> つなぐ、越境ビジネスパートナー。</span><span class="tl-m">日本とタイをつなぐ、越境ビジネスパートナー。</span>',
      about_title: 'ビジネス戦略と<br />現地での実行力を<br />直結させるパートナー',
      about_p1: 'ALT DESIGN OFFICE Co., Ltd.（バンコク本社）および日本法人Alt Design Office, Inc.（東京）の2拠点を軸に、企業や公的機関の新規市場参入、パートナーシップ構築、成長プロジェクトの現地実行を一貫して支援しています。',
      about_p2: 'グループ累計450件以上のプロジェクト実績と、代表・信藤の2004年以降20年以上にわたるタイでの実務・研究経験を基盤に、ビジネスコンサルティングから事業開発、デザイン、AI・テクノロジー、展示会運営まで統合的に実行します。',
      about_btn_1: '私たちについて',
      about_btn_2: '会社概要・拠点を見る',
      proof_1: 'グループ累計プロジェクト実績',
      proof_2: '2004年以降のタイ実務・研究経験（年）',
      proof_3: 'バンコク主導・東京連携の2拠点体制',
      service_lead: '6つの専門領域を統合したアプローチ。<br />タイと日本における市場理解から現地実行まで一貫してご支援します。',
      srv_1_t: 'ビジネスコンサルティング',
      srv_1_d: '市場調査、フィージビリティスタディ、市場参入戦略の策定、および専門家との連携調整を支援します。',
      srv_2_t: '事業開発・販路開拓',
      srv_2_d: '現地パートナー探索、アウトリーチ、B2B商談アレンジから継続的な市場開拓まで伴走します。',
      srv_3_t: 'デザイン・マーケティング',
      srv_3_d: 'ブランド戦略、ウェブサイト制作、ローカライズ、リード獲得施策、コミュニケーション設計を提供します。',
      srv_4_t: 'テクノロジー・AI活用',
      srv_4_d: 'デジタルトランスフォーメーション（DX）、AI活用ワークフロー、業務自動化、システム構築を推進します。',
      srv_5_t: '展示会・イベント企画運営',
      srv_5_d: 'パビリオン、カンファレンス、ビジネスミッション、イベント制作およびビジネスマッチングを統括します。',
      srv_6_t: 'リサーチ・産官学連携',
      srv_6_d: '産業リサーチ、大学・研究機関との学術連携、イノベーションエコシステム構築を支援します。',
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
      works_all_alt: '実績一覧',
      wa_1_t: 'Sansan Global 2026年 海外事業戦略<br />ランディングページ',
      wa_1_d: 'Sansan Globalの2026年海外事業戦略イベント向けランディングページを制作。',
      wa_2_t: 'Hamanetsu 採用サイト',
      wa_2_d: '企業情報だけでなく、働く人や職場のカルチャーまで伝える採用サイトを構築。',
      wa_3_t: 'JETROバンコク イベントバックドロップ・空間設計',
      wa_3_d: '会場環境と調和するシンプルで機能的なバックドロップおよびイベント空間を実現。',
      voice_sub: '— お客様の声',
      voice_all: 'すべての声を見る',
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
      blog_all: '記事一覧へ',
      b1_t: 'タイの民俗芸能に触れて、デザインの現場を考える',
      b2_t: '展示会デザインは「人が動く仕組み」をつくること。弊社の現場設計とマネジメントの思想',
      b3_t: '研究と実務をつなぐ作法 ―人が一歩を踏み出す接点をどう設計するか',
      news_sub: '— お知らせ',
      news_all: 'ニュース一覧へ',
      n1_t: 'Studioのタイ企業・機関への導入支援を行いました — NNA・PR TIMESに掲載',
      n2_t: '代表・信藤がJTBFに寄稿｜イベントづくりから見える日タイ協力の現在地',
      n3_t: '【告知】NIAと共催「SYNC Design & Innovation in SITE 2026」開催のお知らせ',
      n4_t: 'オルトデザインオフィスが、AI数学学習支援の国際共同研究に参画',
      n5_t: '代表・信藤がタイビジネス経済研究開発研究所の客員研究員に着任',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
    },
    en: {
      nav_tagline: 'Tokyo × Bangkok Business Design Partner',
      nav_works: 'Works',
      nav_service: 'Services',
      nav_process: 'Process',
      nav_voice: 'Voices',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_company: 'Company',
      nav_about: 'About Us',
      nav_message: 'Message',
      nav_members: 'Core Members',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      hero_kicker: 'TOKYO × BANGKOK — CROSS-BORDER BUSINESS DESIGN',
      hero_tagline: 'Your cross-border business partner connecting Japan and Thailand.',
      about_title: 'Connecting business strategy<br />directly with on-the-ground<br />execution.',
      about_p1: 'Operating from Bangkok (ALT DESIGN OFFICE Co., Ltd.) and Tokyo (Alt Design Office, Inc.), we support enterprises and public institutions from market entry and partner building to local project execution.',
      about_p2: 'Backed by 450+ Group project experience and 20+ Years of founder’s Thailand experience, we integrate consulting, business development, design, AI/DX, and exhibition delivery.',
      about_btn_1: 'About Us',
      about_btn_2: 'Company & Offices',
      proof_1: 'Group project experience',
      proof_2: 'Years of founder’s Thailand experience',
      proof_3: 'Bangkok-Led, Tokyo-Connected Dual HQ',
      service_lead: 'Six integrated disciplines.<br />End-to-end support from market insight to local execution in Thailand and Japan.',
      srv_1_t: 'Business Consulting',
      srv_1_d: 'Market research, feasibility studies, entry strategy and specialist coordination.',
      srv_2_t: 'Business Development',
      srv_2_d: 'Partner discovery, outreach, B2B meetings and continued market development.',
      srv_3_t: 'Design & Marketing',
      srv_3_d: 'Brand strategy, websites, localization, lead generation and communications.',
      srv_4_t: 'Technology & AI',
      srv_4_d: 'Digital transformation, AI-enabled workflows, automation and systems.',
      srv_5_t: 'Events & Exhibitions',
      srv_5_d: 'Pavilions, conferences, business missions, event production and matching.',
      srv_6_t: 'Research & Partnerships',
      srv_6_d: 'Industry research, academic collaboration and innovation ecosystems.',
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
      works_all_alt: 'All works',
      wa_1_t: 'Sansan Global — 2026 overseas strategy landing page',
      wa_1_d: 'A landing page for Sansan Global’s 2026 overseas business strategy event.',
      wa_2_t: 'Hamanetsu recruitment site',
      wa_2_d: 'A recruitment site that conveys not only the company profile, but also the people and the workplace culture',
      wa_3_t: 'JETRO Bangkok event backdrop & space',
      wa_3_d: 'Achieving a simple and functional space with a backdrop at events that harmonizes with the environment.',
      voice_sub: '— Client Voices',
      voice_all: 'View All Voices',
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
      blog_all: 'All Articles',
      b1_t: 'Reflecting on Thai Folk Performing Arts',
      b2_t: 'Exhibition and Spatial Design that Connects Digital and Real',
      b3_t: 'From Research to Practice: Designing the Moment People Take Their First Step',
      news_sub: '— Latest Updates',
      news_all: 'All News',
      n1_t: 'Our Support for Studio’s Introduction in Thailand Featured in NNA and PR TIMES',
      n2_t: 'Our Representative Contributes to JTBF Relay Essay Series',
      n3_t: '[Announcement] SYNC Design & Innovation in SITE 2026, Co-hosted with NIA',
      n4_t: 'Alt Design Office Joins International Research on AI-Powered Mathematics Learning',
      n5_t: 'Our Representative Appointed Research Fellow at IBERD Thailand',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ พาร์ทเนอร์ออกแบบธุรกิจไทย–ญี่ปุ่น',
      nav_works: 'ผลงาน',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_voice: 'ความคิดเห็นจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_company: 'เกี่ยวกับเรา',
      nav_about: 'เกี่ยวกับ ALT',
      nav_message: 'สารจากผู้บริหาร',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      hero_kicker: 'โตเกียว × กรุงเทพฯ — ออกแบบธุรกิจไทย–ญี่ปุ่น',
      hero_tagline: 'พาร์ทเนอร์ธุรกิจข้ามพรมแดน เชื่อมโยงญี่ปุ่นและไทยอย่างครบวงจร',
      about_title: 'พาร์ทเนอร์ที่เชื่อมกลยุทธ์ธุรกิจ<br />เข้ากับการลงมือทำจริง<br />ในพื้นที่อย่างครบวงจร',
      about_p1: 'ด้วยฐานปฏิบัติการทั้งในกรุงเทพฯ (ALT DESIGN OFFICE Co., Ltd.) และโตเกียว (Alt Design Office, Inc.) เราสนับสนุนองค์กรธุรกิจและหน่วยงานภาครัฐตั้งแต่การเจาะตลาดใหม่ สร้างพันธมิตร จนถึงการดำเนินโครงการจริงในพื้นที่',
      about_p2: 'จากผลงานสะสมกว่า 450 โครงการ และประสบการณ์ในประเทศไทยของผู้ก่อตั้งกว่า 20 ปี เราผสานทั้งที่ปรึกษาธุรกิจ การพัฒนาธุรกิจ ดีไซน์ AI/DX และการจัดงานแสดงสินค้าไว้ในที่เดียว',
      about_btn_1: 'เกี่ยวกับเรา',
      about_btn_2: 'ข้อมูลบริษัทและสาขา',
      proof_1: 'โครงการที่ส่งมอบสะสมในเครือ',
      proof_2: 'ปีประสบการณ์ในไทยของผู้ก่อตั้ง',
      proof_3: 'โครงสร้าง 2 สาขา นำโดยกรุงเทพฯ เชื่อมต่อโตเกียว',
      service_lead: 'บูรณาการ 6 สาขาความเชี่ยวชาญ<br />สนับสนุนครบวงจรตั้งแต่เข้าใจตลาดจนถึงลงมือทำจริงในไทยและญี่ปุ่น',
      srv_1_t: 'ที่ปรึกษาธุรกิจ',
      srv_1_d: 'วิจัยตลาด ศึกษาความเป็นไปได้ วางกลยุทธ์เข้าสู่ตลาด และประสานงานผู้เชี่ยวชาญเฉพาะทาง',
      srv_2_t: 'พัฒนาธุรกิจและขยายช่องทาง',
      srv_2_d: 'ค้นหาพันธมิตรในพื้นที่ นัดหมายเจรจาธุรกิจ B2B และสนับสนุนการขยายตลาดอย่างต่อเนื่อง',
      srv_3_t: 'ดีไซน์และการตลาด',
      srv_3_d: 'วางกลยุทธ์แบรนด์ พัฒนาเว็บไซต์ ปรับเนื้อหาให้เหมาะกับท้องถิ่น และออกแบบการสื่อสาร',
      srv_4_t: 'เทคโนโลยีและ AI',
      srv_4_d: 'ขับเคลื่อน DX ออกแบบเวิร์กโฟลว์ด้วย AI ระบบอัตโนมัติ และการพัฒนาระบบองค์กร',
      srv_5_t: 'จัดงานแสดงสินค้าและอีเวนต์',
      srv_5_d: 'บริหารพาวิลเลียน งานประชุม บิสซิเนสทัวร์ และการจับคู่เจรจาธุรกิจ B2B ครบวงจร',
      srv_6_t: 'วิจัยและร่วมมือภาครัฐ–เอกชน–สถาบัน',
      srv_6_d: 'งานวิจัยอุตสาหกรรม ความร่วมมือกับมหาวิทยาลัย และสร้างระบบนิเวศนวัตกรรม',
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
      voice_all: 'ดูเสียงตอบรับทั้งหมด',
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
      blog_all: 'ดูบทความทั้งหมด',
      b1_t: 'มองศิลปะการแสดงพื้นบ้านไทย',
      b2_t: 'การออกแบบนิทรรศการและพื้นที่ที่เชื่อมดิจิทัลกับโลกจริง',
      b3_t: 'จากงานวิจัยสู่การปฏิบัติ: ออกแบบช่วงเวลาที่คนก้าวก้าวแรก',
      news_sub: '— ข่าวสารล่าสุด',
      news_all: 'ดูข่าวสารทั้งหมด',
      n1_t: 'การสนับสนุนของเราในการนำ Studio เข้าสู่ประเทศไทย ได้รับการเผยแพร่ใน NNA และ PR TIMES',
      n2_t: 'ตัวแทนของเราร่วมเขียนบทความในคอลัมน์ Relay Essay ของ JTBF',
      n3_t: '[ประกาศ] SYNC Design & Innovation in SITE 2026 จัดร่วมกับ NIA',
      n4_t: 'Alt Design Office ร่วมงานวิจัยระดับนานาชาติด้านการเรียนคณิตศาสตร์ด้วย AI',
      n5_t: 'ตัวแทนของเราได้รับแต่งตั้งเป็นนักวิจัยรับเชิญของ IBERD Thailand',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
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
        }, 2400);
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
      pickup_t: 'JETROバンコク「タイ製造業DX・AI」2026シリーズ Vol.3（Glowfish Sathorn）の企画・マッチング・現地運営を担当',
      svc_s1: '市場調査から参入戦略まで、タイでの事業の道筋を描きます。', svc_s2: '現地パートナーの探索から商談、販路づくりまで伴走します。',
      svc_s3: 'ブランド戦略からWeb制作、多言語対応まで一貫して担います。', svc_s4: 'DXとAI活用で、業務の自動化と仕組みづくりを進めます。',
      svc_s5: '展示会・セミナーの企画から設営、当日の運営まで担当します。', svc_s6: '大学・公的機関との共同研究と連携づくりを支援します。',
      service_all: 'サービス詳細を見る',
      w3_1t: 'ASEW 2025 ジャパンパビリオン', w3_1d: '企画・空間デザイン・現地運営', w3_2t: '2026 START DASH CONFERENCE', w3_2d: 'イベントサイト', w3_3t: 'ハマネツ 採用サイト', w3_3d: '企画・Webデザイン・開発',
      v1_q: '多言語対応の制作実績が豊富な制作会社さんです。頻繁に有益な改善提案をしていただけました。', v2_q: 'コストを抑えつつ、ECからSEO・広告まで幅広くサポートいただき、とても助かっています。', v3_q: '柔軟で丁寧に対応してもらえる点に満足しています。',
      voice_read: 'インタビューを読む', res_media: 'タイのビジネス情報を読む', res_doc: 'サービス・事例資料（PDF）', res_careers: '募集職種を見る',
    },
    en: {
      pickup_t: 'Planning, matching and on-site operation for JETRO Bangkok’s “Thai Manufacturing DX & AI” 2026 series, Vol. 3 (Glowfish Sathorn)',
      svc_s1: 'From market research to entry strategy, we map your path in Thailand.', svc_s2: 'From finding local partners to meetings and sales channels.',
      svc_s3: 'Brand strategy, web production and multilingual content.', svc_s4: 'Automating operations and building systems with DX and AI.',
      svc_s5: 'Exhibitions and seminars, from planning to on-site operation.', svc_s6: 'Joint research and partnerships with universities and public bodies.',
      service_all: 'View services',
      w3_1t: 'ASEW 2025 Japan Pavilion', w3_1d: 'Planning, spatial design, on-site operation', w3_2t: '2026 START DASH CONFERENCE', w3_2d: 'Event website', w3_3t: 'Hamanetsu recruitment site', w3_3d: 'Planning, web design, development',
      v1_q: 'Strong local expertise in Thailand and rich multilingual experience, with valuable suggestions throughout.', v2_q: 'Their ability to deliver effective solutions while maintaining cost efficiency has been invaluable to our business.', v3_q: 'We are highly satisfied with their flexible and meticulous support.',
      voice_read: 'Read the interview', res_media: 'Read about business in Thailand', res_doc: 'Services and case studies (PDF)', res_careers: 'See open positions',
    },
    th: {
      pickup_t: 'วางแผน จับคู่ธุรกิจ และดำเนินงานหน้างานให้ JETRO กรุงเทพฯ ซีรีส์ “DX และ AI ในภาคการผลิตไทย” 2026 ครั้งที่ 3 (Glowfish Sathorn)',
      svc_s1: 'วางเส้นทางธุรกิจในไทย ตั้งแต่วิจัยตลาดจนถึงกลยุทธ์เข้าตลาด', svc_s2: 'หาพาร์ทเนอร์ในไทย นัดเจรจา และสร้างช่องทางขาย',
      svc_s3: 'กลยุทธ์แบรนด์ งานเว็บไซต์ และคอนเทนต์หลายภาษา', svc_s4: 'ใช้ DX และ AI ช่วยให้งานเป็นอัตโนมัติและเป็นระบบ',
      svc_s5: 'จัดนิทรรศการและสัมมนา ตั้งแต่วางแผนจนถึงวันงาน', svc_s6: 'สนับสนุนงานวิจัยร่วมกับมหาวิทยาลัยและหน่วยงานรัฐ',
      service_all: 'ดูรายละเอียดบริการ',
      w3_1t: 'ASEW 2025 Japan Pavilion', w3_1d: 'วางแผน ออกแบบพื้นที่ และดำเนินงานหน้างาน', w3_2t: '2026 START DASH CONFERENCE', w3_2d: 'เว็บไซต์อีเวนต์', w3_3t: 'เว็บไซต์รับสมัครงาน Hamanetsu', w3_3d: 'วางแผน ออกแบบเว็บ และพัฒนา',
      v1_q: 'เชี่ยวชาญตลาดไทยและมีประสบการณ์หลายภาษา พร้อมข้อเสนอแนะที่มีคุณค่าตลอดโครงการ', v2_q: 'ดูแลครบทั้ง EC, SEO และโฆษณามาหลายปี ได้ผลดีและคุ้มค่าต่อธุรกิจของเรา', v3_q: 'เราพอใจกับการดูแลที่ยืดหยุ่นและละเอียด',
      voice_read: 'อ่านบทสัมภาษณ์', res_media: 'อ่านข้อมูลธุรกิจในไทย', res_doc: 'เอกสารบริการและผลงาน (PDF)', res_careers: 'ดูตำแหน่งที่เปิดรับ',
    },
  };
  Object.keys(V3).forEach((l) => Object.assign(I18N[l], V3[l]));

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

    document.querySelectorAll('.hv2-lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });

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
    /* light hero: the nav is always the dark capsule */
    header.classList.toggle('is-scrolled', window.scrollY > 40);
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

  /* ---------- Scroll Reveal + Section Choreography (Exact V1 Timings) ---------- */
  const assignStagger = (selector, stepMs) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      el.style.setProperty('--stagger-delay', `${idx * stepMs}ms`);
    });
  };
  assignStagger('.hv2-pa-card', 240);
  assignStagger('.hv2-voice-card', 200);
  assignStagger('.hv2-blog-item', 190);

  const revealEls = Array.from(document.querySelectorAll('.hv2-reveal'));
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Dedicated Market Entry 4-Phase Chevron Observer (Matches V1 is-market-inview)
  const marketSection = document.getElementById('market-entry');
  if (marketSection) {
    if ('IntersectionObserver' in window) {
      const mObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              marketSection.classList.add('is-market-inview');
              mObs.unobserve(marketSection);
            }
          });
        },
        { threshold: 0.2 }
      );
      mObs.observe(marketSection);
    } else {
      marketSection.classList.add('is-market-inview');
    }
  }

  // Dedicated Why ALT Center-First Observer (Matches V1 is-inview)
  const whySection = document.getElementById('why-alt');
  if (whySection) {
    if ('IntersectionObserver' in window) {
      const wObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              whySection.classList.add('is-inview');
              wObs.unobserve(whySection);
            }
          });
        },
        { threshold: 0.2 }
      );
      wObs.observe(whySection);
    } else {
      whySection.classList.add('is-inview');
    }
  }

  // Dedicated Strategic Partners & Advisor Sequential Bottom-to-Top Observer
  const partnersAdvisorSection = document.getElementById('partners-advisor');
  if (partnersAdvisorSection) {
    if ('IntersectionObserver' in window) {
      const paObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              partnersAdvisorSection.classList.add('is-pa-inview');
              paObs.unobserve(partnersAdvisorSection);
            }
          });
        },
        { threshold: 0.16 }
      );
      paObs.observe(partnersAdvisorSection);
    } else {
      partnersAdvisorSection.classList.add('is-pa-inview');
    }
  }

  // Dedicated Our Service Row-by-Row Observer (Row 1 Left -> Row 2 Right)
  const serviceSection = document.getElementById('service');
  if (serviceSection) {
    if ('IntersectionObserver' in window) {
      const sObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              serviceSection.classList.add('is-service-inview');
              sObs.unobserve(serviceSection);
            }
          });
        },
        { threshold: 0.14 }
      );
      sObs.observe(serviceSection);
    } else {
      serviceSection.classList.add('is-service-inview');
    }
  }

  // Line-by-line direct heading reveal observer
  const reducedMotionBar = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  barRevealTargets.forEach((el) => ensureBarWrapper(el));
  if (reducedMotionBar || !('IntersectionObserver' in window)) {
    barRevealTargets.forEach((el) => el.classList.add('is-bar-revealed'));
  } else {
    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-bar-revealed');
          barObs.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    barRevealTargets.forEach((el) => barObs.observe(el));
  }

  // Proof Stats Count-Up (450+, 20+)
  const proofNums = Array.from(document.querySelectorAll('.hv2-proof-num'));
  if (!reducedMotionBar && 'IntersectionObserver' in window && proofNums.length) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const match = raw.match(/^(\d+)(\+?)$/);
          if (match) {
            const target = parseInt(match[1], 10);
            const suffix = match[2] || '';
            const duration = 950;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = `${Math.round(target * eased)}${suffix}`;
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
          countObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    proofNums.forEach((el) => countObs.observe(el));
  }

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

    const defaultChips = {
      th: [
        '6 บริการหลักของ ALT',
        'ขั้นตอน Market Entry 4 ขั้นตอน',
        'รายชื่อลูกค้าและผลงาน',
        'ข้อมูลบริษัทและช่องทางติดต่อ',
      ],
      en: [
        'Six Capabilities',
        '4-Step Market Entry',
        'Clients & Track Record',
        'Corporate Info & Contact',
      ],
      ja: [
        '6つの提供領域',
        'Market Entry 4ステップ',
        '実績・クライアント',
        '会社概要・お問い合わせ',
      ],
    };

    const renderFollowUpChips = (lang) => {
      if (!chatChips) return;
      const list = defaultChips[lang] || defaultChips.th;
      chatChips.innerHTML = list
        .map((label) => `<button type="button" class="chat-chip">${label}</button>`)
        .join('');
      chatChips.querySelectorAll('.chat-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          sendUserQuery(chip.textContent);
        });
      });
    };

    const welcomeMsgs = {
      ja: 'こんにちは！<strong>ALT DESIGN OFFICE</strong> のAIアシスタントです。<br/>日タイ事業支援、制作実績、会社概要など、何でもお気軽にご質問ください。',
      en: 'Hello! I’m the AI assistant for <strong>ALT DESIGN OFFICE</strong>.<br/>Feel free to ask about our Japan–Thailand services, track record, or corporate info.',
      th: 'สวัสดีครับ! ผมคือผู้ช่วย AI ของ <strong>ALT DESIGN OFFICE</strong><br/>สอบถามเรื่องบริการเชื่อมธุรกิจไทย–ญี่ปุ่น ผลงาน หรือข้อมูลบริษัทได้เลยครับ',
    };

    const syncChatLocale = (lang) => {
      const l = lang === 'en' ? 'en' : lang === 'th' ? 'th' : 'ja';
      if (chatMessages && chatHistory.length === 0) {
        const firstBubble = chatMessages.querySelector('.chat-msg.bot .chat-bubble');
        if (firstBubble) firstBubble.innerHTML = welcomeMsgs[l];
      }
      if (chatInput) {
        chatInput.placeholder =
          l === 'en' ? 'Ask a question...' : l === 'th' ? 'พิมพ์คำถามของคุณที่นี่...' : 'ご質問を入力してください...';
      }
      if (chatHistory.length === 0) renderFollowUpChips(l);
    };

    const chatHistory = [];
    const CHAT_DAILY_LIMIT = 0; // 0 = per-device limit disabled (server global 450/day cap active)
    const CHAT_MAX_CHARS = 500;
    const chatSendBtn = chatForm.querySelector('.alt-chat-send');
    let isSending = false;

    const charCounter = document.createElement('span');
    charCounter.className = 'alt-chat-counter';
    charCounter.setAttribute('aria-live', 'polite');
    charCounter.textContent = `0/${CHAT_MAX_CHARS}`;
    if (chatSendBtn && chatForm) chatForm.insertBefore(charCounter, chatSendBtn);

    const updateCharCounter = () => {
      const len = String(chatInput?.value || '').length;
      charCounter.textContent = `${len}/${CHAT_MAX_CHARS}`;
      charCounter.classList.toggle('is-over', len > CHAT_MAX_CHARS);
    };
    chatInput?.addEventListener('input', updateCharCounter);

    const setSendingState = (sending) => {
      isSending = sending;
      if (chatSendBtn) chatSendBtn.disabled = sending;
      chatChips?.querySelectorAll('.chat-chip').forEach((btn) => {
        btn.disabled = sending;
      });
    };

    const getChatClientId = () => {
      try {
        let cid = localStorage.getItem('alt_chat_client_id');
        if (!cid) {
          cid = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`);
          localStorage.setItem('alt_chat_client_id', cid);
        }
        return cid;
      } catch (_) {
        return '';
      }
    };

    const getClientAiCount = () => {
      try {
        const day = new Date().toISOString().slice(0, 10);
        const saved = JSON.parse(localStorage.getItem('alt_chat_quota') || '{}');
        return saved.day === day ? Number(saved.count || 0) : 0;
      } catch (_) {
        return 0;
      }
    };

    const incClientAiCount = () => {
      try {
        const day = new Date().toISOString().slice(0, 10);
        localStorage.setItem('alt_chat_quota', JSON.stringify({ day, count: getClientAiCount() + 1 }));
      } catch (_) {}
    };

    const getQuotaMessage = (errorType, lang) => {
      const msgs = {
        daily_limit: {
          th: 'ขออภัยครับ วันนี้คุณใช้งานครบโควตาการถาม AI แล้ว (20 คำถาม/วัน)<br/>ระบบจะรีเซ็ตโควตาใหม่ทุกวันเวลา <strong>07:00 น. (เวลาประเทศไทย)</strong> ครับ หากต้องการสอบถามเร่งด่วน ติดต่อทีมงานโดยตรงได้เลยครับ' + contactBtnHtml('th'),
          en: 'You have reached today’s AI question limit (20 questions/day).<br/>Quota resets daily at <strong>07:00 Bangkok time (00:00 UTC)</strong>. For urgent inquiries, please reach our team directly:' + contactBtnHtml('en'),
          ja: '本日のAI質問上限（1日20回）に達しました。<br/>毎日 <strong>日本時間 09:00（タイ時間 07:00）</strong> にリセットされます。お急ぎの場合は直接お問い合わせください。' + contactBtnHtml('ja'),
        },
        global_quota: {
          th: 'ขออภัยครับ ขณะนี้โควตาการใช้งาน AI ของวันนี้เต็มแล้ว<br/>ระบบจะรีเซ็ตใหม่ในวันถัดไปเวลา <strong>15:00 น. (เวลาประเทศไทย)</strong> ครับ สามารถติดต่อทีมงานโดยตรงได้ที่ปุ่มด้านล่างครับ' + contactBtnHtml('th'),
          en: 'Today’s AI service quota is currently full.<br/>It resets tomorrow at <strong>15:00 Bangkok time (00:00 PT)</strong>. You can contact our team directly below:' + contactBtnHtml('en'),
          ja: '本日のAI利用上限に達しました。<br/>翌日 <strong>日本時間 17:00（タイ時間 15:00）</strong> にリセットされます。直接のお問い合わせは下記よりお願いいたします。' + contactBtnHtml('ja'),
        },
        cooldown: {
          th: 'กรุณารอสักครู่ (ประมาณ 2 วินาที) แล้วส่งคำถามใหม่อีกครั้งครับ',
          en: 'Please wait a moment (about 2 seconds) before sending another question.',
          ja: '少し時間をおいて（約2秒後）もう一度送信してください。',
        },
        minute_limit: {
          th: 'ขณะนี้มีผู้ใช้งานจำนวนมาก กรุณารอประมาณ 1 นาทีแล้วลองส่งคำถามใหม่อีกครั้งครับ',
          en: 'We are experiencing high traffic right now. Please wait about 1 minute and try again.',
          ja: '現在アクセスが集中しております。1分ほどお待ちいただいてから再度送信してください。',
        },
        too_long: {
          th: 'ขออภัยครับ ข้อความยาวเกินไป (จำกัดไม่เกิน 500 ตัวอักษร) กรุณาย่อคำถามให้สั้นลงแล้วส่งใหม่อีกครั้งครับ',
          en: 'Sorry, your message is too long (maximum 500 characters). Please shorten your question and try again.',
          ja: '申し訳ございません。メッセージが長すぎます（最大500文字まで）。内容を短くして再度送信してください。',
        },
        busy: {
          th: 'ขออภัยครับ ขณะนี้ระบบ AI กำลังมีผู้ใช้งานหนาแน่น กรุณาลองส่งคำถามใหม่อีกครั้งในอีกสักครู่ หรือติดต่อทีมงานโดยตรงครับ' + contactBtnHtml('th'),
          en: 'The AI assistant is temporarily busy. Please try again in a moment or contact our team directly:' + contactBtnHtml('en'),
          ja: '現在AIサーバーが混み合っております。しばらくしてから再度お試しいただくか、直接お問い合わせください。' + contactBtnHtml('ja'),
        },
      };
      const bucket = msgs[errorType] || msgs.busy;
      return bucket[lang] || bucket.th;
    };

    const formatAiTextToHtml = (rawText) => {
      const esc = (s) =>
        String(s || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      return esc(rawText)
        .replace(/^\s*---+\s*$/gm, '<hr style="border:none;border-top:1px solid rgba(17,17,17,0.1);margin:8px 0;"/>')
        .replace(/^\s*#{1,4}\s+(.+)$/gm, '<strong>$1</strong>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
        .replace(/^\s*[-*•]\s+/gm, '• ')
        .replace(/\r?\n/g, '<br/>');
    };

    const sendUserQuery = async (displayText) => {
      const trimmed = String(displayText || '').trim();
      if (!trimmed || isSending) return;

      const lang = detectChatLang(trimmed);
      appendMessage(trimmed, 'user');

      if (trimmed.length > CHAT_MAX_CHARS) {
        appendMessage(getQuotaMessage('too_long', lang), 'bot');
        renderFollowUpChips(lang);
        return;
      }

      if (CHAT_DAILY_LIMIT > 0 && getClientAiCount() >= CHAT_DAILY_LIMIT) {
        appendMessage(getQuotaMessage('daily_limit', lang), 'bot');
        renderFollowUpChips(lang);
        return;
      }

      setSendingState(true);
      const typingEl = document.createElement('div');
      typingEl.className = 'chat-msg bot';
      typingEl.innerHTML = '<div class="chat-typing"><span></span><span></span><span></span></div>';
      chatMessages.appendChild(typingEl);
      chatMessages.scrollTop = chatMessages.scrollHeight;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: chatHistory.slice(-8),
            lang,
            clientId: getChatClientId(),
          }),
        });
        const data = await res.json().catch(() => null);
        typingEl.remove();

        if (res.ok && data && data.reply) {
          incClientAiCount();
          let html = formatAiTextToHtml(data.reply);
          if (data.suggestContact) html += contactBtnHtml(lang);
          appendMessage(html, 'bot');
          chatHistory.push({ role: 'user', text: trimmed });
          chatHistory.push({ role: 'model', text: String(data.reply || '').slice(0, CHAT_MAX_CHARS), sig: data.sig || '' });
          return;
        }

        const errType = data?.errorType || (res.status === 429 ? 'minute_limit' : 'busy');
        appendMessage(getQuotaMessage(errType, lang), 'bot');
      } catch (_) {
        typingEl.remove();
        appendMessage(getQuotaMessage('busy', lang), 'bot');
      } finally {
        setSendingState(false);
        renderFollowUpChips(lang);
      }
    };

    const getSiteLang = () => document.documentElement.lang || localStorage.getItem('alt_lang') || 'ja';
    syncChatLocale(getSiteLang());
    new MutationObserver(() => syncChatLocale(getSiteLang())).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    });
    document.querySelectorAll('.lang-btn, [data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => syncChatLocale(btn.dataset.lang || getSiteLang()), 0);
      });
    });

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSending) return;
      const val = chatInput.value;
      if (!String(val || '').trim()) return;
      chatInput.value = '';
      updateCharCounter();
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
  const photos = Array.from(document.querySelectorAll('.h3-svc-visual img'));
  const pick = (row) => {
    const idx = rows.indexOf(row);
    rows.forEach((r) => r.classList.toggle('is-active', r === row));
    if (photos.length && idx >= 0) photos.forEach((p, i) => p.classList.toggle('is-on', i === idx));
  };
  rows.forEach((r) => {
    r.addEventListener('click', (e) => {
      if (!r.classList.contains('is-active') && !e.target.closest('.h3-svc-arrow')) {
        e.preventDefault();
        pick(r);
      }
    });
  });

  /* WORK lead card: before / after slider */
  const box = document.querySelector('.h3-cmp');
  if (box) {
    const range = box.querySelector('.h3-cmp-range');
    const [tagL, tagR] = box.querySelectorAll('.h3-cmp-tag');
    let dragging = false;
    const tags = () => {
      const x = (box.clientWidth * range.value) / 100;
      if (tagL) tagL.classList.toggle('is-off', x < tagL.offsetLeft + tagL.offsetWidth);
      if (tagR) tagR.classList.toggle('is-off', x > tagR.offsetLeft);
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
    if ('ResizeObserver' in window) [box, tagL, tagR].filter(Boolean).forEach((el) => new ResizeObserver(tags).observe(el));
  }

  const stage = document.querySelector('.h3-voice-stage');
  if (!stage) return;
  const slides = Array.from(stage.querySelectorAll('.h3-slide'));
  if (slides.length <= 1) return;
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
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* ---------- NEWS design picker (review only; remove with .h3-newspick) ---------- */
(() => {
  const sec = document.getElementById('news');
  const btns = Array.from(document.querySelectorAll('.h3-newspick button'));
  if (!sec || !btns.length) return;
  const set = (n) => {
    if (!btns.some((b) => b.dataset.pick === n)) return;
    sec.dataset.news = n;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === n)));
  };
  btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.pick)));
  set(new URLSearchParams(location.search).get('news') || '1');
})();

/* ---------- Live Cloudflare D1 CMS Hydration for Home Page ---------- */
(() => {
  const fetchItems = async (type) => {
    try {
      const res = await fetch(`/api/items?type=${encodeURIComponent(type)}`);
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      return Array.isArray(data?.items) && data.items.length ? data.items : null;
    } catch (_) {
      return null;
    }
  };
  const parseExtra = (raw) => { try { return JSON.parse(raw || '{}') || {}; } catch (_) { return {}; } };
  const pickLang = (item, field, lang) => {
    const ex = parseExtra(item.extra_json);
    if (lang === 'en') return ex[`${field}En`] || ex?.i18n?.en?.[field] || item[field] || '';
    if (lang === 'th') return ex[`${field}Th`] || ex?.i18n?.th?.[field] || item[field] || '';
    return item[field] || '';
  };
  const fmtDate = (d) => String(d || '').slice(0, 10).replace(/-/g, '.');
  const normImg = (u, fallback) => {
    if (!u) return fallback;
    return String(u).replace(/^\.\.\//, '');
  };

  let cached = null;
  const renderFromCms = () => {
    if (!cached) return;
    const lang = (document.documentElement.lang || 'ja').slice(0, 2);

    // 1. News & Pick Up Topic
    if (cached.news?.length) {
      const topNews = cached.news[0];
      const pickupLink = document.querySelector('.h3-pickup .h3-nrow');
      if (pickupLink && topNews) {
        const slug = String(topNews.id || '').replace(/^news-/, '');
        pickupLink.href = `pages/news-detail.html?id=${encodeURIComponent(slug)}`;
        const tEl = pickupLink.querySelector('.h3-nrow-date');
        if (tEl && topNews.published_date) { tEl.textContent = fmtDate(topNews.published_date); tEl.setAttribute('datetime', topNews.published_date); }
        const catEl = pickupLink.querySelector('.h3-nrow-cat');
        if (catEl && topNews.category) catEl.textContent = topNews.category;
        const titleEl = pickupLink.querySelector('.h3-nrow-title');
        if (titleEl) titleEl.textContent = pickLang(topNews, 'title', lang);
      }

      const newsRows = document.querySelectorAll('#news .h3-nrow');
      cached.news.slice(0, newsRows.length).forEach((n, i) => {
        const row = newsRows[i];
        const slug = String(n.id || '').replace(/^news-/, '');
        row.href = `pages/news-detail.html?id=${encodeURIComponent(slug)}`;
        const tEl = row.querySelector('.h3-nrow-date');
        if (tEl && n.published_date) { tEl.textContent = fmtDate(n.published_date); tEl.setAttribute('datetime', n.published_date); }
        const catEl = row.querySelector('.h3-nrow-cat');
        if (catEl && n.category) catEl.textContent = n.category;
        const titleEl = row.querySelector('.h3-nrow-title');
        if (titleEl) titleEl.textContent = pickLang(n, 'title', lang);
      });
    }

    // 2. Blog
    if (cached.blog?.length) {
      const blogCards = document.querySelectorAll('#blog .h3-post');
      cached.blog.slice(0, blogCards.length).forEach((b, i) => {
        const card = blogCards[i];
        const slug = String(b.id || '').replace(/^blog-/, '');
        card.href = `pages/blog.html?id=${encodeURIComponent(slug)}`;
        const tEl = card.querySelector('time');
        if (tEl && b.published_date) { tEl.textContent = fmtDate(b.published_date); tEl.setAttribute('datetime', b.published_date); }
        const catEl = card.querySelector('.h3-meta > span');
        if (catEl && b.category) catEl.textContent = b.category;
        const titleEl = card.querySelector('.h3-post-title');
        if (titleEl) titleEl.textContent = pickLang(b, 'title', lang);
        const imgEl = card.querySelector('img');
        if (imgEl && b.image_url) imgEl.src = normImg(b.image_url, imgEl.src);
      });
    }

    // 3. Works
    if (cached.work?.length) {
      const workCards = document.querySelectorAll('#works .h3-work');
      cached.work.slice(0, workCards.length).forEach((w, i) => {
        const card = workCards[i];
        const slug = String(w.id || '').replace(/^work-/, '');
        card.href = `pages/work-detail.html?id=${encodeURIComponent(slug)}`;
        const clientEl = card.querySelector('.h3-work-client');
        if (clientEl) clientEl.textContent = pickLang(w, 'subtitle', lang) || w.subtitle || '';
        const titleEl = card.querySelector('.h3-work-title');
        if (titleEl) titleEl.textContent = pickLang(w, 'title', lang);
        const kindEl = card.querySelector('.h3-work-kind');
        if (kindEl) {
          const ex = parseExtra(w.extra_json);
          kindEl.textContent = ex.scope || ex.kind || w.category || '';
        }
      });
    }
  };

  Promise.all([fetchItems('news'), fetchItems('blog'), fetchItems('work')]).then(([news, blog, work]) => {
    if (!news && !blog && !work) return;
    cached = { news, blog, work };
    renderFromCms();
    new MutationObserver(renderFromCms).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    });
  });
})();
