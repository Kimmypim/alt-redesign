(() => {
  'use strict';

  // Support items of Business Consulting, picked from DEFAULT_SUPPORT
  const SUPPORT_SPLIT = { consulting: [0, 4, 6] };

  const DEFAULT_SUPPORT = {
    ja: [
      { title: 'タイ市場の可能性検証', desc: '市場規模、競合、顧客ニーズ、導入障壁を整理し、タイで事業化できる可能性と優先すべき領域を明確にします。' },
      { title: '商談候補リストアップ', desc: '現地企業、販売代理店、業界団体、行政機関、大学、支援機関などから、商談につながる候補先を抽出します。' },
      { title: '現地ニーズヒアリング', desc: '顧客候補や関係者へのヒアリングを行い、現地で求められる価値、価格感、導入条件を確認します。' },
      { title: '商談設計・マッチング支援', desc: '候補先へのアプローチ、商談設定、提案内容の整理、当日の進行、フォローアップまで支援します。' },
      { title: '営業資料・Webローカライズ', desc: '日本語の資料やウェブサイトを、タイ市場で伝わる内容に再設計します。英語・タイ語対応も可能です。' },
      { title: '展示会・テストマーケティング支援', desc: '展示会、セミナー、商談会を活用し、見込み顧客との接点づくりから商談化、反応検証まで支援します。' },
      { title: '伴走型プロジェクトマネジメント', desc: '週次ミーティングや日々の相談を通じて、社内説明、現地対応、次のアクション整理まで柔軟に支援します。' },
    ],
    en: [
      { title: 'Thailand Market Feasibility Validation', desc: 'Clarify market size, competitors, buyer demand, and entry barriers to pinpoint your highest-priority opportunities.' },
      { title: 'Target Partner & Prospect Shortlisting', desc: 'Identify qualified local enterprises, distributors, industry associations, public agencies, and universities.' },
      { title: 'Local Needs & Buyer Interviews', desc: 'Conduct primary interviews with prospects and stakeholders to validate value, pricing, and adoption criteria.' },
      { title: 'B2B Meeting Design & Matchmaking', desc: 'End-to-end outreach, meeting setup, pitch structuring, bilingual facilitation, and post-meeting follow-up.' },
      { title: 'Sales Deck & Web Localization', desc: 'Re-architect Japanese materials and websites into compelling English and Thai messaging tailored for local buyers.' },
      { title: 'Exhibition & Test Marketing Support', desc: 'Leverage trade shows, seminars, and pitch forums to generate leads, validate demand, and close early deals.' },
      { title: 'Hands-On Project Management', desc: 'Weekly check-ins and agile daily consultation covering internal reporting, local operations, and next-step planning.' },
    ],
    th: [
      { title: 'ตรวจสอบความเป็นไปได้ในตลาดไทย', desc: 'วิเคราะห์ขนาดตลาด คู่แข่ง ความต้องการลูกค้า และอุปสรรค เพื่อกำหนดกลุ่มเป้าหมายที่มีศักยภาพสูงสุด' },
      { title: 'คัดกรองรายชื่อพันธมิตรและลูกค้าเป้าหมาย', desc: 'ค้นหาองค์กรไทย ตัวแทนจำหน่าย สมาคมอุตสาหกรรม หน่วยงานรัฐ และสถาบันวิจัยที่ตรงกลุ่มเป้าหมาย' },
      { title: 'สัมภาษณ์ความต้องการลูกค้าในพื้นที่จริง', desc: 'รับฟังความเห็นจากลูกค้าและผู้เกี่ยวข้องในไทย เพื่อตรวจสอบคุณค่า ราคา และเงื่อนไขการใช้งานจริง' },
      { title: 'ออกแบบการเจรจาและจับคู่ธุรกิจ B2B', desc: 'ดูแลตั้งแต่การติดต่อประสานงาน นัดหมาย เตรียมเนื้อหาเสนอขาย ดำเนินงานหน้างาน จนถึงติดตามผล' },
      { title: 'โลคัลไลเซชันเอกสารขายและเว็บไซต์', desc: 'ปรับสื่อภาษาญี่ปุ่นให้สื่อสารได้ชัดเจนในตลาดไทย รองรับทั้งภาษาไทยและภาษาอังกฤษ' },
      { title: 'สนับสนุนงานแสดงสินค้าและ Test Marketing', desc: 'ใช้เวทีนิทรรศการ สัมมนา และจับคู่ธุรกิจเพื่อสร้างลีดและทดสอบการตอบรับจากตลาดจริง' },
      { title: 'บริหารโครงการแบบเคียงข้าง (Hands-On PM)', desc: 'ประชุมอัปเดตทุกสัปดาห์และให้คำปรึกษาอย่างยืดหยุ่นทั้งเรื่องรายงานภายในและการดำเนินงานหน้างาน' },
    ],
  };

  const DEFAULT_CASE = {
    image: '../assets/images/service-case.jpg',
    ja: {
      title: '国内トップシェアの市場調査ツールのタイ市場参入支援',
      overview: '日本国内でトップシェアを持つ市場調査ツールの、タイ市場参入を支援しました。市場調査だけで終わらせず、現地向けの訴求整理、営業資料・Webのローカライズ、展示会出展、行政機関や経営者層との接点づくりまで一体で設計し、商談機会につながる土台をつくりました。',
      challenge: '日本国内では実績のあるサービスでしたが、タイ市場でどの業界・企業に提案すべきか、どのように価値を伝えるべきかを整理する必要がありました。また、営業資料、Web、展示会での見せ方、現地での商談準備など、問い合わせや商談につなげるための準備を短期間で進める必要がありました。',
      scope: 'タイ市場向けの訴求整理、営業資料・Webのローカライズ、展示会出展準備、デザイン制作、現地業者との調整、当日の運営支援まで対応しました。',
    },
    en: {
      title: 'Thailand Market Entry for Japan’s Leading Market Research SaaS',
      overview: 'Supported the Thailand expansion of Japan’s top-share market research platform—going far beyond desk research to unify local value positioning, sales deck & web localization, exhibition participation, and executive/public-sector introductions into real B2B pipeline.',
      challenge: 'Despite strong domestic traction in Japan, the team needed to clarify which Thai industries and enterprises to target, how to frame the product’s value locally, and how to prepare localized sales materials, web assets, and exhibition readiness on a tight schedule.',
      scope: 'Local value proposition framing, Thai/English sales deck and website localization, trade show preparation, spatial/creative production, local vendor coordination, and on-site event operation.',
    },
    th: {
      title: 'สนับสนุนการขยายตลาดสู่ประเทศไทยของแพลตฟอร์มวิจัยตลาดอันดับ 1 จากญี่ปุ่น',
      overview: 'ดูแลการเข้าสู่ตลาดไทยของเครื่องมือวิจัยตลาดชั้นนำจากญี่ปุ่นแบบครบวงจร ไม่ใช่แค่งานวิจัย แต่เชื่อมโยงตั้งแต่การวางจุดขาย โลคัลไลเซชันเอกสารและเว็บไซต์ ออกบูธแสดงสินค้า จนถึงการเชื่อมโยงผู้บริหารและหน่วยงานภาครัฐให้เกิดโอกาสเจรจาธุรกิจจริง',
      challenge: 'แม้จะเป็นบริการที่มีส่วนแบ่งตลาดอันดับ 1 ในญี่ปุ่น แต่จำเป็นต้องวางแผนให้ชัดว่าควรเจาะอุตสาหกรรมใดในไทย สื่อสารคุณค่าอย่างไร และเตรียมสื่อขาย เว็บไซต์ รวมถึงความพร้อมหน้างานแสดงสินค้าภายในระยะเวลาจำกัด',
      scope: 'วางกลยุทธ์การสื่อสารสำหรับตลาดไทย ปรับเอกสารขายและเว็บไซต์ เตรียมงานนิทรรศการ ออกแบบสื่อ ประสานงานซัพพลายเออร์ท้องถิ่น และดูแลการดำเนินงานหน้างานทั้งหมด',
    },
  };

  const DEFAULT_FAQS = {
    ja: [
      {
        q: 'まだタイ進出を決めていない段階でも相談できますか？',
        a: 'はい。進出前の市場調査や可能性検証の段階からご相談いただけます。市場規模、競合、顧客ニーズ、導入障壁を整理し、タイで事業化できる可能性を確認します。',
      },
      {
        q: '顧客候補や販売代理店、パートナー候補を探してもらえますか？',
        a: 'はい。AIによる企業・産業分析と現地ネットワークを組み合わせ、貴社商材に適合するタイ現地企業・代理店・提携候補をリストアップし、アプローチから商談設定まで伴走します。',
      },
      {
        q: '行政機関や業界団体との連携も相談できますか？',
        a: 'はい。JETRO、NIA、在タイ公的機関、業界団体、大学・研究機関との豊富な連携実績を活かし、適切な窓口紹介や共創プログラム設計をご支援します。',
      },
      {
        q: '調査だけでなく、商談やトライアルまで支援できますか？',
        a: 'はい。調査・戦略策定から、バイリンガルでの商談アレンジ・通訳同席、展示会でのテストマーケティング、PoCや初期導入フォローまで一気通貫で対応しています。',
      },
      {
        q: '英語やタイ語の資料がなくても相談できますか？',
        a: 'はい、日本語資料のみで問題ありません。タイ市場の意思決定者に響く構成へ再設計したうえで、英語・タイ語の営業資料やウェブサイトへローカライズいたします。',
      },
      {
        q: '展示会やイベント出展の支援もできますか？',
        a: 'はい。Techsauce Global SummitやASEW、BITECなどタイ主要展示会でのパビリオン設計・施工管理・現地PR・商談マッチングまでワンストップで対応可能です。',
      },
      {
        q: 'まずは小さく試すこともできますか？',
        a: 'はい。初期の簡易市場検証、ターゲット企業へのヒアリング、単発の展示会・商談ミッションなど、ご予算やフェーズに合わせたスモールスタートのプランをご提案します。',
      },
    ],
    en: [
      {
        q: 'Can we consult you even before deciding to enter the Thai market?',
        a: 'Yes. We regularly support clients from pre-entry feasibility validation—assessing market size, competitors, buyer demand, and entry barriers before any major commitment.',
      },
      {
        q: 'Can you help us find prospective customers, distributors, or local partners?',
        a: 'Yes. We combine AI-assisted company screening with our local executive and advisor network to build vetted shortlists, run bilingual outreach, and arrange direct B2B meetings.',
      },
      {
        q: 'Can you also support collaboration with government agencies or industry associations?',
        a: 'Yes. Backed by extensive projects with JETRO, NIA, municipal bodies, industry groups, and universities, we help structure institutional introductions and co-creation programs.',
      },
      {
        q: 'Do you support actual B2B meetings and trials beyond market research?',
        a: 'Yes. We stay hands-on from strategy through bilingual meeting facilitation, interpretation, exhibition test marketing, PoC pilots, and post-meeting follow-up.',
      },
      {
        q: 'Can we start even if we do not have English or Thai materials yet?',
        a: 'Absolutely. Starting from your existing Japanese decks or website, we re-frame your value proposition for Thai decision-makers and localize all assets into English and Thai.',
      },
      {
        q: 'Do you also support trade shows and exhibition booths in Thailand?',
        a: 'Yes. We handle end-to-end pavilion concepting, booth design & build management, local PR, pitch production, and B2B matchmaking at major events like Techsauce and ASEW.',
      },
      {
        q: 'Is it possible to start with a small pilot scope first?',
        a: 'Yes. We frequently design phased small-start engagements such as rapid feasibility checks, targeted buyer interviews, or a single exhibition/matching mission.',
      },
    ],
    th: [
      {
        q: 'หากยังไม่ได้ตัดสินใจเข้าสู่ตลาดไทยเต็มตัว สามารถปรึกษาได้หรือไม่?',
        a: 'ได้ครับ เราพร้อมให้คำปรึกษาตั้งแต่ขั้นศึกษาความเป็นไปได้เบื้องต้น เพื่อประเมินขนาดตลาด คู่แข่ง ความต้องการลูกค้า และอุปสรรคก่อนตัดสินใจลงทุนจริง',
      },
      {
        q: 'สามารถช่วยค้นหาลูกค้าเป้าหมาย ตัวแทนจำหน่าย หรือพาร์ทเนอร์ในไทยได้หรือไม่?',
        a: 'ได้ครับ เราผสานการวิเคราะห์ข้อมูลด้วย AI เข้ากับเครือข่ายผู้บริหารและที่ปรึกษาในพื้นที่ เพื่อคัดกรองรายชื่อ ติดต่อประสานงาน และนัดหมายเจรจาธุรกิจ B2B ให้ครบวงจร',
      },
      {
        q: 'สามารถช่วยประสานงานกับหน่วยงานภาครัฐหรือสมาคมอุตสาหกรรมได้หรือไม่?',
        a: 'ได้ครับ จากประสบการณ์ทำงานร่วมกับ JETRO, NIA หน่วยงานรัฐ สมาคมอุตสาหกรรม และมหาวิทยาลัย เราสามารถช่วยเชื่อมโยงและออกแบบโครงการความร่วมมือได้อย่างเหมาะสม',
      },
      {
        q: 'นอกจากงานวิจัยแล้ว ดูแลไปถึงการเจรจาธุรกิจและการทดลองตลาดด้วยหรือไม่?',
        a: 'ดูแลครบวงจรครับ ตั้งแต่การวางกลยุทธ์ จัดนัดหมายพร้อมล่ามสองภาษา ทดสอบตลาดผ่านงานแสดงสินค้า ไปจนถึงติดตามผลหลังการประชุมและช่วง PoC',
      },
      {
        q: 'หากยังไม่มีเอกสารภาษาอังกฤษหรือภาษาไทย สามารถเริ่มปรึกษาได้หรือไม่?',
        a: 'ได้ครับ สามารถเริ่มจากเอกสารภาษาญี่ปุ่นที่มีอยู่ได้เลย ทีมงานจะช่วยเรียบเรียงจุดขายให้เหมาะกับผู้บริหารในไทย พร้อมจัดทำสื่อภาษาไทยและภาษาอังกฤษให้ครบ',
      },
      {
        q: 'รับดูแลการออกบูธแสดงสินค้าและจัดอีเวนต์ในไทยด้วยหรือไม่?',
        a: 'รับครับ เราดูแลแบบ One-stop ตั้งแต่ออกแบบและก่อสร้างบูธ ประชาสัมพันธ์ในพื้นที่ ไปจนถึงจัดจับคู่ธุรกิจในงานระดับนานาชาติ เช่น Techsauce และ ASEW',
      },
      {
        q: 'สามารถเริ่มต้นจากโครงการขนาดเล็ก (Small Start) ก่อนได้หรือไม่?',
        a: 'ได้ครับ เราสามารถออกแบบแผนเริ่มต้นแบบยืดหยุ่นตามงบประมาณ เช่น การตรวจสอบตลาดเบื้องต้น การสัมภาษณ์กลุ่มเป้าหมาย หรือการร่วมออกบูธเฉพาะกิจ',
      },
    ],
  };

  const SERVICES = {
    consulting: {
      id: 'consulting',
      num: '01',
      enLabel: 'BUSINESS CONSULTING',
      image: '../assets/images/home-v2/153a0.jpg',
      relatedWorks: ['work-1806', 'jetro-bangkok-startup-business-tour-in-japan', 'work-1829'],
      ja: {
        title: 'ビジネスコンサルティング',
        lead: 'タイで顧客・パートナー・商談機会をつくる。',
        desc: '日本企業のタイ市場参入、販路開拓、事業開発を支援する実行型チームです。AIを活用した市場・企業分析と、行政機関・業界団体・現地企業に精通した顧問ネットワークを活かし、顧客・パートナー開拓から商談、展示会出展、テストマーケティングまで伴走します。担当者に寄り添い、社内説明や現地対応の細かな課題まで柔軟に支えながら、タイでの事業展開を前へ進めます。',
        strengths: [
          { title: '売れる可能性を見極める', desc: 'AI分析と現地調査をもとに、タイ市場で狙うべき業界・企業・顧客像を明確にします。' },
          { title: '会うべき相手につなぐ', desc: '行政機関・業界団体・現地企業に精通した顧問ネットワークを活かし、商談につながる接点をつくります。' },
          { title: '担当者に寄り添い、柔軟に伴走する', desc: '週次ミーティングや日々の相談を通じて、社内説明、商談準備、現地対応まで細やかに支援。大きな組織では拾いきれない現場の課題にも、柔軟に対応します。' },
        ],
      },
      en: {
        title: 'Business Consulting',
        lead: 'Creating real customers, partners, and B2B opportunities in Thailand.',
        desc: 'An execution-first team supporting Japanese companies entering and scaling in Thailand. Combining AI-driven market analysis with an advisor network spanning government agencies, industry associations, and local enterprises, we accompany you from partner discovery and B2B meetings to exhibitions and test marketing.',
        strengths: [
          { title: 'Validate Real Market Potential', desc: 'Combine AI analytics with primary local research to pinpoint the exact industries, companies, and buyers to target in Thailand.' },
          { title: 'Connect with the Right Decision-Makers', desc: 'Leverage our advisor network across public agencies, trade groups, and Thai enterprises to open high-trust business conversations.' },
          { title: 'Flexible, Hands-On Partnership', desc: 'Weekly check-ins and responsive daily support covering internal alignment, meeting prep, and on-the-ground challenges.' },
        ],
      },
      th: {
        title: 'ที่ปรึกษาธุรกิจ',
        lead: 'สร้างลูกค้า พันธมิตร และโอกาสเจรจาธุรกิจจริงในประเทศไทย',
        desc: 'ทีมปฏิบัติการที่สนับสนุนองค์กรญี่ปุ่นในการเข้าสู่ตลาดไทย ขยายช่องทางขาย และพัฒนาธุรกิจ ผสานการวิเคราะห์ตลาดด้วย AI เข้ากับเครือข่ายที่ปรึกษาด้านภาครัฐ สมาคมอุตสาหกรรม และองค์กรไทย ดูแลครบตั้งแต่ค้นหาพันธมิตร นัดหมายเจรจา ออกบูธแสดงสินค้า จนถึงการทดสอบตลาดจริง',
        strengths: [
          { title: 'มองเห็นโอกาสขายได้จริงในตลาดไทย', desc: 'ใช้การวิเคราะห์ด้วย AI ควบคู่กับข้อมูลภาคสนามเพื่อระบุอุตสาหกรรม องค์กร และกลุ่มลูกค้าเป้าหมายอย่างแม่นยำ' },
          { title: 'เชื่อมตรงถึงผู้มีอำนาจตัดสินใจ', desc: 'ใช้เครือข่ายที่ปรึกษาทั้งภาครัฐ สมาคม และบริษัทไทยเพื่อสร้างจุดเชื่อมต่อที่นำไปสู่การเจรจาธุรกิจจริง' },
          { title: 'ทำงานเคียงข้างอย่างยืดหยุ่น', desc: 'ประชุมติดตามงานทุกสัปดาห์และช่วยแก้โจทย์หน้างานอย่างใกล้ชิด ตั้งแต่การเตรียมข้อมูลภายในจนถึงการเจรจาในพื้นที่' },
        ],
      },
    },

    bd: {
      id: 'bd',
      num: '02',
      enLabel: 'JAPAN–THAILAND BUSINESS DEVELOPMENT',
      image: '../assets/images/home-v2/32a19.jpg',
      caseWork: 'work-1829',
      relatedWorks: ['work-1806', 'jetro-bangkok-startup-business-tour-in-japan', 'business-pitching-event'],
    },

    design: {
      id: 'design',
      num: '03',
      enLabel: 'DESIGN & MARKETING',
      image: '../assets/images/home-v2/def64.jpg',
      caseWork: 'scoutasia',
      relatedWorks: ['globalangle', 'hamanetsu', 'pola-sustainability-report-design'],
    },

    tech: {
      id: 'tech',
      num: '04',
      enLabel: 'TECHNOLOGY & AI',
      image: '../assets/images/home-v2/a7694.jpg',
      relatedWorks: ['work-1945', 'kohannosato', 'work-1800'],
    },

    events: {
      id: 'events',
      num: '05',
      enLabel: 'EVENTS & EXHIBITIONS',
      image: '../assets/images/home-v2/f0934.jpg',
      caseWork: 'tokyo-fukuoka-city-jetro',
      relatedWorks: ['jetro-bangkok-event-space-design', 'sumitomo', 'work-1358'],
    },

    research: {
      id: 'research',
      num: '06',
      enLabel: 'RESEARCH & INNOVATION',
      image: '../assets/images/home-v2/c0985.jpg',
      relatedWorks: ['work-1829', 'dx', 'greencarbon'],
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
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス・事例資料（PDF）',
      pf_recruit: '募集職種を見る',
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
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Services and case studies (PDF)',
      pf_recruit: 'See open positions',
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
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'เอกสารบริการและผลงาน (PDF)',
      pf_recruit: 'ดูตำแหน่งที่เปิดรับ',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
      deliver: 'ตัวอย่างสิ่งที่ส่งมอบ',
      all_services: 'ดูบริการทั้งหมด',
    },
  };

  const ID_ALIAS = {
    bizdev: 'bd',
    ai: 'tech',
  };
  const params = new URLSearchParams(window.location.search);
  const rawId = (params.get('id') || '').toLowerCase();
  const normalizedId = ID_ALIAS[rawId] || rawId;
  const serviceId = SERVICES[normalizedId] ? normalizedId : 'consulting';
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

  const COPY = (window.SERVICE_COPY || {})[serviceId];
  const esc = (text) => String(text).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  // names and sizes that must not break in the middle
  const keep = (text) => esc(text).replace(/ScoutAsia|800 ?× ?800|Techsauce 2025|DX・AI/g, '<span class="sd-keep">$&</span>');
  const MID_TITLE = { ja: 'ご相談の前に', en: 'Where to start', th: 'ก่อนปรึกษาเรา' };
  const SECTION_EN = { strengths_sub: 'Strengths', support_sub: 'Support', case_sub: 'Case study', works_sub: 'Related works' };

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    const copy = COPY && (COPY[currentLang] || COPY.ja);
    const content = copy || service[currentLang] || service.ja;
    document.documentElement.lang = currentLang;
    document.title = copy ? copy.pageTitle : `${content.title} | ALT Design Office`;
    const metaEl = document.querySelector('meta[name="description"]');
    if (metaEl && copy) metaEl.content = copy.pageDesc;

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
    if (copy) {
      document.querySelector('.sd-mid-cta-desc').textContent = copy.ctaDesc;
      document.querySelector('.sd-mid-cta-btn span').textContent = copy.ctaBtn;
      document.querySelector('.sd-mid-cta-title').textContent = MID_TITLE[currentLang] || MID_TITLE.ja;
    }

    // Hero
    bcEl.textContent = service.enLabel;
    eyebrowEl.textContent = `${service.num} · ${currentLang === 'en' ? 'SERVICE' : service.enLabel}`;
    titleEl.textContent = content.title;
    leadEl.textContent = content.lead || '';
    descEl.textContent = content.desc;
    heroImgEl.src = service.image;
    heroImgEl.alt = content.title;

    // Strengths (3 cards)
    strengthsGridEl.innerHTML = content.strengths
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
    const defSupport = DEFAULT_SUPPORT[currentLang] || DEFAULT_SUPPORT.ja;
    const supportList = copy ? copy.support : (SUPPORT_SPLIT[serviceId] || []).map((i) => defSupport[i]);
    supportGridEl.innerHTML = supportList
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
    if (copy) {
      supportGridEl.insertAdjacentHTML('beforeend', `
          <div class="sd-deliver">
            <h3 class="sd-support-title">${esc(ui.deliver)}</h3>
            <p class="sd-support-desc">${esc(copy.deliver)}</p>
          </div>`);
    }

    // Case Study: picture (link to the project) and text; without a project, two columns of text
    const ALL_WORKS = window.ALT_WORKS || [];
    const caseWork = ALL_WORKS.find((x) => x.id === service.caseWork);
    const cs = copy ? copy.case : DEFAULT_CASE[currentLang] || DEFAULT_CASE.ja;
    const caseIntro = `
        <h3 class="sd-case-title">${keep(cs.title)}</h3>
        <p class="sd-case-text">${esc(cs.overview)}</p>`;
    const caseDetail = `
        <h4 class="sd-case-subhead">${ui.case_challenge}</h4>
        <p class="sd-case-text">${esc(cs.challenge)}</p>
        <h4 class="sd-case-subhead">${ui.case_scope}</h4>
        <p class="sd-case-text">${esc(cs.scope)}</p>`;
    if (copy && !caseWork) {
      caseGridEl.innerHTML = `
      <div class="sd-case-body sd-intro">${caseIntro}
        ${cs.news ? `<a class="sd-more" href="news-detail.html?id=260501">${esc(cs.news)} →</a>` : ''}
      </div>
      <div class="sd-case-body">${caseDetail}</div>`;
    } else {
      const src = new URL(caseWork ? caseWork.image : DEFAULT_CASE.image, window.location.href).href;
      const img = `<img src="${src}" alt="${esc(cs.title)}" loading="lazy" />`;
      const bg = `style="--case-bg:url('${src}')"`;
      caseGridEl.innerHTML = `
      ${caseWork ? `<a class="sd-case-media is-${serviceId}" ${bg} href="work-detail.html?id=${caseWork.id}">${img}</a>` : `<div class="sd-case-media" ${bg}>${img}</div>`}
      <div class="sd-case-body">${caseIntro}${caseDetail}</div>`;
    }

    // Related Works (3 cards)
    worksGridEl.innerHTML = service.relatedWorks
      .map((wid) => ALL_WORKS.find((x) => x.id === wid))
      .filter(Boolean)
      .map((w) => {
        const d = w[currentLang] || w.en || w.ja;
        const wTitle = d.title;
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
    const faqs = copy ? copy.faqs : DEFAULT_FAQS[currentLang] || DEFAULT_FAQS.ja;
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
