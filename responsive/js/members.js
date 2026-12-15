(() => {
  'use strict';

  const ROSTER = {
    bangkok: [
      {
        id: 'nobuto',
        initials: 'HN',
        loc: 'Bangkok / Tokyo',
        photo: '../../assets/images/members/nobuto-hd.jpg',
        name: { ja: "信藤博之", en: "Hiroyuki Nobuto", th: "Hiroyuki Nobuto" },
        role: { ja: "代表取締役 / UXリサーチャー", en: "CEO / UX Researcher", th: "CEO / UX Researcher" },
        bio: { ja: "国際交流基金バンコク支部および慶應義塾大学での勤務を経て、日本とタイの両国で、企業・行政・大学をつなぐ多様なプロジェクトを企画・推進している。戦略設計からWeb制作、展示会設計、DX支援まで幅広く手がける一方で、研究者として、アートとデザインを通じた社会的包摂や地域再生のあり方を探究している。", en: "After working at The Japan Foundation, Bangkok and Keio University, he has been leading cross-sector projects that bridge corporations, governments, and universities in both Japan and Thailand. His expertise spans strategic design, web production, exhibition design, and digital transformation. As a researcher, he explores how art and design can contribute to social inclusion and community revitalization.", th: "หลังจากร่วมงานกับ The Japan Foundation กรุงเทพฯ และมหาวิทยาลัยเคโอ ได้เป็นผู้นำโครงการข้ามภาคส่วนที่เชื่อมโยงองค์กร ภาครัฐ และมหาวิทยาลัยทั้งในญี่ปุ่นและไทย มีความเชี่ยวชาญด้านการออกแบบเชิงกลยุทธ์ การพัฒนาเว็บไซต์ การออกแบบนิทรรศการ และ Digital Transformation รวมถึงงานวิจัยด้านศิลปะและการออกแบบเพื่อการมีส่วนร่วมทางสังคมและการฟื้นฟูชุมชน" },
        tags: ['UX Research', 'Market Entry', 'Business Design'],
      },
      {
        id: 'navarat',
        initials: 'NP',
        loc: 'Bangkok',
        photo: '../../assets/images/members/navarat.jpg',
        name: { ja: "ナワラット", en: "Navarat", th: "นวรัตน์" },
        role: { ja: "CTO / データアナリスト", en: "CTO / Data Analyst", th: "CTO / Data Analyst" },
        bio: { ja: "マヒドン大学卒業後、英国で修士号を取得。セントラルグループにてデータ分析部門マネージャーを務め、ECサイトの行動分析と最適化を推進。分析・実装・マネジメントを統合し、技術で課題を解決するプロジェクトマネージャーとして日系・現地双方の案件をリード。タイCTO。", en: "Holds a master’s degree from the UK after graduating from Mahidol University. Formerly served as a data analytics manager at Central Group, specializing in consumer behavior analysis and e-commerce optimization. Integrates analytics, implementation, and management to lead data-driven projects for both Japanese and local clients. Also serves as CTO of the Thailand team.", th: "สำเร็จการศึกษาระดับปริญญาตรีจากมหาวิทยาลัยมหิดล และปริญญาโทจากสหราชอาณาจักร เคยดำรงตำแหน่ง Data Analytics Manager ที่ Central Group เชี่ยวชาญด้านการวิเคราะห์พฤติกรรมผู้บริโภคและเพิ่มประสิทธิภาพอีคอมเมิร์ซ ผสานการวิเคราะห์ การพัฒนา และการบริหารโครงการเพื่อนำทีมขับเคลื่อนโปรเจกต์ด้วยข้อมูลให้ทั้งลูกค้าญี่ปุ่นและไทย พร้อมดำรงตำแหน่ง CTO ประจำทีมประเทศไทย" },
        tags: ['Data Analytics', 'AI & Systems', 'Digital Marketing'],
      },
      {
        id: 'sophawara',
        initials: 'SP',
        loc: 'Bangkok',
        photo: '../../assets/images/members/sophawara.jpg',
        name: { ja: "ソファワラ", en: "Sophawara", th: "โสภาวรา" },
        role: { ja: "プロジェクトマネージャー", en: "Project Manager", th: "Project Manager" },
        bio: { ja: "マヒドン大学で情報通信技術を専攻し、タマサート大学大学院にて情報システム管理の修士号を取得。FWD InsuranceおよびSiam Commercial BankにてFintech分野のデジタルプロダクト開発を推進し、要件定義から開発マネジメントまでを統括。ビジネスと技術の架け橋として組織のDXをリードしている。", en: "Earned a bachelor’s degree in Information and Communication Technology from Mahidol University and a master’s degree in Information Systems Management from Thammasat University. Experienced in fintech product development at FWD Insurance and Siam Commercial Bank. Skilled in requirement engineering and project management, driving DX initiatives as a bridge between business and technology.", th: "สำเร็จการศึกษาระดับปริญญาตรีสาขาเทคโนโลยีสารสนเทศและการสื่อสารจากมหาวิทยาลัยมหิดล และปริญญาโทสาขาการจัดการระบบสารสนเทศจากมหาวิทยาลัยธรรมศาสตร์ มีประสบการณ์ด้านการพัฒนาผลิตภัณฑ์ฟินเทคที่ FWD Insurance และธนาคารไทยพาณิชย์ (SCB) เชี่ยวชาญด้าน Requirement Engineering และการบริหารโครงการ เพื่อขับเคลื่อน DX ในฐานะตัวกลางเชื่อมโยงธุรกิจและเทคโนโลยี" },
        tags: ['Project Management', 'Exhibitions', 'Bilingual Ops'],
      },
      {
        id: 'mind',
        initials: 'MD',
        loc: 'Bangkok',
        photo: '../../assets/images/members/mind.jpg',
        name: { ja: "マインド", en: "Mind", th: "มายด์" },
        role: { ja: "ブランディングプランナー", en: "Branding Planner / Strategist", th: "Branding Planner" },
        bio: { ja: "タマサート大学デザインスクールでデザインビジネスとテクノロジーマネジメントを専攻。観察力・創造力・課題解決力を掛け合わせ、アイデアを実際の成果につなげる本質的な解決策を導き出している。ビジネス課題とデザイン思考を結びつけ、ブランド価値を高める戦略設計を得意とする。", en: "Graduated from Thammasat Design School with a major in Design, Business and Technology Management. Combining observation, creativity, and problem-solving, she develops meaningful solutions that connect ideas with real impact. Her strength lies in linking business challenges with design thinking to enhance brand value.", th: "วางแผนกลยุทธ์แบรนด์ การปรับภาพลักษณ์สินค้าญี่ปุ่นให้เข้ากับตลาดไทย และดูแลทิศทางครีเอทีฟ" },
        tags: ['Brand Strategy', 'Localization', 'PR Planning'],
      },
      {
        id: 'panjarin',
        initials: 'PJ',
        loc: 'Bangkok',
        photo: '../../assets/images/members/panjarin.jpg',
        name: { ja: "パンヴァリン", en: "Panvarin", th: "ปันวรินทร์" },
        role: { ja: "マーケティングディレクター", en: "Marketing Director", th: "Marketing Director" },
        bio: { ja: "マヒドン大学卒業後、ビジネスモデリングを専攻し修士号を取得。シティバンクおよびカシコン銀行で富裕層向け資産運用を担当し、データと顧客行動に基づく戦略設計を実践。金融分野で培った分析力をもとに、ローカル市場の消費者理解とブランディングを融合させたマーケティングを得意とする。中国語・英語・タイ語に堪能。マーケティング歴15年。", en: "After graduating from Mahidol University with a master’s in Business Modeling, she managed wealth portfolios at Citibank and Kasikorn Bank. With over 15 years of marketing experience, she combines analytical expertise from the finance sector with consumer insight and branding strategies tailored to local markets. Fluent in Chinese, English, and Thai.", th: "ออกแบบ UI/UX สำหรับเว็บไซต์หลายภาษา และประสบการณ์ดิจิทัลที่ใช้งานง่ายสำหรับทุกคน" },
        tags: ['UI/UX Design', 'Accessibility', 'Design Systems'],
      },
      {
        id: 'nutthiya',
        initials: 'NT',
        loc: 'Bangkok',
        photo: '../../assets/images/members/nutthiya.jpg',
        name: { ja: "ティティマ", en: "Thitima", th: "ฐิติมา" },
        role: { ja: "シニア UX/UIデザイナー", en: "UX/UI Designer", th: "Senior UX/UI Designer" },
        bio: { ja: "シラパコーン大学でデザインを学び、卒業後は一貫してUX/UIデザイナーとして制作会社に勤務。日本の文化に深い理解があり、クライアントの意図を正確に汲み取りながら、伝わるデザインを形にしている。", en: "Graduated from Silpakorn University’s Faculty of Decorative Arts. Experienced in UX/UI design across major production houses in Thailand. Deeply familiar with Japanese culture, enabling precise understanding of client expectations and creation of design that communicates effectively across cultures.", th: "ดูแลประชาสัมพันธ์สื่อท้องถิ่น แคมเปญการตลาด B2B และการโปรโมตงานแสดงสินค้าในไทย" },
        tags: ['B2B Marketing', 'Thai Media PR', 'Campaigns'],
      },
      {
        id: 'minto',
        initials: 'MT',
        loc: 'Bangkok',
        photo: '../../assets/images/members/minto.jpg',
        name: { ja: "ミント", en: "Mint", th: "มิ้นท์" },
        role: { ja: "UX/UIデザイナー", en: "UX/UI Designer", th: "UX/UI Designer" },
        bio: { ja: "泰日工業大学で情報工学修士を取得後、デンマーク企業でデザインとフロントエンド開発を担当。その後、国内外の制作会社でUX/UI設計からSEO運用まで幅広く経験を積む。現在は博士課程（コミュニケーション学）にも在籍し、理論的な視点と実務経験を融合させたアプローチでプロジェクトをリードしている。", en: "Earned a master’s degree in Information Engineering from the Thai-Nichi Institute of Technology. Worked in Denmark on UX design and front-end development before joining multinational agencies in Thailand. Skilled in UX/UI, SEO, and digital marketing. Currently pursuing a Ph.D. in Communication Studies, combining academic theory with practical design execution.", th: "ประสานงานจัดอีเวนต์จับคู่ธุรกิจ JETRO ทัวร์ดูงานองค์กร และการบริหารงานหน้างาน" },
        tags: ['Event Operations', 'Business Tours', 'Hospitality'],
      },
      {
        id: 'yonamine',
        initials: 'YY',
        loc: 'Bangkok / Japan',
        photo: '../../assets/images/members/yonamine.jpg',
        name: { ja: "カタロエック", en: "Kataroek", th: "คทาฤกษ์" },
        role: { ja: "フルスタックエンジニア", en: "Full Stack Engineer", th: "Full-Stack Engineer" },
        bio: { ja: "マヒドン大学音楽学部でクラシックギターを学んだ後、米国Full Sail Universityでデジタルメディアを専攻。UX/UIデザインからフロントエンド開発まで幅広く手がけ、感性とロジックを融合させた制作に強みを持つ。アーティストの視点とエンジニアの技術を掛け合わせ、ブランドの世界観を「体験」として形にしている。エンジニア歴22年。創業メンバー。", en: "Studied classical guitar at Mahidol University before earning a degree in Digital Media from Full Sail University, USA. Brings over 20 years of experience in engineering, blending artistic sensitivity with technical expertise. Works across UX/UI and front-end development, designing brand experiences that unite logic and creativity. Founding member of the Bangkok office.", th: "ดูแลการพัฒนาธุรกิจ ค้นหาพาร์ทเนอร์ในไทย และออกแบบการจับคู่ธุรกิจสำหรับองค์กรญี่ปุ่น" },
        tags: ['Market Entry', 'Partner Scouting', 'B2B Sales'],
      },
      {
        id: 'mai',
        initials: 'MI',
        loc: 'Bangkok',
        photo: '../../assets/images/members/mai.jpg',
        name: { ja: "ワラ", en: "Wara", th: "วรา" },
        role: { ja: "テクニカルリード", en: "Technical Lead / Software Architect", th: "Technical Lead" },
        bio: { ja: "ナレースアン大学でコンピュータ工学を専攻後、約15年にわたりWebおよびクラウド領域の開発に従事。AWSサーバーレス、React、Django、WordPressなど多様な技術を駆使し、要件定義からシステム設計・実装・運用までを統括。現在はテクニカルリードとして、設計思想からコード品質まで、開発全体をリードしている。", en: "Holds a degree in Computer Engineering from Naresuan University, with 15 years of experience in full-stack and cloud development. Proficient in AWS serverless, React, Django, and WordPress. Oversees architecture design, implementation, and quality control, ensuring both scalability and maintainability across projects.", th: "ดูแลงานเขียนคอนเทนต์ แปลและปรับเนื้อหา 3 ภาษา (ไทย อังกฤษ ญี่ปุ่น) สำหรับสื่อและนิทรรศการ" },
        tags: ['Trilingual Copy', 'Editorial', 'Localization'],
      },
      {
        id: 'pao',
        initials: 'PO',
        loc: 'Bangkok',
        photo: '../../assets/images/members/pao.jpg',
        name: { ja: "ベン", en: "Benz", th: "เบน" },
        role: { ja: "フロントエンドエンジニア", en: "Front-end Engineer", th: "Frontend Engineer" },
        bio: { ja: "コーディング、アニメーション実装、CMS構築など、幅広い領域に対応できる柔軟なスキルを持つ。どのプロジェクトでも的確にタスクを遂行し、仕上がりの品質とスピードの両立に定評がある。", en: "Responsible for coding, animation, and CMS implementation. Known for precision and reliability across diverse web projects. Excels at balancing speed and design quality to meet complex client requirements.", th: "พัฒนาเว็บไซต์ ระบบ CMS แชตบอต AI และระบบอัตโนมัติสำหรับองค์กร" },
        tags: ['Web Engineering', 'CMS', 'AI Integration'],
      },
      {
        id: 'pong',
        initials: 'PG',
        loc: 'Bangkok',
        photo: '../../assets/images/members/pong.jpg',
        name: { ja: "ネン", en: "Nan", th: "แนน" },
        role: { ja: "ITサポート / 総務・経理", en: "Administration & Finance / IT Support", th: "IT Support / ธุรการและบัญชี" },
        bio: { ja: "カセサート大学で経済学を専攻。卒業後、PAUL Bakeryのマーケティング部門で社内調整・研修企画・品質管理を担当。その後、金融・メディア・サービス業など多様な職場で経験を積み、現在は総務としてチーム運営の基盤を支えている。創業メンバー。", en: "Graduated in Economics from Kasetsart University. Previously worked in PAUL Bakery’s marketing division, managing training and quality control before transitioning into creative operations. Experienced across finance, media, and service industries. Provides operational and administrative support to ensure smooth team workflow. Founding member of the Bangkok office.", th: "ออกแบบบูธนิทรรศการ แคตตาล็อก ป้ายสื่อสาร และกราฟิกสำหรับงานอีเวนต์นานาชาติ" },
        tags: ['Exhibition Design', 'Graphic Design', 'Catalogs'],
      },
    ],

    partners: [
      {
        id: 'p1',
        initials: 'KH',
        loc: 'Tokyo',
        photo: '../../assets/images/members/p1.jpg',
        name: { ja: "松川祐子", en: "Yuko Matsukawa", th: "Yuko Matsukawa" },
        role: { ja: "デザイナー / ディレクター", en: "Designer / Director", th: "Designer / Director" },
        bio: { ja: "お茶の水女子大学卒業後、NTTデータ本社での勤務を経て、情報科学芸術アカデミーを卒業。東京藝術大学と武蔵野美術大学で非常勤講師を務める。デザイナー歴22年。", en: "Graduated from Ochanomizu University, then worked at NTT Data headquarters before completing studies at the Graduate School of Intermedia Art & Science. Also serves as a part-time lecturer at Tokyo University of the Arts and Musashino Art University. Brings over 22 years of experience as a designer.", th: "ดูแลลูกค้าและทิศทางโครงการฝั่งประเทศญี่ปุ่น ณ สำนักงานโตเกียว" },
        tags: ['Tokyo Hub', 'Account Direction', 'Consulting'],
      },
      {
        id: 'p2',
        initials: 'SM',
        loc: 'Osaka / Bangkok',
        photo: '../../assets/images/members/p2.png',
        name: { ja: "荒木由香里", en: "Yukari Araki", th: "Yukari Araki" },
        role: { ja: "デザイナー / ディレクター", en: "Designer / Director", th: "Designer / Director" },
        bio: { ja: "株式会社ソフトディバイスでUI/UX・グラフィックデザイナーとしてのキャリアを積んだのち参画。東京農業大学で非常勤講師を務める。デザイナー歴21年。", en: "Built career as UI/UX & graphic designer at Soft Device Corporation before joining ALT. Also a part-time lecturer at Tokyo University of Agriculture. Brings over 21 years of design experience.", th: "ร่วมวิจัยด้าน Urban Resilience และงานออกแบบระหว่างมหาวิทยาลัยในญี่ปุ่นและจุฬาลงกรณ์มหาวิทยาลัย" },
        tags: ['Academic R&D', 'Urban Resilience', 'UX'],
      },
      {
        id: 'p3',
        initials: 'KT',
        loc: 'Tokyo',
        photo: '../../assets/images/members/p3.jpg',
        name: { ja: "加藤亮", en: "Ryo Kato", th: "Ryo Kato" },
        role: { ja: "イベント・展示会ディレクター", en: "Exhibition & Web Director", th: "Event & Exhibition Director" },
        bio: { ja: "大手広告代理店やプロモーション企業のプロジェクトを通じ、在タイ官公庁の小〜大規模イベントブース施工や日本事務局の運営、日本最大規模の音楽フェスにおけるディレクションなど、多様な現場で経験を重ねてきた。現在は弊社にてウェブ制作のディレクションも担当し、確かな実務力と誠実な対応で顧客から信頼を得ている。創業メンバー。", en: "Through projects with major advertising and promotion agencies, he has gained extensive experience directing event booth productions for Thai government agencies, managing Japan-side operations, and leading creative direction at Japan’s largest music festivals. Currently, he oversees web production at our company, earning strong trust from clients through his steady judgment and sincere communication.", th: "ให้คำปรึกษาด้านสถาปัตยกรรมระบบ AI และ DX สำหรับภาคอุตสาหกรรม" },
        tags: ['Manufacturing DX', 'Cloud', 'AI Architecture'],
      },
      {
        id: 'p4',
        initials: 'YN',
        loc: 'Fukuoka',
        photo: '../../assets/images/members/p4.png',
        name: { ja: "川島美桜", en: "Mio Kawashima", th: "Mio Kawashima" },
        role: { ja: "デザイナー", en: "Designer", th: "Designer" },
        bio: { ja: "デザイン業務を中心に、WebサイトやアプリのUI設計・ビジュアル制作を担当。多様な制作現場で培った対応力と、ノーコードツールをはじめとする新しい技術への理解を活かし、効率的かつ柔軟なアプローチで、目的に合ったデザインを形にしている。", en: "Focuses on UI design, visual production in web and application projects. With experience in diverse production environments and deep understanding of no-code tools and new technologies, creates efficient and flexible design solutions.", th: "เชื่อมโยงสตาร์ทอัพจากฟุกุโอกะและโตเกียวเข้ากับนักลงทุนและองค์กรในเอเชียตะวันออกเฉียงใต้" },
        tags: ['Startups', 'Open Innovation', 'Pitching'],
      },
      {
        id: 'p5',
        initials: 'AR',
        loc: 'Bangkok',
        photo: '../../assets/images/members/p5.png',
        name: { ja: "飯野篤志", en: "Atsushi Iino", th: "Atsushi Iino" },
        role: { ja: "フロントエンドエンジニア", en: "Designer", th: "Frontend Engineer" },
        bio: { ja: "BITEC・QSNCCなどタイ主要展示会場でのパビリオン施工・安全管理・現場ディレクションを担当。", en: "Directs pavilion fabrication, compliance, and on-site installation at BITEC and QSNCC Bangkok.", th: "ควบคุมการผลิตและติดตั้งบูธนิทรรศการ ณ ไบเทค และศูนย์ฯ สิริกิติ์" },
        tags: ['Pavilion Build', 'BITEC / QSNCC', 'Production'],
      },
      {
        id: 'p6',
        initials: 'MI2',
        loc: 'Tokyo',
        photo: '../../assets/images/members/p6.jpg',
        name: { ja: "波形理世", en: "Riyo Namigata", th: "Riyo Namigata" },
        role: { ja: "空間デザイナー", en: "Designer", th: "Spatial Designer" },
        bio: { ja: "UCバークレー、東京大学大学院で建築を学び、空間設計やビジュアルデザインに携わる。アカデミア領域にも精通し、リサーチデザインを手がけるほか、DTPや3D制作にも強みを持つ。建築的な思考を生かし、構造と美しさの両立を意識したデザインを追求している。", en: "Studied architecture at UC Berkeley and the University of Tokyo Graduate School. Engages in spatial design, visual design, DTP, 3D production, and research design. Combines strong academic grounding with design practice.", th: "ดูแลทิศทางงานสร้างสรรค์และอัตลักษณ์องค์กรสำหรับแบรนด์ญี่ปุ่นในตลาดต่างประเทศ" },
        tags: ['Art Direction', 'Corporate Identity', 'Branding'],
      },
      {
        id: 'p7',
        initials: 'CN',
        loc: 'Bangkok',
        photo: '../../assets/images/members/p7.jpg',
        name: { ja: "丸山裕子", en: "Yuko Maruyama", th: "Yuko Maruyama" },
        role: { ja: "イラストレーター", en: "Illustrator", th: "Illustrator" },
        bio: { ja: "20年以上にわたり、イラストや漫画、キャラクターデザインなど幅広いジャンルを手がけてきた。やわらかな表情づくりから緻密な構図まで自在に描き分け、経験豊富な職人として、どんな案件にも丁寧に向き合い、チームの安心感を支えている。", en: "Over 20 years involved in illustration, manga, character design, and a broad variety of genres. Skilled at crafting both soft expressions and precise compositions, supporting the team as a seasoned illustrator.", th: "ล่ามมืออาชีพไทย–ญี่ปุ่นสำหรับงานประชุมภาครัฐ ฟอรัม DX และการเจรจาธุรกิจระดับผู้บริหาร" },
        tags: ['Interpretation', 'B2B Negotiation', 'Forums'],
      },
      {
        id: 'p8',
        initials: 'HS',
        loc: 'Tokyo',
        photo: '../../assets/images/members/p8.jpg',
        name: { ja: "赤垣敬典", en: "Takanori Akagaki", th: "Takanori Akagaki" },
        role: { ja: "エンジニア / ディレクター", en: "Engineer / Director", th: "Engineer / Director" },
        bio: { ja: "フロントエンドからバックエンドまで幅広く対応し、システム設計から運用まで一貫して支えるエンジニア。丁寧な設計と安定したコードに加え、複雑な内容もわかりやすく伝えるコミュニケーション力に定評がある。", en: "Covers a broad range from frontend to backend, and supports system design through operations. Known for clean design, stable code, and strong communication ability to explain complex matters clearly.", th: "ที่ปรึกษาโครงการความยั่งยืน คาร์บอนเครดิต และกลยุทธ์ ESG ไทย–ญี่ปุ่น" },
        tags: ['Sustainability', 'Carbon', 'ESG Strategy'],
      },
      {
        id: 'p9',
        initials: 'KW',
        loc: 'Bangkok',
        photo: '../../assets/images/members/p9.jpg',
        name: { ja: "広江彩子", en: "Ayako Hiroe", th: "Ayako Hiroe" },
        role: { ja: "SEOエンジニア", en: "SEO Planner / Writer", th: "SEO Engineer" },
        bio: { ja: "展示会アフタームービー、企業プロモーション映像、インタビュー撮影および編集を担当。", en: "Produces exhibition aftermovies, executive interviews, and brand documentary photography.", th: "ถ่ายทำและตัดต่อวิดีโองานนิทรรศการ บทสัมภาษณ์ผู้บริหาร และภาพนิ่งองค์กร" },
        tags: ['Videography', 'Photography', 'Storytelling'],
      },
      {
        id: 'p10',
        initials: 'FF',
        loc: 'Bangkok / Tokyo',
        photo: '../../assets/images/members/p10.jpg',
        name: { ja: "フィオナ・ツォイ", en: "Fiona Tsoi", th: "Fiona Tsoi" },
        role: { ja: "SEOプランナー / ライター", en: "SEO Planner / Writer", th: "SEO Planner / Writer" },
        bio: { ja: "創業時より弊社を支え、コンテンツライティングからブランド設計まで数多くのプロジェクトを手がけてきた実力派。緻密なリサーチと構成力で、伝えるべき価値を的確に言語化することに定評。創業メンバー。", en: "Among longtime supporters of the company, involved in content writing and brand planning across many projects from early days. Known for meticulous research and structure to articulate value clearly.", th: "วิจัยพฤติกรรมผู้บริโภคไทย สัมภาษณ์เชิงลึก และวิเคราะห์คู่แข่งในตลาด" },
        tags: ['Market Research', 'Interviews', 'Consumer Insights'],
      },
      {
        id: 'p11',
        initials: 'MK',
        loc: 'Tokyo',
        photo: '../../assets/images/members/p11.jpg',
        name: { ja: "江尻亜由子", en: "Ayuko Ejiri", th: "Ayuko Ejiri" },
        role: { ja: "編集 / ライター", en: "Editor / Writer", th: "Editor / Writer" },
        bio: { ja: "GA4設計、多言語SEO戦略、コンバージョン率最適化（CRO）を支援。", en: "Optimizes GA4 measurement, multilingual SEO architecture, and conversion rate performance.", th: "วางระบบวัดผล GA4 กลยุทธ์ SEO หลายภาษา และการเพิ่มอัตราการเปลี่ยนผู้ชมเป็นลูกค้า" },
        tags: ['GA4 Analytics', 'Multilingual SEO', 'CRO'],
      },
      {
        id: 'p12',
        initials: 'TN',
        loc: 'Osaka',
        photo: '../../assets/images/members/p12.jpg',
        name: { ja: "喜多二三雄", en: "Fumio Kita", th: "Fumio Kita" },
        role: { ja: "カメラマン", en: "Photographer", th: "Photographer" },
        bio: { ja: "在タイ日系工場ネットワークおよびサプライチェーン連携のアドバイザリーを担当。", en: "Advises on Japanese factory networks and industrial supply-chain partnerships in Thailand.", th: "ที่ปรึกษาเครือข่ายโรงงานญี่ปุ่นและซัพพลายเชนภาคอุตสาหกรรมในประเทศไทย" },
        tags: ['Manufacturing', 'Supply Chain', 'Industrial B2B'],
      },
      {
        id: 'p13',
        initials: 'PL',
        loc: 'Bangkok',
        photo: '../../assets/images/members/p13.jpg',
        name: { ja: "森小百合", en: "Sayuri Mori", th: "Sayuri Mori" },
        role: { ja: "デザイナー / 総務", en: "Assistant Designer / Administration", th: "Designer / General Affairs" },
        bio: { ja: "京都造形芸術大学でキャラクターデザインを学んだのち、ECサイト制作会社での勤務を経て現職。制作補助から総務・経理まで幅広く担当し、クリエイティブと運営の両面からチームを支えている。創業メンバー。", en: "Studied character design at Kyoto University of Art and Design, then worked at an e-commerce production company. Handles design assistance as well as general affairs and accounting to support both creative and operational sides.", th: "บริหารช่องทางโซเชียลมีเดีย Facebook, LINE OA และชุมชนแบรนด์ในตลาดไทย" },
        tags: ['LINE OA', 'Social Media', 'Community'],
      },
    ],

    advisors: [
      {
        id: 'matsuda',
        initials: 'MM',
        loc: 'Japan',
        photo: '../../assets/images/members/matsuda.jpg',
        name: { ja: "長田元気", en: "Dr. Genki Osada", th: "Dr. Genki Osada" },
        role: { ja: "テクノロジー開発・AI活用領域（LINEヤフー研究所）", en: "Technology Development & AI Implementation (LINE Yahoo Research Institute)", th: "พัฒนาเทคโนโลยีและ AI (LY Research)" },
        bio: { ja: "博士（工学）。教師なし学習（Unsupervised Machine Learning）を専門とし、密度推定・潜在空間・多様性モデルを中心にAIの理論研究を行う。Alt Design Officeでは、AI開発・技術戦略アドバイザーとして、生成AI・機械学習を活用したWeb最適化や業務自動化システムの開発を監修。現在は、生成AIによるWeb制作プロセスの最適化と自動化設計に関する共同研究を推進しており、研究成果を企業のDX実装に還元している。", en: "Holds a Ph.D. in Engineering with a specialization in Unsupervised Machine Learning. His research focuses on density estimation, latent spaces, and diversity models. Skilled in translating theoretical AI knowledge into practical applications, he serves as an AI development and technology strategy advisor for Alt Design Office. Currently conducting joint research on generative AI applications for workflow automation and web optimization.", th: "ให้คำปรึกษาด้านกฎหมายธุรกิจญี่ปุ่น สัญญาข้ามพรมแดน และทรัพย์สินทางปัญญา" },
        tags: ['Japan Corporate Law', 'Cross-Border Contracts', 'Governance'],
      },
      {
        id: 'fujie',
        initials: 'DF',
        loc: 'Thailand',
        photo: '../../assets/images/members/fujie.jpg',
        name: { ja: "マトゥラダー", en: "Dr. Mathurada Bejrananda", th: "มธุรดา" },
        role: { ja: "ブランディング・デザイン戦略領域（RMUTR）", en: "Branding & Design Strategy (RMUTR)", th: "กลยุทธ์แบรนด์และการออกแบบ (RMUTR)" },
        bio: { ja: "ロンドン芸術大学で修士号、ブルネル大学で博士号（デザイン学）を取得。デザインリサーチとブランディング戦略を専門とし、コ・デザインや社会包摂の観点から、行政・大学・地域・民間企業を横断するプロジェクトを推進している。Alt Design Officeでは、ブランディングや展示デザイン事業において、戦略設計とリサーチの両面からチームを支援。また、社会共創・地域デザインをテーマにした共創型ブランディングの研究を共同で行い、行政・教育・地域を横断したデザインモデルの実装を進めている。", en: "Holds an MA from the University of the Arts London and a Ph.D. in Design from Brunel University London. Specializing in design research and branding strategy, she leads cross-sector projects spanning public institutions, academia, and private enterprises. At Alt Design Office, she advises on design strategy and research for branding and exhibition projects, and conducts joint research on co-creative branding models and inclusive community design.", th: "เชี่ยวชาญกฎหมายธุรกิจไทย การจัดตั้งบริษัท ใบอนุญาต และกฎระเบียบข้ามพรมแดน" },
        tags: ['Thailand Law', 'Compliance', 'Entity Setup'],
      },
      {
        id: 'haji',
        initials: 'HH',
        loc: 'Japan / Thailand',
        photo: '../../assets/images/members/haji.png',
        name: { ja: "ミザヌール", en: "Dr. Md. Mizanur Rahoman", th: "Dr. Md. Mizanur Rahoman" },
        role: { ja: "教育DX・ナレッジデザイン領域（BRUR）", en: "Educational DX & Knowledge Design (BRUR)", th: "Education DX & Knowledge Design (BRUR)" },
        bio: { ja: "日本の国立情報学研究所にて博士号（情報学）を取得。ベグム・ロケヤ大学 工学技術学部 学部長。セマンティックWeb、ナレッジグラフ、時間情報検索など知識構造化技術を専門とする。Alt Design Officeでは、教育AI「MathAssist」を中心に、AIを活用した教材自動生成や学習支援システムの研究開発を推進。特に、AIによる学習支援と教育DXに関する国際共同研究を展開し、教育現場への導入とアジア地域での人材育成支援を進めている。", en: "Holds a Ph.D. in Informatics from Japan’s National Institute of Informatics and currently serves as Dean of the Faculty of Engineering and Technology at Begum Rokeya University, Rangpur. His expertise lies in semantic web technologies, knowledge graphs, and temporal information retrieval. He leads international research in educational DX and AI-based learning tools. At Alt Design Office, he collaborates on the MathAssist project, developing AI-assisted content generation and adaptive learning systems to support education and talent development across Asia.", th: "ดูแลโครงสร้างภาษีทั้งในไทยและญี่ปุ่นสำหรับธุรกรรมข้ามพรมแดนร่วมกับผู้สอบบัญชีรับอนุญาตในไทย" },
        tags: ['International Tax', 'Japan–Thailand CPA', 'Finance'],
      },
    ],

    strategic: [
      {
        id: 'parin',
        initials: 'PS',
        loc: 'Bangkok',
        photo: '../../assets/images/home-v2/partner-parin.jpg',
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
        photo: '../../assets/images/home-v2/partner-chinnatip.jpg',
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
        photo: '../../assets/images/home-v2/partner-nares.jpg',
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

  Object.entries({"nobuto":{"ja":"日本とタイをつなぎ、社会の仕組みをデザインする","en":"Connecting Japan and Thailand through the design of social systems."},"navarat":{"ja":"データ分析とUX/UI戦略に高い経験値","en":"Turning data into strategy, and strategy into growth."},"sophawara":{"ja":"戦略を理解し、開発現場を動かす","en":"Bridging business and technology with precision."},"mind":{"ja":"デザインとマーケティングのあいだで、人とブランドをつなぐ。","en":"Designing stories that connect people and brands."},"panjarin":{"ja":"データから人を読み解くマーケター","en":"Decoding people through data-driven marketing."},"nutthiya":{"ja":"文化を読み取り、デザインで伝える","en":"Crafting designs that speak across cultures."},"minto":{"ja":"デザインと思考で、より良い体験をつくる","en":"Where academic insight meets digital creativity."},"yonamine":{"ja":"ユーザーに配慮した開発に定評。日本企業のファンも多い","en":"Blending art and code to shape experiences."},"mai":{"ja":"豊富なアイデアを活かした、数多くの開発提案に実績","en":"Building systems that balance logic and flexibility."},"pao":{"ja":"正確に、着実に。チームの信頼を支えるエンジニア","en":"Precision, speed, and beauty in every line of code."},"pong":{"ja":"チームを支え、現場を動かす","en":"Keeping creativity running behind the scenes."},"p1":{"ja":"難易度の高いクライアントを数多く担当","en":"Tackling challenging clients with design mastery"},"p2":{"ja":"理論に基づいた根拠あるデザイン提案","en":"Proposing designs grounded in theory"},"p3":{"ja":"現場と制作の両軸で支える、信頼のディレクター。","en":"Supporting both on-site and creative production"},"p4":{"ja":"感性と技術をつなぎ、新しい表現に挑む","en":"Bridging sensibility and technique to shape new expressions"},"p6":{"ja":"理論と感性を行き来しながら、かたちにする","en":"Translating theory and sensibility into form"},"p7":{"ja":"絵で伝え、絵でつなぐ","en":"Conveying and connecting through illustration"},"p8":{"ja":"課題を見つけ、仕組みで解決する","en":"Identifying issues and solving them through systems"},"p10":{"ja":"積み重ねた言葉が、ブランドを強くする","en":"Building brands through the power of words"},"p13":{"ja":"チームを支え、デザインをつなぐ。","en":"Supporting the team; connecting design behind the scenes"},"matsuda":{"ja":"AI技術を実務に結びつける、理論と現場の橋渡し","en":"Bridging AI theory and real-world implementation."},"fujie":{"ja":"社会と組織をつなぐ、実践的デザインリサーチ","en":"Connecting organizations and communities through design research."},"haji":{"ja":"教育とテクノロジーをつなぐ、知識構造化の専門家","en":"Advancing educational innovation through structured knowledge and AI."}}).forEach(([id, c]) => {
    CATCHPHRASES[id] = { th: 'สร้างจุดเชื่อมต่อใหม่ระหว่างไทย–ญี่ปุ่น', ...CATCHPHRASES[id], ...c };
  });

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
