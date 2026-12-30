(() => {
  'use strict';

  // Support Scope per service (from alt-design.tech service pages)
  const SUPPORT_BY_SERVICE = {
  "events": {
    "ja": [
      {
        "title": "企画・コンセプト設計",
        "desc": "イベントの目的、対象者、伝えるべきメッセージを整理し、来場者や関係者にとって魅力的に見える企画へ設計します。"
      },
      {
        "title": "会場選定・空間設計",
        "desc": "イベントの目的や来場者層に合わせて、会場候補の選定、動線、見え方、必要設備を整理します。"
      },
      {
        "title": "登壇者・プログラム設計",
        "desc": "テーマに合う登壇者候補の選定、セッション構成、タイムテーブル、交流会の流れまで設計します。"
      },
      {
        "title": "関係者・業者調整",
        "desc": "主催者、協賛企業、登壇者、会場、施工会社、印刷会社、機材業者など、関係者との調整を支援します。"
      },
      {
        "title": "ブース・制作物デザイン",
        "desc": "ブース、パネル、サイン、配布資料、告知画像、Web、申込フォームなど、イベントに必要な制作物をまとめて制作します。"
      },
      {
        "title": "当日運営・通訳対応",
        "desc": "受付、誘導、登壇者対応、通訳、進行補助など、現場で必要な運営を支援します。"
      },
      {
        "title": "記録・フォローアップ",
        "desc": "来場者情報、商談内容、当日の反応を整理し、終了後の営業・広報活動につなげます。"
      }
    ],
    "en": [
      {
        "title": "Concept & Strategic Planning",
        "desc": "We clarify the core objectives, target profiles, and key takeaways of your event, structuring a concept that resonates powerfully with attendees and stakeholders alike."
      },
      {
        "title": "Venue Sourcing & Spatial Layout",
        "desc": "We identify and secure ideal venues aligned with your brand image and audience size, optimizing space planning, technical logistics, and visual impacts."
      },
      {
        "title": "Speaker & Program Architecture",
        "desc": "We help identify and secure relevant speakers, structure panel themes, organize optimal timetables, and manage networking sessions."
      },
      {
        "title": "Stakeholder & Vendor Alignment",
        "desc": "We manage the moving parts across hosts, corporate sponsors, guest speakers, venues, booth contractors, printers, and technical AV vendors."
      },
      {
        "title": "Booth Marketing Asset Design",
        "desc": "provide unified creative production for everything your event demands—including custom booths, backdrops, signage, brochures, digital promotional assets, websites, and registration forms."
      },
      {
        "title": "On-Site Management & Interpretation",
        "desc": "We provide total on-the-ground execution including guest check-in, traffic direction, speaker coordination, live interpretation, and technical troubleshooting."
      },
      {
        "title": "Analytics & Follow-Up Lead Management",
        "desc": "We organize attendee data, analyze business inquiries, and synthesize guest feedback to ensure the momentum translates into direct sales pipelines or reporting metrics."
      }
    ],
    "th": [
      {
        "title": "การวางแผนและออกแบบคอนเซ็ปต์",
        "desc": "กำหนดวัตถุประสงค์ กลุ่มเป้าหมาย และสารสำคัญของงาน แล้วออกแบบเป็นคอนเซ็ปต์ที่ดึงดูดทั้งผู้เข้าร่วมและผู้เกี่ยวข้อง"
      },
      {
        "title": "การเลือกสถานที่และออกแบบพื้นที่",
        "desc": "คัดเลือกสถานที่ที่เหมาะกับวัตถุประสงค์และกลุ่มผู้เข้าร่วม พร้อมจัดระบบเส้นทางเดิน การมองเห็น และอุปกรณ์ที่จำเป็น"
      },
      {
        "title": "การออกแบบวิทยากรและโปรแกรม",
        "desc": "คัดเลือกวิทยากรที่เข้ากับธีม วางโครงสร้างเซสชัน ตารางเวลา และลำดับกิจกรรมเครือข่ายสัมพันธ์"
      },
      {
        "title": "การประสานงานผู้เกี่ยวข้องและผู้รับเหมา",
        "desc": "ช่วยประสานงานกับผู้จัดงาน สปอนเซอร์ วิทยากร สถานที่ ผู้รับเหมาก่อสร้าง โรงพิมพ์ และผู้ให้บริการอุปกรณ์"
      },
      {
        "title": "ออกแบบบูธและสื่อสิ่งพิมพ์",
        "desc": "จัดทำบูธ แผง ป้าย เอกสารแจก ภาพประชาสัมพันธ์ เว็บไซต์ และแบบฟอร์มลงทะเบียนที่งานต้องใช้ในที่เดียว"
      },
      {
        "title": "การดำเนินงานหน้างานและล่าม",
        "desc": "ดูแลงานหน้างาน ทั้งการต้อนรับ การนำทาง การดูแลวิทยากร ล่าม และการช่วยควบคุมลำดับงาน"
      },
      {
        "title": "การบันทึกผลและการติดตามผล",
        "desc": "รวบรวมข้อมูลผู้เข้าชม เนื้อหาการเจรจา และปฏิกิริยาในวันงาน เพื่อต่อยอดการขายและการประชาสัมพันธ์หลังงานจบ"
      }
    ]
  },
  "design": {
    "ja": [
      {
        "title": "Webサイト制作・リニューアル",
        "desc": "企業サイト、サービスサイト、採用サイト、LPなどを、目的に合わせて設計・制作します。"
      },
      {
        "title": "多言語サイト制作",
        "desc": "日本語・英語・タイ語に対応し、現地ユーザーに伝わる内容へ調整します。"
      },
      {
        "title": "情報設計・ライティング改善",
        "desc": "サービスの強みや問い合わせ導線を整理し、成果につながる構成に整えます。"
      }
    ],
    "en": [
      {
        "title": "Website Production & Renewal",
        "desc": "We design and build corporate sites, service platforms, recruitment pages, and landing pages tailored precisely to your business objectives."
      },
      {
        "title": "Multi-lingual Website Development",
        "desc": "Supporting Japanese, English, and Thai, we adapt and optimize your core messaging to ensure it is understood by local audiences."
      },
      {
        "title": "Information Architecture & Copywriting Optimization",
        "desc": "We clarify your unique value proposition and streamline user pathways to turn traffic into measurable business results."
      }
    ],
    "th": [
      {
        "title": "จัดทำและปรับปรุงเว็บไซต์",
        "desc": "ออกแบบและพัฒนาเว็บไซต์องค์กร เว็บไซต์บริการ เว็บไซต์รับสมัครงาน และแลนดิ้งเพจให้ตรงกับวัตถุประสงค์"
      },
      {
        "title": "เว็บไซต์หลายภาษา",
        "desc": "รองรับภาษาญี่ปุ่น อังกฤษ และไทย ปรับเนื้อหาให้ผู้ใช้ในพื้นที่เข้าใจได้จริง"
      },
      {
        "title": "การออกแบบข้อมูลและการปรับเนื้อหา",
        "desc": "จัดระเบียบจุดแข็งของบริการและเส้นทางการติดต่อ ให้เป็นโครงสร้างที่นำไปสู่ผลลัพธ์"
      }
    ]
  },
  "tech": {
    "ja": [
      {
        "title": "WordPress・STUDIO・CMS構築",
        "desc": "更新しやすさ、運用体制、予算に合わせて最適な制作方法をご提案します。"
      },
      {
        "title": "既存サイトの改修・保守",
        "desc": "他社制作サイトの修正、ページ追加、不具合対応、更新運用まで対応します。"
      },
      {
        "title": "オフショア制作支援",
        "desc": "日本の制作会社・広告会社向けに、デザイン、実装、多言語化、運用更新を支援します。"
      }
    ],
    "en": [
      {
        "title": "WordPress, STUDIO, & CMS Implementation",
        "desc": "We recommend the ideal platform based on your required update frequency, internal operational workflow, and budget."
      },
      {
        "title": "Existing Website Maintenance & Optimization",
        "desc": "From minor layout adjustments and new page additions to troubleshooting and content updates, we handle sites built by other agencies."
      },
      {
        "title": "Offshore Production Support",
        "desc": "We support Japanese production and advertising agencies by executing high-quality design, development, localization, and maintenance."
      }
    ],
    "th": [
      {
        "title": "WordPress · STUDIO · CMS",
        "desc": "เสนอวิธีการพัฒนาที่เหมาะสมที่สุดตามความสะดวกในการอัปเดต ทีมที่ดูแล และงบประมาณ"
      },
      {
        "title": "แก้ไขและดูแลเว็บไซต์เดิม",
        "desc": "รับแก้ไขเว็บไซต์ที่บริษัทอื่นทำไว้ เพิ่มหน้า แก้ข้อบกพร่อง และดูแลการอัปเดต"
      },
      {
        "title": "สนับสนุนงานผลิตแบบออฟชอร์",
        "desc": "สนับสนุนบริษัทผลิตและเอเจนซีโฆษณาญี่ปุ่น ทั้งงานออกแบบ พัฒนา หลายภาษา และอัปเดตดูแล"
      }
    ]
  }
};
  const SUPPORT_SPLIT = { consulting: [0, 4, 6], bd: [1, 3], research: [2, 5] };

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
    image: '../assets/images/service-detail/case-study.jpg',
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
      relatedWorks: ['orix', 'robit', 'itomikan'],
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
      enLabel: 'BUSINESS DEVELOPMENT',
      image: '../assets/images/home-v2/32a19.jpg',
      caseStudy: {
        image: "https://alt-design.tech/wp-content/uploads/2026/06/IMG_7429-rotated.jpeg",
        ja: {"title": "製造業向けDX・AIビジネスマッチング支援", "overview": "日本企業が持つDX・AI関連ソリューションと、タイの製造業・産業支援機関をつなぐビジネスマッチングを支援しました。現地ニーズの整理から、人選、候補企業の抽出支援、セミナー・商談設計、関係機関との調整まで行い、タイ市場で商談につながる接点づくりを進めました。", "challenge": "日本企業側には、製造業向けのDX・AIソリューションや業務改善技術がある一方で、タイ市場でどの業界・企業に提案すべきか、どのような課題に対して価値を伝えるべきかを整理する必要がありました。また、タイの製造業では、省人化、品質管理、業務効率化、データ活用、人材不足への対応などに関心が高まっているものの、日本企業が直接アプローチするには、現地企業の課題感や意思決定者への接点づくりが大きな課題となっていました。", "scope": "日本企業のソリューション内容を整理し、タイ製造業側の課題や導入ニーズを調査しました。AIを活用した企業・業界分析に加え、現地の行政機関、業界団体、産業支援機関とのネットワークを活用し、商談候補となる企業・団体を抽出しました。さらに、候補企業へのアプローチ、セミナーや商談会の設計、提案内容の整理、現地関係者との調整まで対応。単なる企業リスト作成ではなく、タイ側のニーズを踏まえて、誰に、何を、どのように提案すべきかを整理しながら、ビジネスマッチングを進めました。"},
        en: {"title": "DX & GX Business Matchmaking for the Manufacturing Sector", "overview": "We provide business matching support connecting Japanese companies' DX (Digital Transformation) and GX (Green Transformation) solutions with the Thai manufacturing industry and industrial support organizations.", "challenge": "While there is a growing interest in labor-saving, operational efficiency, energy management, and decarbonization in the Thai manufacturing industry, it was difficult for Japanese companies to determine which industries and companies to target and who they should meet. Furthermore, rather than simply creating a list of companies, there was a need to understand local needs and design ongoing touchpoints that lead to seminars and business negotiations.", "scope": "We organized the details of the Japanese companies' solutions and investigated the challenges and implementation needs of the Thai manufacturing side. By combining AI-driven company and industry analysis with our network of local government agencies, industry associations, and support organizations, we are shortlisting candidate companies and organizations for business negotiations. Additionally, with an eye toward creating touchpoints around pre-seminars, business meetings, and exhibitions, we are supporting the design of business matching by organizing who to target, what to communicate, and how to deliver the message."},
        th: {"title": "สนับสนุนการจับคู่ธุรกิจ DX และ AI สำหรับอุตสาหกรรมการผลิต", "overview": "สนับสนุนการจับคู่ธุรกิจที่เชื่อมโซลูชัน DX และ AI ของบริษัทญี่ปุ่นกับผู้ผลิตและหน่วยงานส่งเสริมอุตสาหกรรมของไทย ตั้งแต่รวบรวมความต้องการในพื้นที่ คัดเลือกบุคคลและบริษัทเป้าหมาย ออกแบบสัมมนาและการเจรจา จนถึงประสานงานกับหน่วยงานที่เกี่ยวข้อง", "challenge": "บริษัทญี่ปุ่นมีโซลูชันและเทคโนโลยีสำหรับภาคการผลิต แต่ยังต้องจัดระเบียบว่าควรเสนอให้อุตสาหกรรมและบริษัทใดในไทย และสื่อคุณค่าต่อโจทย์ใด การเข้าถึงปัญหาจริงของบริษัทไทยและผู้มีอำนาจตัดสินใจโดยตรงจึงเป็นความท้าทายสำคัญ", "scope": "สำรวจโจทย์และความต้องการของผู้ผลิตไทย วิเคราะห์บริษัทและอุตสาหกรรมด้วย AI ร่วมกับเครือข่ายหน่วยงานรัฐและสมาคมอุตสาหกรรมเพื่อคัดเลือกผู้ที่ควรเจรจา พร้อมติดต่อประสานงาน ออกแบบสัมมนาและงานเจรจาธุรกิจ และจัดเตรียมเนื้อหาข้อเสนอ"},
      },
      relatedWorks: ['work-1806', 'jetro-bangkok-startup-business-tour-in-japan', 'business-pitching-event'],
      ja: {
        title: '事業開発・販路開拓',
        lead: '現地パートナー探索からB2B商談・契約獲得まで一気通貫。',
        desc: '現地パートナー探索、バイリンガル・アウトリーチ、経営層・決裁者とのB2B商談アレンジ、展示会連携から継続的な市場開拓まで伴走します。',
        strengths: [
          { title: '現地パートナー・販売代理店探索', desc: '業界ネットワークを活かし、貴社商材に最適なタイ現地パートナー候補をリストアップ・検証します。' },
          { title: 'バイリンガル・アウトリーチと商談設定', desc: 'タイ語・英語での初期アプローチから意思決定者との個別商談アレンジまで代行・伴走します。' },
          { title: '商談同席・通訳・継続フォローアップ', desc: '商習慣を踏まえた商談進行と事後フォローにより、PoC・契約締結まで着実に前進させます。' },
        ],
      },
      en: {
        title: 'Business Development',
        lead: 'From local partner discovery to executive B2B meetings and deals.',
        desc: 'Hands-on partner discovery, bilingual outreach, executive B2B meeting arrangement, and sustained market expansion across Thailand.',
        strengths: [
          { title: 'Local Partner & Distributor Scouting', desc: 'Curated shortlists of vetted Thai corporate partners, integrators, and distribution channels.' },
          { title: 'Bilingual Outreach & Meeting Setup', desc: 'Localized Thai/English outreach campaigns that secure direct meetings with decision-makers.' },
          { title: 'Executive Facilitation & Follow-Up', desc: 'Context-aware interpretation and structured post-meeting follow-up through PoC and contract.' },
        ],
      },
      th: {
        title: 'พัฒนาธุรกิจและขยายช่องทางตลาด',
        lead: 'ค้นหาพันธมิตร นัดหมายผู้บริหาร และติดตามผลจนเกิดดีลจริงในไทย',
        desc: 'ค้นหาพันธมิตรทางธุรกิจในไทย ติดต่อกลุ่มเป้าหมายสองภาษา นัดหมายเจรจา B2B และติดตามผลอย่างต่อเนื่องจนเกิดความร่วมมือจริง',
        strengths: [
          { title: 'ค้นหาพาร์ทเนอร์และตัวแทนจำหน่าย', desc: 'คัดกรองและเชื่อมโยงองค์กรพันธมิตรในไทยที่ตรงกับศักยภาพของสินค้าและบริการ' },
          { title: 'ติดต่อประสานงานสองภาษาและนัดหมายผู้บริหาร', desc: 'สื่อสารภาษาไทย–อังกฤษอย่างมืออาชีพเพื่อสร้างนัดหมายกับผู้มีอำนาจตัดสินใจโดยตรง' },
          { title: 'ร่วมเจรจาธุรกิจ ล่าม และติดตามผลหลังการประชุม', desc: 'ช่วยดำเนินบทสนทนาที่เข้าใจบริบทธุรกิจไทย–ญี่ปุ่นจนก้าวสู่ขั้นทดลองงานและลงนามสัญญา' },
        ],
      },
    },

    design: {
      id: 'design',
      num: '03',
      enLabel: 'DESIGN & MARKETING',
      image: '../assets/images/home-v2/def64.jpg',
      caseStudy: {
        image: "https://alt-design.tech/wp-content/uploads/2024/09/Sq-69.jpg",
        ja: {"title": "SaaSサービスの3言語サイト制作", "overview": "専門性の高いSaaSサービスを、初めて見る企業担当者にも伝わる形に整理し、日本語・英語・タイ語の3言語サイトとして制作しました。見た目のデザインだけでなく、サービス理解、問い合わせ導線、営業活動での使いやすさまで設計。デジタルマーケティング領域で著名な上場企業との協業で培った改善視点を活かし、伝わることと成果につながることの両立を目指しました。", "challenge": "タイ進出日系企業の専門性の高いサービス内容を、国内外の企業担当者に分かりやすく伝える必要がありました。また、日本本社、海外拠点、現地企業など、異なる立場のユーザーに向けて、サービスの価値や相談導線を整理する必要がありました。", "scope": "サービス内容、対象企業、導入メリットを整理し、Webサイトの構成、デザイン、実装、多言語対応まで一貫して対応しました。また、日本語の内容をそのまま翻訳するのではなく、英語・タイ語でも伝わりやすい表現と構成に調整しています。"},
        en: {"title": "Trilingual Website Production for Decarbonization Management Support Service", "overview": "We created a service website available in Japanese, English, and Thai for a decarbonization management support service provided by a Japanese company.", "challenge": "There was a need to clearly communicate highly specialized service content to corporate representatives both domestically and internationally. Additionally, it was necessary to organize the service's value and consultation pathways for users in different positions, such as the Japanese headquarters, overseas branches, and local companies.", "scope": "We organized the service content, target companies, and implementation benefits, providing comprehensive support that covered website structure, design, implementation, and multilingual support. Rather than simply translating the Japanese content directly, we adjusted the expressions and structure to ensure they were easily understood in English and Thai."},
        th: {"title": "จัดทำเว็บไซต์ 3 ภาษาสำหรับบริการ SaaS", "overview": "เรียบเรียงบริการ SaaS ที่มีความเฉพาะทางสูงให้ผู้อ่านครั้งแรกเข้าใจได้ และจัดทำเป็นเว็บไซต์ภาษาญี่ปุ่น อังกฤษ และไทย โดยออกแบบทั้งความเข้าใจในบริการ เส้นทางสู่การติดต่อ และการนำไปใช้ในงานขาย", "challenge": "ต้องสื่อสารบริการเฉพาะทางของบริษัทญี่ปุ่นในไทยให้ผู้รับผิดชอบทั้งในและต่างประเทศเข้าใจง่าย และจัดระเบียบคุณค่าของบริการกับช่องทางปรึกษาสำหรับผู้ใช้ที่มีบทบาทต่างกัน ทั้งสำนักงานใหญ่ญี่ปุ่น สาขาต่างประเทศ และบริษัทท้องถิ่น", "scope": "จัดระเบียบเนื้อหาบริการ กลุ่มเป้าหมาย และประโยชน์ที่ได้รับ ดูแลครบตั้งแต่โครงสร้างเว็บ ดีไซน์ การพัฒนา และหลายภาษา โดยปรับสำนวนให้เข้าใจง่ายในภาษาอังกฤษและไทย ไม่ใช่แปลตรงตัว"},
      },
      relatedWorks: ['globalangle', 'hamanetsu', 'pola-sustainability-report-design'],
      ja: {
        title: 'デザイン・マーケティング',
        lead: '日本品質のブランド力を、タイ市場で伝わる体験へ。',
        desc: 'ブランド戦略、多言語ウェブサイト制作、ローカライズ、リード獲得施策、コミュニケーション設計を統合的に提供します。',
        strengths: [
          { title: '多言語ウェブサイト・LP企画制作', desc: '日本語・タイ語・英語に対応し、JIS準拠アクセシビリティとCV導線を兼ね備えたWeb体験を構築します。' },
          { title: 'ブランドローカライズ・カタログ制作', desc: '日本のブランド価値を損なわず、タイ現地の感性とビジネス文脈に響くクリエイティブへ昇華します。' },
          { title: 'デジタルマーケティング・データ解析', desc: 'GA4解析・SEO・広告運用・SNS施策を通じて、継続的なリード獲得と改善（PDCA）を支援します。' },
        ],
      },
      en: {
        title: 'Design & Marketing',
        lead: 'Translating Japanese brand craft into high-converting local experiences.',
        desc: 'Brand strategy, multilingual websites, cultural localization, lead generation campaigns, and integrated communications.',
        strengths: [
          { title: 'Multilingual Websites & Landing Pages', desc: 'JP/TH/EN digital platforms engineered for JIS accessibility, clarity, and high conversion.' },
          { title: 'Brand Localization & Catalog Design', desc: 'Adapting Japanese brand craft into visuals and messaging that resonate naturally in Thailand.' },
          { title: 'Digital Marketing & Analytics (PDCA)', desc: 'GA4 analytics, multilingual SEO, and targeted campaigns backed by monthly data reviews.' },
        ],
      },
      th: {
        title: 'ดีไซน์และการตลาด (Design & Marketing)',
        lead: 'ยกระดับแบรนด์ญี่ปุ่นสู่ประสบการณ์ที่สื่อสารได้ตรงใจตลาดไทย',
        desc: 'วางกลยุทธ์แบรนด์ ออกแบบพัฒนาเว็บไซต์หลายภาษา โลคัลไลเซชัน การตลาดดิจิทัล และการสื่อสารครบวงจร',
        strengths: [
          { title: 'ออกแบบและพัฒนาเว็บไซต์หลายภาษา (JP / TH / EN)', desc: 'โครงสร้างเว็บมาตรฐาน Accessibility (JIS) ที่เน้นความชัดเจนและเพิ่มอัตราการติดต่อธุรกิจ' },
          { title: 'โลคัลไลเซชันแบรนด์และออกแบบแคตตาล็อก', desc: 'ปรับภาพลักษณ์และข้อความจากญี่ปุ่นให้เข้าถึงกลุ่มลูกค้าไทยได้อย่างเป็นธรรมชาติ' },
          { title: 'การตลาดดิจิทัลและวิเคราะห์ข้อมูล (PDCA)', desc: 'วางระบบ GA4, SEO หลายภาษา และแคมเปญสร้างลีดพร้อมสรุปผลเพื่อพัฒนาต่อเนื่องทุกเดือน' },
        ],
      },
    },

    tech: {
      id: 'tech',
      num: '04',
      enLabel: 'TECHNOLOGY & AI',
      image: '../assets/images/home-v2/a7694.jpg',
      caseStudy: {
        image: "https://alt-design.tech/wp-content/uploads/2026/01/Instagram-post-96-1-1920x2400.jpg",
        ja: {"title": "STUDIOを活用したランディングページ制作", "overview": "STUDIOを活用し、短期間で公開できるだけでなく、公開後も更新しやすいランディングページを制作しました。サービスの魅力が伝わる構成、デザイン、問い合わせ導線まで整理し、スピード感とデザイン品質、運用しやすさを両立。広告や営業活動にも使いやすいページとして設計しました。", "challenge": "限られた期間の中で、サービスの特徴や導入メリットを分かりやすく伝え、問い合わせにつながるページとして公開する必要がありました。また、公開後も文章修正や実績追加を社内で行えるよう、運用しやすい構成が求められていました。", "scope": "サービス内容、対象ユーザー、問い合わせ導線を整理し、ページ構成、デザイン、Studioでの実装まで対応しました。テンプレートをそのまま使うのではなく、サービスの強みが伝わるように、見出し、写真、余白、ボタン配置まで調整しました。"},
        en: {"title": "Service Website Production Utilizing Studio", "overview": "We utilized Studio to create a service website that could be published in a short timeframe and is easy to operate.", "challenge": "We needed to clearly organize the service content and launch a website that leads to inquiries within a limited timeframe. Furthermore, there was a demand for a structure that could be easily updated internally after publication.", "scope": "We organized the service content, target audience, and inquiry pathways, handling everything from structure and design to implementation in Studio. We designed a site that balances ease of updating with visual clarity, making it easy to utilize for sales activities as well."},
        th: {"title": "จัดทำแลนดิ้งเพจด้วย STUDIO", "overview": "จัดทำแลนดิ้งเพจด้วย STUDIO ที่เผยแพร่ได้ในเวลาสั้นและอัปเดตต่อได้ง่าย วางโครงสร้าง ดีไซน์ และเส้นทางสู่การติดต่อให้เห็นจุดเด่นของบริการ เหมาะสำหรับใช้กับโฆษณาและงานขาย", "challenge": "ต้องสื่อจุดเด่นและประโยชน์ของบริการให้เข้าใจง่ายและเปิดตัวเป็นหน้าเว็บที่นำไปสู่การติดต่อภายในเวลาจำกัด พร้อมโครงสร้างที่ทีมภายในแก้ข้อความและเพิ่มผลงานเองได้", "scope": "จัดระเบียบเนื้อหาบริการ กลุ่มผู้ใช้ และช่องทางติดต่อ ดูแลโครงสร้างหน้า ดีไซน์ และการพัฒนาบน Studio โดยไม่ใช้เทมเพลตตรง ๆ แต่ปรับหัวข้อ ภาพถ่าย ระยะห่าง และปุ่มให้สื่อจุดแข็งของบริการ"},
      },
      relatedWorks: ['work-1945', 'kohannosato', 'work-1800'],
      ja: {
        title: 'テクノロジー・AI活用',
        lead: '現場で使えるAIワークフローとデータ基盤を日タイ連携で実装。',
        desc: 'デジタルトランスフォーメーション（DX）、AI活用ワークフロー、業務自動化、システム構築を推進します。',
        strengths: [
          { title: 'AIコンシェルジュ・業務自動化実装', desc: '多言語AIチャットボット、社内ナレッジ検索、定型業務の自動化ワークフローを現場仕様で構築します。' },
          { title: 'データ分析基盤・ダッシュボード開発', desc: 'Web・展示会・営業データを統合し、経営判断を加速するリアルタイム可視化基盤を設計します。' },
          { title: '日タイハイブリッド開発・保守運用', desc: '日本品質の要件定義とタイ現地エンジニアの機動力で、スピードと安定性を両立します。' },
        ],
      },
      en: {
        title: 'Technology & AI',
        lead: 'Practical AI workflows and data systems built by Japan–Thailand engineers.',
        desc: 'Digital transformation (DX), AI-enabled workflows, business automation, and bilingual custom system development.',
        strengths: [
          { title: 'AI Assistants & Workflow Automation', desc: 'Multilingual AI concierges, knowledge search, and automated operational workflows.' },
          { title: 'Data Analytics & Executive Dashboards', desc: 'Unified web, exhibition, and sales intelligence pipelines for faster business decisions.' },
          { title: 'Japan × Thailand Hybrid Engineering', desc: 'Combining Japanese specification rigor with agile Bangkok engineering and ongoing support.' },
        ],
      },
      th: {
        title: 'เทคโนโลยีและระบบ AI (Technology & AI)',
        lead: 'พัฒนาระบบ AI และโครงสร้างข้อมูลที่ใช้งานได้จริงโดยทีมวิศวกรไทย–ญี่ปุ่น',
        desc: 'ขับเคลื่อน Digital Transformation (DX) ออกแบบเวิร์กโฟลว์ AI ระบบอัตโนมัติ และการพัฒนาซอฟต์แวร์เฉพาะทาง',
        strengths: [
          { title: 'ระบบผู้ช่วย AI และเวิร์กโฟลว์อัตโนมัติ', desc: 'พัฒนาแชตบอต AI หลายภาษา ระบบสืบค้นข้อมูลองค์กร และระบบลดขั้นตอนงานซ้ำซ้อน' },
          { title: 'ระบบวิเคราะห์ข้อมูลและแดชบอร์ดผู้บริหาร', desc: 'รวมข้อมูลเว็บไซต์ งานแสดงสินค้า และงานขายมาแสดงผลแบบเรียลไทม์เพื่อช่วยตัดสินใจ' },
          { title: 'ทีมพัฒนาลูกผสมไทย–ญี่ปุ่น', desc: 'ผสานมาตรฐานการวางสเปกแบบญี่ปุ่นเข้ากับความคล่องตัวของวิศวกรในกรุงเทพฯ' },
        ],
      },
    },

    events: {
      id: 'events',
      num: '05',
      enLabel: 'EVENTS & EXHIBITIONS',
      image: '../assets/images/home-v2/f0934.jpg',
      caseStudy: {
        image: "https://alt-design.tech/wp-content/uploads/2026/06/image-4.jpg",
        ja: {"title": "Techsauce Global Summit ジャパンパビリオン・サイドイベント運営支援", "overview": "東南アジア最大級のIT・スタートアップイベント「Techsauce Global Summit 2025」において、東京都・福岡市・JETROが関わるジャパンパビリオンとサイドイベントの企画・運営を支援しました。", "challenge": "東京都、福岡市、JETROの各支援枠から複数の日本スタートアップが出展するため、自治体・公的機関・出展企業・会場関係者をまたいだ調整が必要でした。 また、日本企業の技術やサービスを東南アジアの企業・投資家に魅力的に伝え、ネットワーキングや商談機会につなげる場づくりが求められていました。", "scope": "施工企画段階から参画し、ジャパンパビリオンのブース設計、3Dデザイン、空間演出、施工管理、当日運営まで一貫して対応しました。 日本スタートアップと現地大手企業・投資家をつなぐビジネスマッチング支援も行い、面談調整からフォローアップまで支援しました。 サイドイベント「SUSHI PITCH」では、ステージ設計、空間演出、運営進行に加え、マグロ解体ショーや日本酒試飲などの文化的演出も取り入れ、参加者同士が交流しやすい場を設計しました。"},
        en: {"title": "Techsauce Global Summit: Japan Pavilion and Side Event Operations Support", "overview": "We supported the planning and operations of the Japan Pavilion and its official side events involving the Tokyo Metropolitan Government, Fukuoka City, and JETRO at \"Techsauce Global Summit 2025,\" one of Southeast Asia's largest IT and startup conferences.", "challenge": "Since multiple Japanese startups exhibited under different support tracks from Tokyo, Fukuoka, and JETRO, complex coordination was required across local governments, public organizations, exhibiting companies, and venue officials. There was a strong need to create an engaging environment that effectively communicated Japanese technologies and services to Southeast Asian corporations and investors, directly leading to networking and business opportunities.", "scope": "Joining the project from the construction planning phase, we provided end-to-end support covering booth design, 3D spatial layout, experiential production, construction management, and on-site operations for the Japan Pavilion. We facilitated business matchmaking to connect Japanese startups with prominent local enterprises and investors, managing everything from meeting coordination to post-event follow-ups. For the official side event, \"SUSHI PITCH,\" we designed the stage, managed spatial production, and directed the event flow. We also integrated cultural highlights, such as a live tuna-cutting show and sake tasting, to create an approachable and vibrant environment for networking."},
        th: {"title": "สนับสนุนการดำเนินงาน Japan Pavilion และ Side Event ในงาน Techsauce Global Summit", "overview": "สนับสนุนการวางแผนและดำเนินงาน Japan Pavilion และกิจกรรมคู่ขนานที่มีกรุงโตเกียว เมืองฟุกุโอกะ และ JETRO เข้าร่วม ในงาน Techsauce Global Summit 2025 หนึ่งในงานไอทีและสตาร์ทอัพที่ใหญ่ที่สุดในเอเชียตะวันออกเฉียงใต้", "challenge": "สตาร์ทอัพญี่ปุ่นหลายรายออกบูธภายใต้กรอบสนับสนุนที่ต่างกัน จึงต้องประสานงานข้ามหน่วยงานท้องถิ่น องค์กรรัฐ ผู้ออกบูธ และผู้จัดสถานที่ พร้อมสร้างพื้นที่ที่สื่อเทคโนโลยีญี่ปุ่นต่อบริษัทและนักลงทุนในภูมิภาคจนเกิดโอกาสเจรจา", "scope": "ร่วมตั้งแต่ขั้นวางแผนก่อสร้าง ดูแลออกแบบบูธ งาน 3D การจัดพื้นที่ คุมงานก่อสร้าง และดำเนินงานในวันงาน รวมถึงจับคู่ธุรกิจกับบริษัทและนักลงทุนไทย และจัดกิจกรรม SUSHI PITCH พร้อมโชว์แล่ปลาทูน่าและชิมสาเก"},
      },
      relatedWorks: ['jetro-bangkok-event-space-design', 'sumitomo', 'work-1358'],
      ja: {
        title: '展示会・イベント企画運営',
        lead: '空間設計から集客・ピッチ・B2B商談創出までワンストップで統括。',
        desc: 'ジャパンパビリオン、国際カンファレンス、ビジネスミッション、イベント制作およびビジネスマッチングを統括します。',
        strengths: [
          { title: 'パビリオン空間設計・施工・現地PR', desc: 'TechsauceやASEWなど大型展示会にて、建築的デザインと施工管理・集客施策を一貫提供します。' },
          { title: 'ピッチイベント・カンファレンス運営', desc: 'Sushi PitchやJETRO連続企画など、商談が生まれる体験設計・ステージ演出・バイリンガル進行を担当します。' },
          { title: '法人向けビジネスツアー（TATライセンス保有）', desc: 'タイ政府観光庁正式ライセンスのもと、企業訪問・視察ミッションを安全かつ戦略的に運営します。' },
        ],
      },
      en: {
        title: 'Events & Exhibitions',
        lead: 'End-to-end spatial direction, pitch production, and live B2B matchmaking.',
        desc: 'Japan Pavilions, international conferences, executive business missions, spatial production, and live B2B matchmaking.',
        strengths: [
          { title: 'Pavilion Design, Build & Local PR', desc: 'End-to-end architectural booth design, build supervision, and PR at Techsauce, ASEW, and BITEC.' },
          { title: 'Pitch Forums & Conference Production', desc: 'Interactive formats like Sushi Pitch and JETRO DX series designed for high-trust B2B networking.' },
          { title: 'Licensed Business Tours (TAT 11/14322)', desc: 'Curated corporate visit missions operated under our official Tourism Authority of Thailand license.' },
        ],
      },
      th: {
        title: 'งานแสดงสินค้าและอีเวนต์ (Events & Exhibitions)',
        lead: 'ออกแบบพื้นที่ จัดเวที Pitch และสร้างดีลธุรกิจ B2B ครบจบในที่เดียว',
        desc: 'บริหาร Japan Pavilion งานประชุมนานาชาติ คณะดูงานธุรกิจ ออกแบบพื้นที่ และจัดกิจกรรมจับคู่ธุรกิจครบวงจร',
        strengths: [
          { title: 'ออกแบบ ก่อสร้างบูธ และประชาสัมพันธ์ Pavilion', desc: 'ดูแลครบวงจรในงานระดับนานาชาติอย่าง Techsauce, ASEW และไบเทค บางนา' },
          { title: 'จัดเวที Pitch และงานสัมมนาธุรกิจ', desc: 'ออกแบบกิจกรรมอย่าง Sushi Pitch และซีรีส์ JETRO ให้เกิดการเจรจาธุรกิจจริง' },
          { title: 'จัดคณะดูงานองค์กร (ใบอนุญาต TAT 11/14322)', desc: 'วางแผนและนำคณะผู้บริหารดูงานองค์กรชั้นนำในไทยและญี่ปุ่นอย่างถูกกฎหมายและมืออาชีพ' },
        ],
      },
    },

    research: {
      id: 'research',
      num: '06',
      enLabel: 'RESEARCH & PARTNERSHIPS',
      image: '../assets/images/home-v2/c0985.jpg',
      caseStudy: {
        image: "https://alt-design.tech/wp-content/uploads/2026/06/IMG_3134-rotated.jpeg",
        ja: {"title": "JETROバンコク ジャパンパビリオン企画・運営支援", "overview": "東南アジア最大級のエネルギー展示会「Asia Sustainable Energy Week 2025」において、JETROバンコク主催のジャパンパビリオンを支援しました。", "challenge": "日本企業の脱炭素・エネルギー関連技術を、タイの政府機関、業界団体、現地企業に分かりやすく伝える必要がありました。複数の出展企業が参加する中で、ブース全体の見せ方、来場者導線、各社の展示内容、現場対応を短期間で整える必要がありました。", "scope": "ジャパンパビリオンの企画・コンセプト設計、ブースデザイン、施工管理、出展企業との調整、当日の現場運営まで対応しました。招待状、リーフレット、掲示物、タッチパネル内のデザイン・実装など、来場者に伝わる制作物もまとめて支援しました。また、政府機関・業界団体向けのPR活動、来場者への説明、英語・タイ語でのコミュニケーション対応も行いました。"},
        en: {"title": "JETRO Bangkok: Japan Pavilion Planning and Operations Support", "overview": "We supported the Japan Pavilion organized by JETRO Bangkok at \"Asia Sustainable Energy Week 2025,\" one of Southeast Asia's largest energy exhibitions.", "challenge": "There was a need to effectively communicate Japanese companies' decarbonization and energy-related technologies to Thai government agencies, industry associations, and local businesses. With multiple exhibiting companies participating, we had to coordinate the overall booth presentation, visitor flow, individual corporate exhibits, and on-site operations within a short timeframe.", "scope": "We handled everything from the initial planning and conceptual design of the Japan Pavilion to booth design, construction management, coordination with exhibiting companies, and on-site operations on the days of the event. We provided comprehensive support for visitor-facing materials, including the design and implementation of invitations, leaflets, signage, and touch-screen display content. Additionally, we managed PR activities targeting government agencies and industry groups, delivered presentations to visitors, and handled communications in both English and Thai."},
        th: {"title": "วางแผนและดำเนินงาน Japan Pavilion ให้ JETRO กรุงเทพฯ", "overview": "สนับสนุน Japan Pavilion ที่ JETRO กรุงเทพฯ จัดในงาน Asia Sustainable Energy Week 2025 งานแสดงพลังงานระดับแนวหน้าของเอเชียตะวันออกเฉียงใต้", "challenge": "ต้องสื่อเทคโนโลยีด้านลดคาร์บอนและพลังงานของบริษัทญี่ปุ่นให้หน่วยงานรัฐ สมาคมอุตสาหกรรม และบริษัทไทยเข้าใจง่าย พร้อมจัดรูปแบบบูธ เส้นทางผู้เข้าชม เนื้อหาของแต่ละบริษัท และงานหน้างานในเวลาสั้น", "scope": "ดูแลการวางแผนและคอนเซปต์ ออกแบบบูธ คุมงานก่อสร้าง ประสานผู้ออกบูธ และดำเนินงานในวันงาน รวมถึงบัตรเชิญ แผ่นพับ ป้าย หน้าจอสัมผัส งานประชาสัมพันธ์ และการสื่อสารภาษาอังกฤษและไทย"},
      },
      relatedWorks: ['work-1829', 'dx', 'greencarbon'],
      ja: {
        title: 'リサーチ・産官学連携',
        lead: '学術知見と現地フィールドを結び、日タイ共創エコシステムを構築。',
        desc: '産業リサーチ、大学・研究機関との学術連携、日タイのイノベーションエコシステム構築を支援します。',
        strengths: [
          { title: 'UXリサーチ・現地デプスインタビュー', desc: 'タイ現地ユーザーへの定性調査・行動観察を通じ、プロダクト改善と新規事業仮説を検証します。' },
          { title: '日タイ大学・研究機関との共同プロジェクト', desc: '大阪公立大学・チュラロンコン大学（UReC）等との連携基盤を活かし、産官学共創を推進します。' },
          { title: 'スタートアップ・自治体エコシステム連携', desc: '東京都・福岡市・NIA・JETRO等と協働し、国境を越えたオープンイノベーションの接点を創出します。' },
        ],
      },
      en: {
        title: 'Research & Partnerships',
        lead: 'Bridging academic rigor and local field insights across Japan and Thailand.',
        desc: 'Industry and UX research, university collaboration, and cross-border innovation ecosystem building between Japan and Thailand.',
        strengths: [
          { title: 'UX Research & Local User Interviews', desc: 'Qualitative field studies and behavioral testing in Thailand to validate products and services.' },
          { title: 'University & Academic Collaboration', desc: 'Bridging industry with Osaka Metropolitan University and Chulalongkorn University (UReC).' },
          { title: 'Public-Sector & Startup Ecosystems', desc: 'Connecting municipal innovation programs (Tokyo, Fukuoka, NIA, JETRO) with local partners.' },
        ],
      },
      th: {
        title: 'งานวิจัยและความร่วมมือ (Research & Partnerships)',
        lead: 'เชื่อมโยงองค์ความรู้ทางวิชาการกับข้อมูลภาคสนามเพื่อสร้างระบบนิเวศนวัตกรรม',
        desc: 'วิจัยอุตสาหกรรมและ UX ความร่วมมือกับมหาวิทยาลัยและสถาบันวิจัย รวมถึงการสร้างระบบนิเวศนวัตกรรมไทย–ญี่ปุ่น',
        strengths: [
          { title: 'วิจัย UX และสัมภาษณ์เชิงลึกผู้ใช้งานในไทย', desc: 'เก็บข้อมูลพฤติกรรมผู้ใช้จริงเพื่อทดสอบสมมติฐานผลิตภัณฑ์และยกระดับประสบการณ์ใช้งาน' },
          { title: 'ความร่วมมือกับมหาวิทยาลัยและสถาบันวิจัย', desc: 'เชื่อมโยงภาคธุรกิจกับจุฬาลงกรณ์มหาวิทยาลัยและ Osaka Metropolitan University (UReC)' },
          { title: 'เชื่อมเครือข่ายภาครัฐและสตาร์ทอัพ', desc: 'ร่วมมือกับกรุงโตเกียว ฟุกุโอกะ NIA และ JETRO เพื่อสร้างโอกาส Open Innovation ข้ามพรมแดน' },
        ],
      },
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
      img: '../assets/images/service-detail/rel-3.png',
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
      img: '../assets/images/service-detail/rel-1.png',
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
      img: '../assets/images/service-detail/rel-2.png',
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
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_about: '私たちについて',
      nav_company: '会社概要',
      nav_message: '代表ご挨拶',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '制作実績',
      nav_voice: 'お客様の声',
      nav_members: 'コアメンバー',
      nav_contact: 'お問い合わせ',
      cta_consult: 'このサービスについて相談する',
      strengths_sub: '— サービスの強みと特徴',
      support_sub: '— サポート内容',
      case_sub: '— 事例',
      case_challenge: '課題',
      case_scope: '支援内容',
      mid_cta_title: '何から始めるべきか、一緒に整理いたします。',
      mid_cta_desc: 'タイ市場開拓・Web制作・展示会など、まずはお気軽にご相談ください。',
      mid_cta_btn: 'お問い合わせする（無料）',
      works_sub: '— 関連実績',
      faq_sub: 'よくある質問',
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
      nav_contact: 'Contact',
      cta_consult: 'Consult on This Service',
      strengths_sub: '— Strengths & Advantages',
      support_sub: '— Support Scope',
      case_sub: '— Featured Case Study',
      case_challenge: 'Challenge',
      case_scope: 'Support Scope',
      mid_cta_title: 'Let’s clarify where to start together.',
      mid_cta_desc: 'Reach out anytime for Thailand market entry, web localization, or exhibitions.',
      mid_cta_btn: 'Contact Us (Free Consultation)',
      works_sub: '— Selected Projects',
      faq_sub: 'Frequently Asked Questions',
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
      nav_contact: 'ติดต่อเรา',
      cta_consult: 'ปรึกษาบริการนี้',
      strengths_sub: '— จุดแข็งและจุดเด่นของบริการ',
      support_sub: '— ขอบเขตการสนับสนุน',
      case_sub: '— กรณีศึกษา',
      case_challenge: 'โจทย์และความท้าทาย',
      case_scope: 'ขอบเขตการสนับสนุน',
      mid_cta_title: 'เริ่มต้นจากจุดไหนดี? ให้ทีมงานช่วยวางแผนไปด้วยกัน',
      mid_cta_desc: 'ปรึกษาเรื่องการขยายตลาดไทย ทำเว็บไซต์ หรือออกบูธแสดงสินค้าได้ฟรี',
      mid_cta_btn: 'ติดต่อปรึกษาทีมงาน (ฟรี)',
      works_sub: '— ผลงานที่เกี่ยวข้อง',
      faq_sub: 'คำถามที่พบบ่อย',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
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

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    const content = service[currentLang] || service.ja;
    document.documentElement.lang = currentLang;
    document.title = `${content.title} | ALT Design Office`;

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

    // Hero
    bcEl.textContent = service.enLabel;
    eyebrowEl.textContent = `${service.num} · ${service.enLabel}`;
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
    const ownSupport = SUPPORT_BY_SERVICE[serviceId];
    const supportList = ownSupport
      ? ownSupport[currentLang] || ownSupport.ja
      : (SUPPORT_SPLIT[serviceId] || []).map((i) => defSupport[i]);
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

    // Case Study
    const caseData = service.caseStudy || DEFAULT_CASE;
    const cs = caseData[currentLang] || caseData.ja;
    caseGridEl.innerHTML = `
      <div class="sd-case-media" style="--case-bg:url('${caseData.image}')">
        <img src="${caseData.image}" alt="${cs.title.replace(/"/g, '&quot;')}" loading="lazy" />
      </div>
      <div class="sd-case-body">
        <h3 class="sd-case-title">${cs.title}</h3>
        <p class="sd-case-text">${cs.overview}</p>
        <h4 class="sd-case-subhead">${ui.case_challenge}</h4>
        <p class="sd-case-text">${cs.challenge}</p>
        <h4 class="sd-case-subhead">${ui.case_scope}</h4>
        <p class="sd-case-text">${cs.scope}</p>
      </div>
    `;

    // Related Works (3 cards)
    const ALL_WORKS = window.ALT_WORKS || [];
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
                ${tagsHtml}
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
    const faqs = DEFAULT_FAQS[currentLang] || DEFAULT_FAQS.ja;
    faqListEl.innerHTML = faqs
      .map(
        (faq, idx) => `
          <div class="sd-faq-item">
            <button type="button" class="sd-faq-trigger" aria-expanded="false">
              <span class="sd-faq-q-mark" aria-hidden="true">Q</span>
              <span class="sd-faq-q-text">${faq.q}</span>
              <span class="sd-faq-toggle" aria-hidden="true">+</span>
            </button>
            <div class="sd-faq-panel">
              <div class="sd-faq-panel-inner">
                <p class="sd-faq-answer">${faq.a}</p>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    faqListEl.querySelectorAll('.sd-faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.sd-faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        const toggleEl = btn.querySelector('.sd-faq-toggle');
        if (toggleEl) toggleEl.textContent = isOpen ? '−' : '+';
      });
    });

    initScrollReveal();
  };

  let sdObserver = null;
  const initScrollReveal = () => {
    const groups = [
      { sel: '#sdStrengthsGrid .sd-what-card', step: 0.13 },
      { sel: '#sdSupportGrid .sd-support-item', step: 0.08 },
      { sel: '#sdCaseGrid .sd-case-media, #sdCaseGrid .sd-case-body', step: 0.16 },
      { sel: '.sd-mid-cta-inner', step: 0 },
      { sel: '#sdWorksGrid .sd-work-card', step: 0.13 },
      { sel: '#sdFaqList', step: 0 },
    ];

    const targets = [];
    groups.forEach(({ sel, step }) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('sd-reveal');
        el.style.setProperty('--sd-delay', `${(idx * step).toFixed(2)}s`);
        targets.push(el);
      });
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (sdObserver) sdObserver.disconnect();
    sdObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            sdObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => sdObserver.observe(el));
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

  /* ---------- Live Cloudflare D1 CMS Hydration for Service Detail ---------- */
  fetch('/api/items?type=service')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const list = Array.isArray(data?.items) ? data.items : [];
      const row = list.find((it) => it.category === serviceId || it.id === `service-${serviceId}`);
      if (!row) return;
      let ex = {};
      try { ex = JSON.parse(row.extra_json || '{}') || {}; } catch (_) {}
      const stripFirstP = (html) => {
        const m = String(html || '').match(/<p[^>]*>([\s\S]*?)<\/p>/i);
        return m ? m[1].replace(/<[^>]+>/g, '').trim() : String(html || '').replace(/<[^>]+>/g, '').trim();
      };
      if (row.title) service.ja.title = row.title;
      if (row.subtitle) service.ja.lead = row.subtitle;
      if (row.body) service.ja.desc = stripFirstP(row.body) || service.ja.desc;
      if (ex.titleEn) service.en.title = ex.titleEn;
      if (ex.subtitleEn) service.en.lead = ex.subtitleEn;
      if (ex.descEn || ex.bodyEn) service.en.desc = ex.descEn || stripFirstP(ex.bodyEn) || service.en.desc;
      if (ex.titleTh) service.th.title = ex.titleTh;
      if (ex.subtitleTh) service.th.lead = ex.subtitleTh;
      if (ex.descTh || ex.bodyTh) service.th.desc = ex.descTh || stripFirstP(ex.bodyTh) || service.th.desc;
      if (row.image_url) service.heroImg = row.image_url.startsWith('/') || row.image_url.startsWith('http') ? row.image_url : `../${row.image_url}`;
      render();
    })
    .catch(() => {});
})();
