(() => {
  'use strict';

  // Unified News Detail (shown for every News item clicked)
  const UNIFIED_NEWS = {
    badge: 'NEWS',
    date: '2026.06.04',
    website: 'https://syncforum.asia/',
    ja: {
      title: '代表・信藤がJTBFに寄稿｜イベントづくりから見える日タイ協力の現在地',
      paragraphs: [
        '日タイ・ビジネスフォーラム（JTBF）は、日タイ両国の経済・文化交流を深めることを目的に設立された組織で、2002年以降、両国間のビジネスや友好関係の発展に取り組んでいます。日系企業のタイ進出や、タイ企業の日本市場開拓を支援するプラットフォームとして、さまざまな活動を展開しています。',
        'このたび、代表の信藤が、JTBF広報委員会のリレーエッセイ第43回に寄稿しました。',
        '今回のエッセイでは、2026年6月26日にバンコク・サイアムパラゴンで開催される「SYNC Design & Innovation in SITE 2026」の企画・運営に携わる立場から、イベントづくりを通じて見えてきた日タイ協力の現在地について述べています。',
        'SYNCは、タイ国家イノベーション庁（NIA）が主催する「SITE 2026」の2日目プログラムとして開催される、デザインとイノベーションをテーマにした国際イベントです。日本とタイを中心に、デザイナー、ビジネスパーソン、行政関係者、スタートアップ関係者などが集まり、知見の共有や新たな協力関係の創出を目指します。',
        'エッセイでは、日タイ協力の形が「日本の技術やノウハウをタイへ届ける」一方向の関係から、互いの強みを持ち寄り、新しい取り組みを共に生み出す関係へと変化していることに触れています。また、イベント準備の現場を通じて、人と人との信頼関係が日タイ協力を支える大きな力であることについても述べています。',
        '詳しい内容は、JTBF公式サイトのリレーエッセイをご覧ください。',
      ],
      event: 'SYNC Design & Innovation in SITE 2026',
      dateText: '2026年6月26日',
      venue: 'Siam Paragon Hall, Bangkok',
    },
    en: {
      title: 'CEO Hiroyuki Nobuto Contributes to JTBF | The Current State of Japan–Thailand Collaboration Through Event Creation',
      paragraphs: [
        'The Japan–Thailand Business Forum (JTBF) was established to deepen economic and cultural exchange between Japan and Thailand, working since 2002 to advance bilateral business and friendship.',
        'Our CEO, Hiroyuki Nobuto, recently contributed to the 43rd installment of the JTBF Public Relations Committee’s relay essay series.',
        'In the essay, writing from the perspective of planning and operating “SYNC Design & Innovation in SITE 2026” at Siam Paragon in Bangkok on June 26, 2026, he reflects on how Japan–Thailand collaboration is evolving.',
        'SYNC is an international event themed around design and innovation, held as Day 2 of “SITE 2026” hosted by Thailand’s National Innovation Agency (NIA), bringing together designers, business leaders, public officials, and startups from Japan and Thailand.',
        'The essay highlights how bilateral collaboration is shifting from a one-way flow of Japanese technology into Thailand toward co-creation where both sides contribute their strengths—supported by human trust built on the ground.',
        'For the full essay, please visit the official JTBF website.',
      ],
      event: 'SYNC Design & Innovation in SITE 2026',
      dateText: 'June 26, 2026',
      venue: 'Siam Paragon Hall, Bangkok',
    },
    th: {
      title: 'ซีอีโอฮิโรยูกิ โนบุโตะ ร่วมเขียนบทความให้ JTBF | มุมมองความร่วมมือไทย–ญี่ปุ่นผ่านการจัดอีเวนต์',
      paragraphs: [
        'Japan–Thailand Business Forum (JTBF) ก่อตั้งขึ้นเพื่อส่งเสริมการแลกเปลี่ยนทางเศรษฐกิจและวัฒนธรรมระหว่างไทยและญี่ปุ่น โดยดำเนินกิจกรรมสนับสนุนธุรกิจและความสัมพันธ์อันดีมาตั้งแต่ปี 2002',
        'ล่าสุด คุณฮิโรยูกิ โนบุโตะ ซีอีโอของเรา ได้ร่วมเขียนบทความในคอลัมน์ Relay Essay ครั้งที่ 43 ของคณะกรรมการประชาสัมพันธ์ JTBF',
        'ในบทความนี้ ได้ถ่ายทอดมุมมองจากบทบาทผู้วางแผนและดำเนินงาน “SYNC Design & Innovation in SITE 2026” ที่จะจัดขึ้น ณ สยามพารากอน กรุงเทพฯ ในวันที่ 26 มิถุนายน 2026',
        'SYNC เป็นงานระดับนานาชาติด้านดีไซน์และนวัตกรรมซึ่งจัดเป็นโปรแกรมวันที่สองของงาน “SITE 2026” โดยสำนักงานนวัตกรรมแห่งชาติ (NIA) เพื่อรวมนักออกแบบ นักธุรกิจ ภาครัฐ และสตาร์ทอัพจากไทยและญี่ปุ่นมาแลกเปลี่ยนองค์ความรู้และสร้างความร่วมมือใหม่ๆ',
        'บทความชี้ให้เห็นว่าความร่วมมือไทย–ญี่ปุ่นกำลังเปลี่ยนจากการถ่ายทอดเทคโนโลยีจากญี่ปุ่นสู่ไทยแบบทางเดียว ไปสู่การร่วมสร้างสรรค์ (Co-creation) ที่ต่างฝ่ายต่างนำจุดแข็งมาผสานกันบนพื้นฐานของความไว้วางใจ',
        'สามารถอ่านบทความฉบับเต็มได้ที่เว็บไซต์อย่างเป็นทางการของ JTBF',
      ],
      event: 'SYNC Design & Innovation in SITE 2026',
      dateText: '26 มิถุนายน 2026',
      venue: 'Siam Paragon Hall, Bangkok',
    },
  };

  const UI_STRINGS = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_about: '私たちについて',
      nav_company: '会社概要',
      nav_message: '代表ご挨拶',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '制作実績',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_members: 'コアメンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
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
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_members: 'Core Members',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      contact_cta: 'Get in Touch for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our 2026 Corporate Profile & case study deck',
      pf_recruit: 'Collaborating across Bangkok and Tokyo',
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
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสาร Corporate Profile 2026 และกรณีศึกษา',
      pf_recruit: 'ร่วมงานและสร้างความร่วมมือทั้งในกรุงเทพฯ และโตเกียว',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI_STRINGS[saved]) currentLang = saved;
  } catch (_) {}

  const renderNews = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const t = UNIFIED_NEWS[currentLang] || UNIFIED_NEWS.ja;

    document.documentElement.lang = currentLang;
    document.title = `${t.title} | NEWS | ALT Design Office`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    const bcEl = document.getElementById('ndBreadcrumbTitle');
    if (bcEl) bcEl.textContent = t.title;
    const catEl = document.getElementById('ndCategory');
    if (catEl) catEl.textContent = UNIFIED_NEWS.badge;
    const dateEl = document.getElementById('ndDate');
    if (dateEl) {
      dateEl.textContent = UNIFIED_NEWS.date;
      dateEl.setAttribute('datetime', UNIFIED_NEWS.date.replace(/\./g, '-'));
    }
    const titleEl = document.getElementById('ndTitle');
    if (titleEl) titleEl.textContent = t.title;

    const pWrap = document.getElementById('ndParagraphs');
    if (pWrap) {
      pWrap.innerHTML = t.paragraphs.map((p) => `<p>${p}</p>`).join('');
    }

    const evEl = document.getElementById('ndInfoEvent');
    if (evEl) evEl.textContent = t.event;
    const dEl = document.getElementById('ndInfoDate');
    if (dEl) dEl.textContent = t.dateText;
    const vEl = document.getElementById('ndInfoVenue');
    if (vEl) vEl.textContent = t.venue;
    const wEl = document.getElementById('ndInfoWebsite');
    if (wEl) {
      wEl.innerHTML = `<a href="${UNIFIED_NEWS.website}" target="_blank" rel="noopener noreferrer">${UNIFIED_NEWS.website}</a>`;
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI_STRINGS[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderNews();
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

  // Contact CTA
  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });

  renderNews();
})();
