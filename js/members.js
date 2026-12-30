(() => {
  'use strict';

  const ROSTER = {
    bangkok: [
      {
        id: 'nobuto',
        initials: 'HN',
        loc: 'Bangkok / Tokyo',
        photo: '../assets/images/members/nobuto-hd.jpg',
        name: { ja: "信藤博之", en: "Hiroyuki Nobuto", th: "Hiroyuki Nobuto" },
        role: { ja: "代表取締役 / UXリサーチャー", en: "Representative Director / UX Researcher", th: "กรรมการผู้จัดการ / นักวิจัยด้านประสบการณ์ผู้ใช้" },
        bio: { ja: "国際交流基金バンコク支部、慶應義塾大学での勤務を経て、日タイの企業、行政、大学が参加する事業を企画。事業戦略を立て、Web制作や展示会の設計、業務のデジタル化まで手がける。研究では、アートやデザインを通じて、地域にさまざまな人が参加できる場をどうつくるかを探っている。", en: "Hiroyuki Nobuto brings companies, public agencies and universities together on projects in Japan and Thailand. His work ranges from business strategy and web production to exhibition design and digital transformation. A former member of staff at the Japan Foundation in Bangkok and Keio University, he also researches how art and design can widen participation in community life and help revive neighbourhoods.", th: "เคยทำงานที่เจแปนฟาวน์เดชั่น กรุงเทพฯ และมหาวิทยาลัยเคโอ ปัจจุบันวางแผนและดำเนินโครงการร่วมกับภาคธุรกิจ ภาครัฐ และมหาวิทยาลัยในไทยและญี่ปุ่น ดูแลงานตั้งแต่การวางกลยุทธ์ธุรกิจ การทำเว็บไซต์ การออกแบบพื้นที่จัดแสดง ไปจนถึงการนำเทคโนโลยีดิจิทัลมาใช้ในองค์กร อีกด้านหนึ่งทำวิจัยว่าศิลปะและการออกแบบจะเปิดโอกาสให้คนหลากหลายกลุ่มมีส่วนร่วมในการฟื้นฟูชุมชนได้อย่างไร" },
      },
      {
        id: 'navarat',
        initials: 'NP',
        loc: 'Bangkok',
        photo: '../assets/images/members/navarat.jpg',
        name: { ja: "ナワラット", en: "Navarat", th: "Navarat" },
        role: { ja: "CTO / データアナリスト", en: "CTO / Data Analyst", th: "ประธานเจ้าหน้าที่ฝ่ายเทคโนโลยี / นักวิเคราะห์ข้อมูล" },
        bio: { ja: "マヒドン大学を卒業後、英国で修士号を取得。セントラルグループでデータ分析部門のマネージャーを務め、利用者の行動をもとにECサイトを改善してきた。オルトのタイ法人ではCTOとして、日系企業とタイ企業の案件でデータ分析から実装までを指揮する。", en: "Navarat earned a master’s degree in the UK after graduating from Mahidol University. At Central Group, Navarat managed a data analytics team that studied how customers shopped online and used the findings to improve the site. As CTO in Thailand, Navarat now leads projects for Japanese and Thai companies from analysis through implementation.", th: "จบการศึกษาจากมหาวิทยาลัยมหิดลและปริญญาโทจากสหราชอาณาจักร เคยเป็นผู้จัดการฝ่ายวิเคราะห์ข้อมูลของเซ็นทรัล กรุ๊ป ศึกษาพฤติกรรมการซื้อสินค้าออนไลน์เพื่อนำมาปรับปรุงเว็บไซต์ ปัจจุบันเป็น CTO ของ ALT ในไทย ดูแลโครงการของลูกค้าญี่ปุ่นและไทยตั้งแต่การวิเคราะห์ข้อมูลจนถึงการพัฒนาระบบ" },
      },
      {
        id: 'sophawara',
        initials: 'SP',
        loc: 'Bangkok',
        photo: '../assets/images/members/sophawara.jpg',
        name: { ja: "ソファワラ", en: "Sophawara", th: "Sophawara" },
        role: { ja: "プロジェクトマネージャー", en: "Project Manager", th: "ผู้จัดการโครงการ" },
        bio: { ja: "マヒドン大学で情報通信技術を学び、タマサート大学大学院で情報システム管理の修士号を取得。FWD Insuranceとサイアム商業銀行で金融サービスのデジタル化に携わり、何を開発するかを事業部門と詰める段階から、開発チームの進行管理まで担ってきた。", en: "Sophawara studied information and communication technology at Mahidol University and earned a master’s in information systems management at Thammasat University. At FWD Insurance and Siam Commercial Bank, Sophawara managed fintech projects from defining product requirements with business teams to overseeing development.", th: "ศึกษาด้านเทคโนโลยีสารสนเทศและการสื่อสารที่มหาวิทยาลัยมหิดล และจบปริญญาโทด้านการจัดการระบบสารสนเทศจากมหาวิทยาลัยธรรมศาสตร์ เคยดูแลการพัฒนาผลิตภัณฑ์ฟินเทคที่เอฟดับบลิวดี ประกันชีวิต และธนาคารไทยพาณิชย์ ตั้งแต่กำหนดความต้องการของระบบร่วมกับฝ่ายธุรกิจจนถึงบริหารงานทีมพัฒนา" },
      },
      {
        id: 'mind',
        initials: 'MD',
        loc: 'Bangkok',
        photo: '../assets/images/members/mind.jpg',
        name: { ja: "マインド", en: "Mind", th: "Mind" },
        role: { ja: "ブランディングプランナー", en: "Brand Planner", th: "นักวางแผนแบรนด์" },
        bio: { ja: "タマサート大学のデザインスクールで、デザインビジネスと技術経営を専攻。企業が抱える課題を、顧客の目にブランドがどう映るかという視点から捉え、ブランド戦略を組み立てる。", en: "Mind studied design, business and technology management at Thammasat Design School. In planning a brand strategy, Mind looks at the problem a business faces through the eyes of its customers.", th: "เรียนด้านการออกแบบ ธุรกิจ และการจัดการเทคโนโลยีที่ Thammasat Design School วางกลยุทธ์แบรนด์โดยพิจารณาควบคู่กันว่าธุรกิจกำลังเผชิญโจทย์อะไร และลูกค้ามองแบรนด์นั้นอย่างไร" },
      },
      {
        id: 'panjarin',
        initials: 'PJ',
        loc: 'Bangkok',
        photo: '../assets/images/members/panjarin.jpg',
        name: { ja: "パンヴァリン", en: "Panvarin", th: "Panvarin" },
        role: { ja: "マーケティングディレクター", en: "Marketing Director", th: "ผู้อำนวยการฝ่ายการตลาด" },
        bio: { ja: "マヒドン大学卒業後、ビジネスモデリングの修士号を取得。シティバンクとカシコン銀行で富裕層の資産運用を担当し、顧客の行動をデータから読み解いてきた。マーケティング歴は15年で、中国語、英語、タイ語を使い、現地の消費者を調べてブランド戦略を立てる。", en: "Panvarin earned a master’s in business modelling after graduating from Mahidol University and worked in wealth management at Citibank and Kasikornbank. With 15 years in marketing, Panvarin draws on customer behaviour data to shape local brand strategies and works in Chinese, English and Thai.", th: "จบการศึกษาจากมหาวิทยาลัยมหิดลและปริญญาโทด้านการสร้างแบบจำลองธุรกิจ เคยดูแลการบริหารความมั่งคั่งให้ลูกค้ารายใหญ่ที่ธนาคารซิตี้แบงก์และธนาคารกสิกรไทย มีประสบการณ์ด้านการตลาด 15 ปี ใช้ข้อมูลพฤติกรรมผู้บริโภคในแต่ละตลาดมาวางกลยุทธ์แบรนด์ และทำงานได้ทั้งภาษาจีน อังกฤษ และไทย" },
      },
      {
        id: 'nutthiya',
        initials: 'NT',
        loc: 'Bangkok',
        photo: '../assets/images/members/nutthiya.jpg',
        name: { ja: "ティティマ", en: "Thitima", th: "Thitima" },
        role: { ja: "シニア UX/UIデザイナー", en: "Senior UX/UI Designer", th: "นักออกแบบ UX/UI อาวุโส" },
        bio: { ja: "シラパコーン大学でデザインを学び、卒業以来、制作会社でUX/UI設計に携わる。日本の文化への理解を生かし、依頼主が伝えたいことを画面の構成や見せ方に落とし込む。", en: "Thitima studied design at Silpakorn University and has worked in UX and UI at design agencies ever since. A close knowledge of Japanese culture informs how Thitima translates a client’s intentions into screen layouts and visual choices.", th: "เรียนด้านการออกแบบที่มหาวิทยาลัยศิลปากร และทำงานด้าน UX/UI กับบริษัทออกแบบมาตั้งแต่เรียนจบ ใช้ความเข้าใจวัฒนธรรมญี่ปุ่นในการตีความสิ่งที่ลูกค้าต้องการสื่อ แล้วเลือกวิธีจัดวางและนำเสนอข้อมูลบนหน้าจอ" },
      },
      {
        id: 'minto',
        initials: 'MT',
        loc: 'Bangkok',
        photo: '../assets/images/members/minto.jpg',
        name: { ja: "ミント", en: "Mint", th: "Mint" },
        role: { ja: "UX/UIデザイナー", en: "UX/UI Designer", th: "นักออกแบบ UX/UI" },
        bio: { ja: "泰日工業大学で情報工学の修士号を取得。デンマーク企業でデザインとフロントエンド開発を担当し、その後は国内外の制作会社でUX/UI設計やSEOの運用に携わった。現在はプロジェクトを率いながら、博士課程でコミュニケーション学を研究している。", en: "Mint earned a master’s in information engineering at the Thai-Nichi Institute of Technology, then worked in design and front-end development for a Danish company. After taking on UX, UI and SEO work at agencies in Thailand and abroad, Mint now leads projects while pursuing a doctorate in communication studies.", th: "จบปริญญาโทด้านวิศวกรรมสารสนเทศจากสถาบันเทคโนโลยีไทย-ญี่ปุ่น เคยทำงานออกแบบและพัฒนาฟรอนต์เอนด์ให้บริษัทเดนมาร์ก ก่อนทำงานด้าน UX/UI และ SEO กับเอเจนซีทั้งในไทยและต่างประเทศ ปัจจุบันเป็นผู้นำโครงการควบคู่กับการศึกษาระดับปริญญาเอกด้านการสื่อสาร" },
      },
      {
        id: 'yonamine',
        initials: 'YY',
        loc: 'Bangkok / Japan',
        photo: '../assets/images/members/yonamine.jpg',
        name: { ja: "カタロエック", en: "Kataroek", th: "Kataroek" },
        role: { ja: "フルスタックエンジニア", en: "Full-Stack Engineer", th: "วิศวกรฟูลสแตก" },
        bio: { ja: "マヒドン大学音楽学部でクラシックギターを学び、米国のフルセイル大学でデジタルメディアを専攻。オルトの創業メンバーで、エンジニア歴は22年。UX/UIの設計からフロントエンドの実装まで、自らデザインした画面を動くところまでつくり込む。", en: "Kataroek studied classical guitar at Mahidol University and digital media at Full Sail University in the US. A founding member of ALT with 22 years in engineering, Kataroek designs interfaces and writes the front-end code that brings them to life.", th: "เรียนกีตาร์คลาสสิกที่วิทยาลัยดุริยางคศิลป์ มหาวิทยาลัยมหิดล ก่อนศึกษาต่อด้านสื่อดิจิทัลที่ Full Sail University สหรัฐอเมริกา เป็นหนึ่งในผู้ร่วมก่อตั้ง ALT และมีประสบการณ์ด้านวิศวกรรมซอฟต์แวร์ 22 ปี ทำงานตั้งแต่ออกแบบ UX/UI ไปจนถึงเขียนโค้ดฟรอนต์เอนด์ให้หน้าจอที่ออกแบบไว้ใช้งานได้จริง" },
      },
      {
        id: 'mai',
        initials: 'MI',
        loc: 'Bangkok',
        photo: '../assets/images/members/mai.jpg',
        name: { ja: "ワラ", en: "Wara", th: "Wara" },
        role: { ja: "テクニカルリード", en: "Technical Lead", th: "หัวหน้าทีมเทคนิค" },
        bio: { ja: "ナレースアン大学でコンピュータ工学を専攻し、約15年にわたりWebとクラウドの開発に携わる。AWSのサーバーレス環境やReact、Django、WordPressを使い、要件定義から設計、実装、運用までを統括。開発チームの技術選定とコードの品質にも責任を持つ。", en: "Wara studied computer engineering at Naresuan University and has spent about 15 years building web and cloud applications. As technical lead, Wara oversees requirements, architecture, implementation, operations and code quality on projects using AWS serverless services, React, Django and WordPress.", th: "เรียนวิศวกรรมคอมพิวเตอร์ที่มหาวิทยาลัยนเรศวร และพัฒนาเว็บกับระบบคลาวด์มาประมาณ 15 ปี ดูแลตั้งแต่การกำหนดความต้องการ ออกแบบระบบ พัฒนา ไปจนถึงดูแลหลังเปิดใช้งาน รับผิดชอบการเลือกเทคโนโลยีและคุณภาพของโค้ด โดยมีประสบการณ์กับ AWS แบบ Serverless, React, Django และ WordPress" },
      },
      {
        id: 'pao',
        initials: 'PO',
        loc: 'Bangkok',
        photo: '../assets/images/members/pao.jpg',
        name: { ja: "ベン", en: "Benz", th: "Benz" },
        role: { ja: "フロントエンドエンジニア", en: "Front-End Engineer", th: "วิศวกรฟรอนต์เอนด์" },
        bio: { ja: "Webサイトのコーディングに加え、画面上のアニメーションや、担当者がページを更新するためのCMSを実装。作業の速さと仕上がりの丁寧さの両方に定評がある。", en: "Benz writes front-end code, builds web animations and sets up content management systems for site editors. The team counts on Benz for a quick turnaround and close attention to detail.", th: "เขียนโค้ดหน้าเว็บไซต์ ทำแอนิเมชัน และวางระบบจัดการเนื้อหา (CMS) ให้ผู้ดูแลเว็บไซต์แก้ไขข้อมูลได้เอง ทีมงานไว้วางใจทั้งในเรื่องความรวดเร็วและความละเอียดของงาน" },
      },
      {
        id: 'pong',
        initials: 'PG',
        loc: 'Bangkok',
        photo: '../assets/images/members/pong.jpg',
        name: { ja: "ネン", en: "Nan", th: "Nan" },
        role: { ja: "ITサポート / 総務・経理", en: "IT Support / Administration & Accounting", th: "ฝ่ายสนับสนุนไอที / ธุรการและบัญชี" },
        bio: { ja: "カセサート大学で経済学を学び、PAUL Bakeryのマーケティング部門で社内調整、研修企画、品質管理を担当。金融、メディア、サービス業での勤務を経て、創業時からオルトに参加している。現在はITサポートと総務・経理を担う。", en: "Nan studied economics at Kasetsart University and worked on staff training, internal coordination and quality control in PAUL Bakery’s marketing department. After roles in finance, media and services, Nan joined ALT at its founding and now handles IT support, administration and accounting.", th: "เรียนเศรษฐศาสตร์ที่มหาวิทยาลัยเกษตรศาสตร์ เคยดูแลงานประสานงานภายใน วางแผนฝึกอบรม และควบคุมคุณภาพในฝ่ายการตลาดของ PAUL Bakery ผ่านงานด้านการเงิน สื่อ และธุรกิจบริการ ก่อนมาร่วมงานกับ ALT ตั้งแต่ก่อตั้ง ปัจจุบันดูแลด้านไอที งานธุรการ และบัญชี" },
      },
    ],

    partners: [
      {
        id: 'p1',
        initials: 'KH',
        loc: 'Tokyo',
        photo: '../assets/images/members/p1.jpg',
        name: { ja: "松川祐子", en: "Yuko Matsukawa", th: "Yuko Matsukawa" },
        role: { ja: "デザイナー / ディレクター", en: "Designer / Director", th: "นักออกแบบ / ผู้อำนวยการฝ่ายออกแบบ" },
        bio: { ja: "お茶の水女子大学を卒業し、NTTデータ本社での勤務を経て、情報科学芸術アカデミーを卒業。デザイナーとして22年の経験を持ち、東京藝術大学と武蔵野美術大学で非常勤講師を務める。", en: "Yuko Matsukawa graduated from Ochanomizu University, worked at NTT DATA headquarters and went on to study at the International Academy of Media Arts and Sciences. A designer with 22 years of experience, Matsukawa also teaches part-time at Tokyo University of the Arts and Musashino Art University.", th: "จบการศึกษาจากมหาวิทยาลัยโอชาโนมิสึ เคยทำงานที่สำนักงานใหญ่ของ NTT DATA ก่อนจบการศึกษาจาก International Academy of Media Arts and Sciences มีประสบการณ์ด้านการออกแบบ 22 ปี และเป็นอาจารย์พิเศษที่มหาวิทยาลัยศิลปะโตเกียวและมหาวิทยาลัยศิลปะมูซาชิโนะ" },
      },
      {
        id: 'p2',
        initials: 'SM',
        loc: 'Osaka / Bangkok',
        photo: '../assets/images/members/p2.png',
        name: { ja: "荒木由香里", en: "Yukari Araki", th: "Yukari Araki" },
        role: { ja: "デザイナー / ディレクター", en: "Designer / Director", th: "นักออกแบบ / ผู้อำนวยการฝ่ายออกแบบ" },
        bio: { ja: "ソフトディバイスでUI/UXとグラフィックデザインを手がけた後、オルトに参加。デザイナー歴は21年で、東京農業大学では非常勤講師として教壇に立つ。", en: "Yukari Araki joined ALT after working in UI, UX and graphic design at Softdevice. Alongside a 21-year career in design, Araki teaches part-time at Tokyo University of Agriculture.", th: "เคยออกแบบ UI/UX และงานกราฟิกที่ Softdevice ก่อนมาร่วมงานกับ ALT มีประสบการณ์ด้านการออกแบบ 21 ปี และเป็นอาจารย์พิเศษที่มหาวิทยาลัยเกษตรศาสตร์โตเกียว" },
      },
      {
        id: 'p3',
        initials: 'KT',
        loc: 'Tokyo',
        photo: '../assets/images/members/p3.jpg',
        name: { ja: "加藤亮", en: "Ryo Kato", th: "Ryo Kato" },
        role: { ja: "イベント・展示会ディレクター", en: "Event & Exhibition Director", th: "ผู้อำนวยการฝ่ายอีเวนต์และนิทรรศการ" },
        bio: { ja: "タイでの官公庁関連イベントのブース施工、日本側事務局の運営、大規模な音楽フェスのディレクションを経験。オルトには創業時から参加し、展示会やイベントに加えてWeb制作の進行も指揮する。", en: "Ryo Kato has managed booth construction for public-sector events in Thailand, run event offices in Japan and directed production at a major Japanese music festival. A founding member of ALT, Kato also directs web projects.", th: "มีประสบการณ์ดูแลงานก่อสร้างบูทในงานของหน่วยงานภาครัฐในไทย บริหารสำนักงานประสานงานฝั่งญี่ปุ่น และกำกับการผลิตงานเทศกาลดนตรีขนาดใหญ่ในญี่ปุ่น ร่วมงานกับ ALT ตั้งแต่ก่อตั้ง ปัจจุบันดูแลทั้งงานอีเวนต์ นิทรรศการ และการผลิตเว็บไซต์" },
      },
      {
        id: 'p4',
        initials: 'YN',
        loc: 'Fukuoka',
        photo: '../assets/images/members/p4.png',
        name: { ja: "川島美桜", en: "Mio Kawashima", th: "Mio Kawashima" },
        role: { ja: "デザイナー", en: "Designer", th: "นักออกแบบ" },
        bio: { ja: "WebサイトとアプリのUIを設計する。画面に何をどう配置するかを考え、そこで使うビジュアルも制作する。", en: "Mio Kawashima designs interfaces for websites and apps. The work covers both the layout of each screen and the visuals that appear on it.", th: "ออกแบบส่วนติดต่อผู้ใช้สำหรับเว็บไซต์และแอปพลิเคชัน ดูแลทั้งการจัดวางองค์ประกอบบนหน้าจอและการสร้างภาพที่ใช้ในแต่ละหน้า" },
      },
      {
        id: 'p5',
        initials: 'AR',
        loc: 'Bangkok',
        photo: '../assets/images/members/p5.png',
        name: { ja: "飯野篤志", en: "Atsushi Iino", th: "Atsushi Iino" },
        role: { ja: "フロントエンドエンジニア", en: "Front-End Engineer", th: "วิศวกรฟรอนต์เอนด์" },
        bio: null,
      },
      {
        id: 'p6',
        initials: 'MI2',
        loc: 'Tokyo',
        photo: '../assets/images/members/p6.jpg',
        name: { ja: "波形理世", en: "Riyo Namigata", th: "Riyo Namigata" },
        role: { ja: "空間デザイナー", en: "Spatial Designer", th: "นักออกแบบพื้นที่" },
        bio: { ja: "カリフォルニア大学バークレー校と東京大学大学院で建築を学び、空間設計とビジュアルデザインに携わる。建築で学んだ構造の捉え方を、立体表現や印刷物のレイアウトにも生かし、調査の設計も手がける。", en: "Riyo Namigata studied architecture at UC Berkeley and the University of Tokyo’s graduate school. That training informs work in spatial and visual design, from 3D models to layouts for print. Namigata also designs research studies.", th: "ศึกษาสถาปัตยกรรมที่มหาวิทยาลัยแคลิฟอร์เนีย เบิร์กลีย์ และในระดับบัณฑิตศึกษาที่มหาวิทยาลัยโตเกียว นำวิธีคิดเรื่องโครงสร้างมาใช้ทั้งในการออกแบบพื้นที่ งานสามมิติ และการจัดหน้าสิ่งพิมพ์ อีกด้านหนึ่งทำงานออกแบบกระบวนการวิจัย" },
      },
      {
        id: 'p7',
        initials: 'CN',
        loc: 'Bangkok',
        photo: '../assets/images/members/p7.jpg',
        name: { ja: "丸山裕子", en: "Yuko Maruyama", th: "Yuko Maruyama" },
        role: { ja: "イラストレーター", en: "Illustrator", th: "นักวาดภาพประกอบ" },
        bio: { ja: "20年以上にわたり、イラスト、漫画、キャラクターデザインを手がけてきた。人物のやわらかな表情から細部まで描き込んだ構図まで、題材に合わせて描き分ける。", en: "Yuko Maruyama has drawn illustrations, comics and characters for more than 20 years. The work ranges from a subtle change in a character’s expression to an intricately composed scene.", th: "วาดภาพประกอบ การ์ตูน และออกแบบตัวละครมากว่า 20 ปี ปรับลายเส้นและองค์ประกอบให้เข้ากับเรื่องที่เล่า ตั้งแต่สีหน้าอ่อนโยนของตัวละครไปจนถึงฉากที่มีรายละเอียดซับซ้อน" },
      },
      {
        id: 'p8',
        initials: 'HS',
        loc: 'Tokyo',
        photo: '../assets/images/members/p8.jpg',
        name: { ja: "赤垣敬典", en: "Takanori Akagaki", th: "Takanori Akagaki" },
        role: { ja: "エンジニア / ディレクター", en: "Engineer / Director", th: "วิศวกร / ผู้อำนวยการโครงการ" },
        bio: { ja: "利用者が触れる画面から裏側のシステムまで、設計、開発、運用に携わる。動作の安定したコードを書くことに加え、複雑な技術の話を相手に合わせてわかりやすく説明することを得意とする。", en: "Takanori Akagaki designs, builds and maintains both front-end and back-end systems. Colleagues value Akagaki’s reliable code and knack for explaining complex technical decisions in plain language.", th: "ดูแลงานออกแบบ พัฒนา และบำรุงรักษาระบบทั้งส่วนที่ผู้ใช้เห็นบนหน้าจอและระบบเบื้องหลัง ถนัดทั้งการเขียนโค้ดให้ทำงานได้เสถียรและการอธิบายเรื่องทางเทคนิคที่ซับซ้อนให้เข้าใจง่าย" },
      },
      {
        id: 'p9',
        initials: 'KW',
        loc: 'Bangkok',
        photo: '../assets/images/members/p9.jpg',
        name: { ja: "広江彩子", en: "Ayako Hiroe", th: "Ayako Hiroe" },
        role: { ja: "SEOエンジニア", en: "SEO Engineer", th: "วิศวกร SEO" },
        bio: null,
      },
      {
        id: 'p10',
        initials: 'FF',
        loc: 'Bangkok / Tokyo',
        photo: '../assets/images/members/p10.jpg',
        name: { ja: "フィオナ・ツォイ", en: "Fiona Tsoi", th: "Fiona Tsoi" },
        role: { ja: "SEOプランナー / ライター", en: "SEO Planner / Writer", th: "นักวางแผน SEO / นักเขียน" },
        bio: { ja: "オルトの創業時から、記事の執筆やブランド設計に携わる。調査で集めた情報を整理し、何をどの順番で伝えるかを決めてから、文章にまとめる。", en: "Fiona Tsoi has worked on content and brand strategy since ALT’s founding. Detailed research shapes both the message and the order in which readers encounter it.", th: "ร่วมงานกับ ALT มาตั้งแต่ก่อตั้ง ทั้งงานเขียนบทความและการวางแนวทางแบรนด์ เริ่มจากค้นคว้าและจัดระเบียบข้อมูล เลือกประเด็นและลำดับเรื่องก่อนลงมือเขียน" },
      },
      {
        id: 'p11',
        initials: 'MK',
        loc: 'Tokyo',
        photo: '../assets/images/members/p11.jpg',
        name: { ja: "江尻亜由子", en: "Ayuko Ejiri", th: "Ayuko Ejiri" },
        role: { ja: "編集 / ライター", en: "Editor / Writer", th: "บรรณาธิการ / นักเขียน" },
        bio: null,
      },
      {
        id: 'p12',
        initials: 'TN',
        loc: 'Osaka',
        photo: '../assets/images/members/p12.jpg',
        name: { ja: "喜多二三雄", en: "Fumio Kita", th: "Fumio Kita" },
        role: { ja: "カメラマン", en: "Photographer", th: "ช่างภาพ" },
        bio: null,
      },
      {
        id: 'p13',
        initials: 'PL',
        loc: 'Bangkok',
        photo: '../assets/images/members/p13.jpg',
        name: { ja: "森小百合", en: "Sayuri Mori", th: "Sayuri Mori" },
        role: { ja: "デザイナー / 総務", en: "Designer / Administration", th: "นักออกแบบ / ฝ่ายธุรการ" },
        bio: { ja: "京都造形芸術大学でキャラクターデザインを学び、ECサイト制作会社での勤務を経て、オルトの創業に参加。現在はデザイン制作の補助と、社内の総務・経理を兼ねる。", en: "Sayuri Mori studied character design at Kyoto University of Art and Design and worked at an e-commerce web agency before joining ALT at its founding. Mori assists the design team and handles office administration and accounting.", th: "เรียนการออกแบบตัวละครที่มหาวิทยาลัยศิลปะและการออกแบบเกียวโต และเคยทำงานกับบริษัทผลิตเว็บไซต์อีคอมเมิร์ซก่อนร่วมก่อตั้ง ALT ปัจจุบันช่วยทีมผลิตงานออกแบบควบคู่กับการดูแลงานธุรการและบัญชี" },
      },
    ],

    advisors: [
      {
        id: 'matsuda',
        initials: 'MM',
        loc: 'Japan',
        photo: '../assets/images/members/matsuda.jpg',
        name: { ja: "長田元気", en: "Dr. Genki Osada", th: "Dr. Genki Osada" },
        role: { ja: "テクノロジー開発・AI活用領域（LINEヤフー研究所）", en: "Technology Development & AI Applications (LINE Yahoo Research Institute)", th: "การพัฒนาเทคโนโลยีและการประยุกต์ใช้ AI (LINE Yahoo Research Institute)" },
        bio: { ja: "博士（工学）。教師なし学習を専門に、密度推定、潜在空間、多様性モデルを研究する。オルトでは、生成AIや機械学習によるWebサイトの改善と業務自動化システムの開発を監修し、Web制作のどの工程を自動化できるかを共同研究している。", en: "Dr. Genki Osada holds a doctorate in engineering and studies unsupervised learning, including density estimation, latent spaces and diversity models. At ALT, he advises on the use of generative AI and machine learning to improve websites and automate business processes. His joint research examines which stages of web production can be automated.", th: "จบปริญญาเอกด้านวิศวกรรมศาสตร์ เชี่ยวชาญการเรียนรู้ของเครื่องแบบไม่มีผู้สอน โดยศึกษาการประมาณความหนาแน่น ปริภูมิแฝง และแบบจำลองความหลากหลาย ที่ ALT ให้คำปรึกษาและกำกับการใช้ Generative AI และแมชชีนเลิร์นนิงเพื่อปรับปรุงเว็บไซต์และพัฒนาระบบงานอัตโนมัติ รวมถึงร่วมวิจัยว่าขั้นตอนใดในการผลิตเว็บไซต์สามารถทำงานอัตโนมัติได้" },
      },
      {
        id: 'fujie',
        initials: 'DF',
        loc: 'Thailand',
        photo: '../assets/images/members/fujie.jpg',
        name: { ja: "マトゥラダー", en: "Dr. Mathurada Bejrananda", th: "Dr. Mathurada Bejrananda" },
        role: { ja: "ブランディング・デザイン戦略領域（RMUTR）", en: "Branding & Design Strategy (RMUTR)", th: "การสร้างแบรนด์และกลยุทธ์การออกแบบ (RMUTR)" },
        bio: { ja: "ロンドン芸術大学で修士号、ブルネル大学でデザイン学の博士号を取得。行政、大学、地域住民、企業が一緒にデザインを考える手法を研究している。オルトでは、ブランディングと展示デザインの調査・戦略立案に携わる。", en: "Dr. Mathurada Bejrananda earned a master’s at the University of the Arts London and a doctorate in design at Brunel University. Her research explores how residents, public agencies, universities and businesses can design together. At ALT, she advises on research and strategy for branding and exhibition projects.", th: "จบปริญญาโทจาก University of the Arts London และปริญญาเอกด้านการออกแบบจาก Brunel University ศึกษาวิธีออกแบบร่วมกันระหว่างชุมชน ภาครัฐ มหาวิทยาลัย และภาคธุรกิจ ที่ ALT ให้คำปรึกษาด้านการวิจัยและวางกลยุทธ์สำหรับงานสร้างแบรนด์และออกแบบนิทรรศการ" },
      },
      {
        id: 'haji',
        initials: 'HH',
        loc: 'Japan / Thailand',
        photo: '../assets/images/members/haji.png',
        name: { ja: "ミザヌール", en: "Dr. Md. Mizanur Rahoman", th: "Dr. Md. Mizanur Rahoman" },
        role: { ja: "教育DX・ナレッジデザイン領域（BRUR）", en: "Digital Transformation in Education & Knowledge Design (BRUR)", th: "การเปลี่ยนผ่านสู่ดิจิทัลด้านการศึกษาและการออกแบบความรู้ (BRUR)" },
        bio: { ja: "日本の国立情報学研究所で情報学の博士号を取得し、ベグム・ロケヤ大学で工学技術学部長を務める。専門はセマンティックWebや知識グラフ、時間情報検索。オルトと進める教育AI「MathAssist」の研究では、教材の自動生成や学習支援の仕組みを開発している。", en: "Dr. Md. Mizanur Rahoman earned a doctorate in informatics at Japan’s National Institute of Informatics and serves as Dean of Engineering and Technology at Begum Rokeya University, Rangpur. His fields include the semantic web, knowledge graphs and temporal information retrieval. He works with ALT on MathAssist, researching how AI can generate teaching materials and support learners.", th: "จบปริญญาเอกด้านสารสนเทศศาสตร์จากสถาบันสารสนเทศแห่งชาติของญี่ปุ่น และดำรงตำแหน่งคณบดีคณะวิศวกรรมศาสตร์และเทคโนโลยี มหาวิทยาลัยเบกุม โรเกยา เมืองรังปูร์ เชี่ยวชาญด้านเว็บเชิงความหมาย กราฟความรู้ และการค้นคืนสารสนเทศเชิงเวลา ร่วมวิจัยและพัฒนา MathAssist กับ ALT เพื่อศึกษาการใช้ AI สร้างสื่อการสอนและช่วยผู้เรียน" },
      },
    ],

    strategic: [
      {
        id: 'parin',
        initials: 'PS',
        loc: '',
        plain: true,
        photo: '../assets/images/home-v2/partner-parin.jpg',
        name: { ja: 'Parin Sarasin', en: 'Parin Sarasin', th: 'Parin Sarasin' },
        role: { ja: "戦略パートナー｜Glowfish", en: "Strategic Partner | Glowfish", th: "พันธมิตรเชิงกลยุทธ์ | Glowfish" },
        bio: { ja: "Glowfishに所属し、オルトの戦略パートナーとして経営者との関係づくりに携わる。専門は事業開発とコミュニティづくり。", en: "Parin Sarasin works with ALT as a strategic partner from Glowfish. His work brings together business development, community building and relationships with senior executives.", th: "พันธมิตรเชิงกลยุทธ์ของ ALT จาก Glowfish มีความถนัดด้านการพัฒนาธุรกิจ การสร้างชุมชน และการสร้างความสัมพันธ์กับผู้บริหาร" },
      },
      {
        id: 'chinnatip',
        initials: 'CP',
        loc: '',
        plain: true,
        photo: '../assets/images/home-v2/partner-chinnatip.jpg',
        name: { ja: 'Chinnatip Phornprapha', en: 'Chinnatip Phornprapha', th: 'Chinnatip Phornprapha' },
        role: { ja: "戦略パートナー｜CEO, Siam Kokopelli", en: "Strategic Partner | CEO, Siam Kokopelli", th: "พันธมิตรเชิงกลยุทธ์ | CEO ของ Siam Kokopelli" },
        bio: { ja: "Siam KokopelliのCEO。オルトの戦略パートナーとして、タイでの市場開拓や、国をまたぐ企業同士の連携に携わる。", en: "Chinnatip Phornprapha is CEO of Siam Kokopelli. As a strategic partner to ALT, he works on developing the Thai market and building relationships between companies across borders.", th: "CEO ของ Siam Kokopelli ในฐานะพันธมิตรเชิงกลยุทธ์ของ ALT มีบทบาทในการพัฒนาตลาดไทยและสร้างความร่วมมือระหว่างธุรกิจต่างประเทศกับบริษัทในไทย" },
      },
      {
        id: 'nares',
        initials: 'ND',
        loc: '',
        plain: true,
        photo: '../assets/images/home-v2/partner-nares.jpg',
        name: { ja: 'Dr. Nares Damrongchai', en: 'Dr. Nares Damrongchai', th: 'Dr. Nares Damrongchai' },
        role: { ja: "戦略アドバイザー｜TCELS 元CEO", en: "Strategic Advisor | Former CEO, TCELS", th: "ที่ปรึกษาด้านกลยุทธ์ | อดีต CEO ของ TCELS" },
        bio: { ja: "TCELSの元CEO。科学技術とイノベーションを専門とし、ライフサイエンス分野の産業や、企業・研究機関の連携について助言する。", en: "Dr. Nares Damrongchai is a former CEO of TCELS. He advises on science and innovation, with a focus on the life sciences industry and how companies and research institutions work together.", th: "อดีต CEO ของ TCELS ให้คำปรึกษาด้านวิทยาศาสตร์และนวัตกรรม โดยเฉพาะอุตสาหกรรมชีววิทยาศาสตร์และความร่วมมือระหว่างภาคธุรกิจกับสถาบันวิจัย" },
      },
    ],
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
      hero_sub: "オルトのメンバー",
      hero_lead: "日タイの事業開発やマーケティング、デザイン、システム開発、イベント運営、研究を担当するメンバーをご紹介します。",
      jump_bkk: 'バンコクオフィス (11)',
      jump_partners: '東京オフィス (13)',
      jump_advisors: 'アドバイザー (3)',
      jump_gallery: 'Core Gallery View ↗',
      sec_bangkok: "バンコクのチーム",
      sec_partners: "東京のチーム",
      sec_advisors: "アドバイザー",
      sec_strategic: "事業パートナー",
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
      modal_title: 'お問い合わせ・無料相談',
      modal_desc: 'タイ進出・展示会・Web制作など、お気軽にご相談ください。1営業日以内に担当者よりご連絡いたします。',
      modal_submit: '送信する →',
      prof_open: "プロフィールを見る",
      prof_close: "プロフィールを閉じる",
      page_title: "バンコクと東京のメンバー｜オルトデザインオフィス",
      page_desc: "バンコクと東京で事業開発やマーケティング、デザイン、システム開発、イベント運営、研究に取り組むメンバーの経歴と専門分野を紹介します。",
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
      hero_sub: "Our team",
      hero_lead: "Meet the people behind our business development, marketing, design, software, events and research in Japan and Thailand.",
      jump_bkk: 'Bangkok Office (11)',
      jump_partners: 'Tokyo Office (13)',
      jump_advisors: 'Co-Research Members (3)',
      jump_gallery: 'Core Gallery View ↗',
      sec_bangkok: "",
      sec_partners: "",
      sec_advisors: "",
      sec_strategic: "",
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
      modal_title: 'Contact & Free Consultation',
      modal_desc: 'Reach out for Thailand market entry, exhibitions, UX design, or AI development. We reply within 1 business day.',
      modal_submit: 'Send Message →',
      prof_open: "View profile",
      prof_close: "Close profile",
      page_title: "Our Team in Bangkok and Tokyo | ALT Design Office",
      page_desc: "Meet the people who lead ALT’s business development, marketing, design, software, events and research projects in Bangkok and Tokyo.",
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
      hero_sub: "ทีมงานของเรา",
      hero_lead: "รู้จักทีมพัฒนาธุรกิจ การตลาด ออกแบบ พัฒนาระบบ จัดงาน และวิจัยของเราในไทยและญี่ปุ่น",
      jump_bkk: 'สำนักงานกรุงเทพฯ (11)',
      jump_partners: 'สำนักงานโตเกียว (13)',
      jump_advisors: 'ที่ปรึกษา (3)',
      jump_gallery: 'มุมมองแกลเลอรี Core ↗',
      sec_bangkok: "ทีมกรุงเทพฯ",
      sec_partners: "ทีมโตเกียว",
      sec_advisors: "ที่ปรึกษา",
      sec_strategic: "พันธมิตรทางธุรกิจ",
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
      prof_open: "ดูประวัติ",
      prof_close: "ปิดประวัติ",
      page_title: "รู้จักทีมกรุงเทพฯ และโตเกียว | ALT Design Office",
      page_desc: "ทำความรู้จักประสบการณ์และความเชี่ยวชาญของทีมพัฒนาธุรกิจ การตลาด ออกแบบ พัฒนาระบบ จัดงาน และวิจัยในกรุงเทพฯ และโตเกียว",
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

  Object.entries({"nobuto":{"ja":"日本とタイをつなぎ、社会の仕組みをデザインする","en":"Connecting Japan and Thailand through the design of social systems."},"navarat":{"ja":"データ分析とUX/UI戦略に高い経験値","en":"Turning data into strategy, and strategy into growth."},"sophawara":{"ja":"戦略を理解し、開発現場を動かす","en":"Bridging business and technology with precision."},"mind":{"ja":"デザインとマーケティングのあいだで、人とブランドをつなぐ。","en":"Designing stories that connect people and brands."},"panjarin":{"ja":"データから人を読み解くマーケター","en":"Decoding people through data-driven marketing."},"nutthiya":{"ja":"文化を読み取り、デザインで伝える","en":"Crafting designs that speak across cultures."},"minto":{"ja":"デザインと思考で、より良い体験をつくる","en":"Where academic insight meets digital creativity."},"yonamine":{"ja":"ユーザーに配慮した開発に定評。日本企業のファンも多い","en":"Blending art and code to shape experiences."},"mai":{"ja":"豊富なアイデアを活かした、数多くの開発提案に実績","en":"Building systems that balance logic and flexibility."},"pao":{"ja":"正確に、着実に。チームの信頼を支えるエンジニア","en":"Precision, speed, and beauty in every line of code."},"pong":{"ja":"チームを支え、現場を動かす","en":"Keeping creativity running behind the scenes."},"p1":{"ja":"難易度の高いクライアントを数多く担当","en":"Tackling challenging clients with design mastery"},"p2":{"ja":"理論に基づいた根拠あるデザイン提案","en":"Proposing designs grounded in theory"},"p3":{"ja":"現場と制作の両軸で支える、信頼のディレクター。","en":"Supporting both on-site and creative production"},"p4":{"ja":"感性と技術をつなぎ、新しい表現に挑む","en":"Bridging sensibility and technique to shape new expressions","th":"เชื่อมความรู้สึกเชิงสุนทรียะเข้ากับเทคนิค เพื่อท้าทายการแสดงออกรูปแบบใหม่"},"p6":{"ja":"理論と感性を行き来しながら、かたちにする","en":"Translating theory and sensibility into form"},"p7":{"ja":"絵で伝え、絵でつなぐ","en":"Conveying and connecting through illustration"},"p8":{"ja":"課題を見つけ、仕組みで解決する","en":"Identifying issues and solving them through systems"},"p10":{"ja":"積み重ねた言葉が、ブランドを強くする","en":"Building brands through the power of words"},"p13":{"ja":"チームを支え、デザインをつなぐ。","en":"Supporting the team; connecting design behind the scenes"},"matsuda":{"ja":"AI技術を実務に結びつける、理論と現場の橋渡し","en":"Bridging AI theory and real-world implementation."},"fujie":{"ja":"社会と組織をつなぐ、実践的デザインリサーチ","en":"Connecting organizations and communities through design research."},"haji":{"ja":"教育とテクノロジーをつなぐ、知識構造化の専門家","en":"Advancing educational innovation through structured knowledge and AI."}}).forEach(([id, c]) => {
    CATCHPHRASES[id] = { th: 'สร้างจุดเชื่อมต่อใหม่ระหว่างไทย–ญี่ปุ่น', ...CATCHPHRASES[id], ...c };
  });

  const DEFAULT_CATCH = {
    ja: '専門性と誠実なクリエイティブで、日タイの新しい接点をつくる',
    en: 'Creating meaningful Japan–Thailand touchpoints through craft and expertise',
    th: 'สร้างจุดเชื่อมต่อใหม่ระหว่างไทย–ญี่ปุ่นด้วยความเชี่ยวชาญและความใส่ใจ',
  };

  let expandedMemberId = null;
  const renderGroup = (containerId, list) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const ui = UI[currentLang] || UI.ja;
    container.innerHTML = '';

    list.forEach((m, index) => {
      const name = m.name[currentLang] || m.name.ja;
      const role = m.role[currentLang] || m.role.ja;
      const bio = m.bio ? m.bio[currentLang] || m.bio.ja : '';
      const catchObj = CATCHPHRASES[m.id] || DEFAULT_CATCH;
      const catchText = catchObj[currentLang] || catchObj.ja;
      const isExpanded = expandedMemberId === m.id;

      const card = document.createElement('article');
      card.dataset.memberId = m.id;
      card.className = `mb-card${isExpanded ? ' is-expanded' : ''}`;

      const mediaHtml = m.photo
        ? `<img src="${m.photo}" alt="${name.replace(/"/g, '&quot;')}" loading="lazy" />`
        : `<div class="mb-monogram"><span class="mb-mono-letters">${m.initials}</span><span class="mb-mono-loc">${m.loc}</span></div>`;
      const faceHtml = (badge) => `
          <span class="mb-photo-box">
            ${mediaHtml}${badge}
          </span>
          <span class="mb-card-meta">
            <span class="mb-card-role">${role}</span>
            <span class="mb-card-name">${name}</span>
          </span>`;

      // Nothing to open: a plain card, not a button
      if (!m.bio) {
        card.classList.add('is-static');
        card.innerHTML = `<div class="mb-card-visual">${faceHtml('')}</div>`;
        container.appendChild(card);
        return;
      }

      card.innerHTML = `
        <button type="button" class="mb-card-visual mb-toggle" aria-controls="member-bio-${m.id}">${faceHtml(
          '<span class="mb-prof-badge" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 1.5v10M1.5 6.5h10"/></svg></span>'
        )}</button>
        <div class="mb-inline-detail" id="member-bio-${m.id}" role="group" aria-labelledby="member-name-${m.id}">
          <div class="mb-inline-top">
            <span class="mb-inline-role">${role}${m.loc ? ' · ' + m.loc : ''}</span>
            <button type="button" class="mb-inline-close" aria-label="${ui.prof_close}"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg></button>
          </div>
          <span class="mb-inline-name" id="member-name-${m.id}">${name}</span>
          ${m.plain ? '' : `<span class="mb-inline-catch">${catchText}</span>`}
          <p class="mb-inline-bio">${bio.replace(/\n/g, '<br><br>')}</p>
        </div>
      `;

      const toggle = card.querySelector('.mb-toggle');
      const setOpen = (open) => {
        card.classList.toggle('is-expanded', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', `${name} · ${role} · ${open ? ui.prof_close : ui.prof_open}`);
        if (open) expandedMemberId = m.id;
        else if (expandedMemberId === m.id) expandedMemberId = null;
      };
      const collapse = () => {
        setOpen(false);
        toggle.focus({ preventScroll: true });
        toggle.scrollIntoView({ block: 'nearest' });
      };
      card.closeProfile = () => setOpen(false);
      setOpen(isExpanded);
      toggle.addEventListener('click', () => {
        if (card.classList.contains('is-expanded')) {
          collapse();
          return;
        }
        // One profile at a time, across all sections
        document.querySelectorAll('.mb-card.is-expanded').forEach((openCard) => openCard.closeProfile());
        setOpen(true);
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      card.querySelector('.mb-inline-close').addEventListener('click', collapse);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-expanded')) {
          e.preventDefault();
          collapse();
        }
      });

      container.appendChild(card);
    });
  };

  const renderAll = () => {
    const ui = UI[currentLang] || UI.ja;
    document.documentElement.lang = currentLang;
    document.title = ui.page_title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.page_desc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (ui[key] === undefined) return;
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
