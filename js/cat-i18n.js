/* category badges follow the selected language (<html lang>) */
(() => {
  // en, ja, th, then other spellings used in the pages
  const WORDS = [
    ['Web design', 'Web制作', 'เว็บไซต์', 'Website', 'ウェブサイト'],
    ['Events', 'イベント運営', 'การจัดงาน', 'Event', 'イベント', 'อีเวนต์'],
    ['Exhibitions', '展示会', 'งานแสดงสินค้า', 'Exhibition', 'นิทรรศการ'],
    ['Interpreting and translation', '通訳・翻訳', 'ล่ามและแปลภาษา', 'Interpretation', '通訳', 'ล่าม'],
    ['Startup support', 'スタートアップ支援', 'สตาร์ทอัพ', 'สนับสนุนสตาร์ทอัพ'],
    ['Sustainability', 'サステナビリティ', 'ความยั่งยืน'],
    ['Business visits', '企業視察', 'ดูงานธุรกิจ', 'Business Tour', 'ビジネスツアー', 'ビジネス視察', 'ทัวร์ธุรกิจ'],
    ['All', 'すべて', 'ทั้งหมด'],
    ['Works', '実績', 'ผลงาน'],
    ['News', 'ニュース', 'ข่าวสาร'],
    ['Voice', 'お客様の声', 'ความคิดเห็นจากลูกค้า'],
    ['Press coverage', 'メディア掲載', 'ข่าวจากสื่อ', 'Media', 'メディア', 'สื่อ'],
    ['Seminars and events', 'セミナー・イベント', 'สัมมนาและกิจกรรม', 'Seminar', 'セミナー', 'สัมมนา'],
    ['Company Catalog', '企業カタログ', 'แคตตาล็อกองค์กร'],
    ['Perspectives', 'コラム', 'คอลัมน์', 'Column'],
    ['Conference papers', '学会発表', 'งานนำเสนอวิชาการ', 'Conference Presentations', 'นำเสนอทางวิชาการ', 'Conference'],
    ['Co-Creation', '共創', 'การร่วมสร้างสรรค์', '共創プラットフォーム'],
    ['DX & AI', 'DX・AI', 'DX และ AI'],
    ['Market Entry', 'タイ進出支援', 'บุกตลาดไทย'],
    ['Web & Digital', 'Web・デジタル', 'เว็บและดิจิทัล'],
    ['Accessibility', 'アクセシビリティ', 'การเข้าถึง'],
    ['Flow Design', '動線設計', 'ออกแบบเส้นทาง'],
    ['Hospitality', 'ホスピタリティ', 'การบริการ'],
    ['Exhibitions & Events', '展示会・イベント', 'นิทรรศการและอีเวนต์']
  ];
  const INDEX = new Map();
  WORDS.forEach((w) => w.forEach((v) => INDEX.set(v.toLowerCase(), w)));

  const SELECTOR = '.hv2-wa-pill, .hv2-news-cat, .hv2-blog-cat, .wk-tag, .wk-pill, ' +
    '.nc-wk-tag, .nc-blog-tag, .sd-work-cat, .art-cat-pill, .wd-cat-badge, .wd-rel-tag, .vd-yellow-pill:not(#ndCategory)';

  const translate = () => {
    const lang = (document.documentElement.lang || 'ja').slice(0, 2);
    const col = { en: 0, ja: 1, th: 2 }[lang] ?? 1;
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.children.length || el.hasAttribute('data-i18n')) return;
      const now = el.textContent.trim();
      // keep the page's own casing when switching back to English
      const source = el.dataset.catOut === now ? el.dataset.catSrc : now;
      const out = source.split(' · ').map((part) => {
        const w = INDEX.get(part.trim().toLowerCase());
        if (!w) return part;
        if (col) return w[col];
        return part.trim().toLowerCase() === w[0].toLowerCase() ? part : w[0];
      }).join(' · ');
      el.dataset.catSrc = source;
      el.dataset.catOut = out;
      if (out !== now) el.textContent = out;
    });
  };


  // contact pop-up (labels, placeholders, thank-you text) and "all works" buttons
  const TXT = [
    ['お名前', 'Name', 'ชื่อ-นามสกุล'],
    ['貴社名', 'Company', 'ชื่อบริษัท'],
    ['メールアドレス', 'Email', 'อีเมล'],
    ['メッセージ', 'Message', 'ข้อความ'],
    ['お問い合わせを受け付けました', 'Your inquiry has been received', 'ได้รับข้อความของคุณเรียบร้อยแล้ว'],
    ['ご連絡ありがとうございます。内容を確認のうえ、東京またはバンコク拠点の担当者より折り返しご連絡いたします。',
      'Thank you for contacting us. After reviewing your message, our Tokyo or Bangkok team will get back to you.',
      'ขอบคุณที่ติดต่อเรา ทีมงานสำนักงานโตเกียวหรือกรุงเทพฯ จะติดต่อกลับหลังตรวจสอบข้อความของคุณ'],
    ['閉じる', 'Close', 'ปิด'],
    ['実績一覧へ', 'All projects', 'ผลงานทั้งหมด', 'All works', 'ดูผลงานทั้งหมด'],
  ];
  const PH = [
    ['山田 太郎 / Taro Yamada', 'Taro Yamada', 'เช่น สมชาย ใจดี'],
    ['株式会社〇〇', 'Company name', 'ชื่อบริษัทหรือองค์กร'],
    ['ご検討中のプロジェクトやスケジュールをお聞かせください', 'Tell us about your project and timeline', 'โปรดแจ้งโครงการและกำหนดเวลาที่คุณพิจารณาอยู่'],
  ];
  const mapOf = (list) => { const m = new Map(); list.forEach((w) => w.forEach((v) => m.set(v, w))); return m; };
  const TXT_MAP = mapOf(TXT);
  const PH_MAP = mapOf(PH);
  const translateUi = () => {
    const lang = (document.documentElement.lang || 'ja').slice(0, 2);
    const col = { ja: 0, en: 1, th: 2 }[lang] ?? 0;
    document.querySelectorAll('#contactModal, .sd-related-all-btn, .wd-related-all-btn').forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const t = n.nodeValue.trim();
        const w = t && TXT_MAP.get(t);
        if (w && w[col] !== t) n.nodeValue = n.nodeValue.replace(t, w[col]);
      }
      root.querySelectorAll('[placeholder]').forEach((el) => {
        const w = PH_MAP.get(el.getAttribute('placeholder'));
        if (w && w[col] !== el.getAttribute('placeholder')) el.setAttribute('placeholder', w[col]);
      });
    });
  };

  const translatePrivacy = () => {
    const lang = (document.documentElement.lang || 'ja').slice(0, 2);
    const label = { ja: 'プライバシーポリシー', en: 'Privacy Policy', th: 'นโยบายความเป็นส่วนตัว' }[lang] || 'プライバシーポリシー';
    document.querySelectorAll('.js-privacy-link').forEach((a) => { if (a.textContent !== label) a.textContent = label; });
  };

  /* footer text and button labels shared by every page: [ja, en, th], matched by data-ft */
  const SHARED = {
    48: ['実績', 'Our work', 'ผลงาน'],
    49: ['お客様の声', 'Client stories', 'เสียงจากลูกค้า'],
    50: ['ニュース', 'News', 'ข่าวสาร'],
    51: ['ブログ', 'Blog', 'บล็อก'],
    52: ['会社概要', 'Company', 'เกี่ยวกับเรา'],
    62: ['ページの先頭へ', 'Back to top', 'กลับขึ้นด้านบน'],
    69: ['バンコクと東京で、事業開発、デザイン、システム開発を手がけています。', 'Business development, design and software from our teams in Bangkok and Tokyo.', 'ทีมกรุงเทพฯ และโตเกียวรับงานพัฒนาธุรกิจ ออกแบบ และพัฒนาระบบ'],
    70: ['サービス', 'Services', 'บริการ'],
    71: ['オルトについて', 'About ALT', 'รู้จัก ALT'],
    72: ['私たちの仕事の進め方', 'How we work', 'วิธีทำงานของเรา'],
    73: ['バンコク本社', 'Bangkok head office', 'สำนักงานใหญ่กรุงเทพฯ'],
    74: ['東京法人', 'Tokyo affiliate', 'บริษัทในโตเกียว'],
    75: ['実績と読みもの', 'Work and articles', 'ผลงานและบทความ'],
    76: ['お問い合わせ', 'Get in touch', 'ติดต่อเรา'],
    78: ['タイ旅行業許可番号 11/14322', 'Thai tourism business licence 11/14322', 'ใบอนุญาตประกอบธุรกิจนำเที่ยวเลขที่ 11/14322'],
    79: ['プライバシーポリシー', 'Privacy policy', 'นโยบายความเป็นส่วนตัว'],
    80: ['Cookieポリシー', 'Cookie policy', 'นโยบายคุกกี้'],
    258: ['日タイ事業開発', 'Japan–Thailand Business Development', 'พัฒนาธุรกิจไทย–ญี่ปุ่น'],
    260: ['デザイン・マーケティング', 'Design & Marketing', 'การออกแบบและการตลาด'],
    262: ['テクノロジー・AI活用', 'Technology & AI', 'เทคโนโลยีและ AI'],
    264: ['展示会・イベント企画運営', 'Events & Exhibitions', 'การจัดอีเวนต์และนิทรรศการ'],
    266: ['リサーチ・産官学連携', 'Research & Innovation', 'การวิจัยและนวัตกรรม'],
    268: ['ヘルスケア・ウェルネス', 'Healthcare & Wellness', 'สุขภาพและเวลเนส'],
  };
  const LABELS = {
    lang: ['言語を選ぶ', 'Select language', 'เลือกภาษา'],
    open: ['メニューを開く', 'Open menu', 'เปิดเมนู'],
    close: ['メニューを閉じる', 'Close menu', 'ปิดเมนู'],
    top: ['ページの先頭へ', 'Back to top', 'กลับขึ้นด้านบน'],
    home: ['オルトデザインオフィス ホーム', 'ALT Design Office home', 'หน้าแรก ALT Design Office'],
    sns: ['公式アカウント', 'Follow us', 'ติดตามเรา'],
  };
  const menuBtn = document.querySelector('.hv2-mobile-btn');
  const translateShared = () => {
    const col = { ja: 0, en: 1, th: 2 }[(document.documentElement.lang || 'ja').slice(0, 2)] ?? 0;
    document.querySelectorAll('[data-ft]').forEach((el) => {
      const text = SHARED[el.dataset.ft]?.[col];
      if (text && el.textContent !== text) el.textContent = text;
    });
    const label = (sel, name) => document.querySelectorAll(sel).forEach((el) => el.setAttribute('aria-label', LABELS[name][col]));
    label('.hv2-lang-switch', 'lang');
    label('.alt-ft-pagetop, #altBackToTop', 'top');
    label('.alt-ft-socials', 'sns');
    label('.hv2-brand-logo, .alt-ft-logo', 'home');
    const pageLabel = ['{n}ページ目', 'Page {n}', 'หน้า {n}'][col];
    document.querySelectorAll('.wk-page-btn, .vp-page-btn, .nc-page-btn').forEach((el) => {
      const n = el.textContent.trim();
      const text = /^\d+$/.test(n) ? pageLabel.replace('{n}', n) : ['次へ', 'Next', 'ถัดไป'][col];
      if (el.getAttribute('aria-label') !== text) el.setAttribute('aria-label', text);
    });
    if (menuBtn) label('.hv2-mobile-btn', menuBtn.getAttribute('aria-expanded') === 'true' ? 'close' : 'open');
  };
  if (menuBtn) new MutationObserver(translateShared).observe(menuBtn, { attributes: true, attributeFilter: ['aria-expanded'] });

  /* page <title>: translate the fixed Japanese suffix to the selected language */
  const TITLE_MAP = [
    ['会社概要・企業理念・アクセス', 'Company Profile, Philosophy & Access', 'ข้อมูลบริษัท ปรัชญา และการเดินทาง'],
    ['お問い合わせ・無料相談', 'Contact & Free Consultation', 'ติดต่อเราและปรึกษาฟรี'],
    ['主要メンバー・パートナー・顧問', 'Core Members, Partners & Advisors', 'สมาชิกหลัก พาร์ทเนอร์ และที่ปรึกษา'],
    ['代表ご挨拶', 'Message from the CEO', 'สารจากผู้บริหาร'],
    ['ニュース詳細', 'News Detail', 'รายละเอียดข่าว'],
    ['お知らせ・ブログ・お客様の声', 'News, Blog & Client Voices', 'ข่าวสาร บล็อก และเสียงจากลูกค้า'],
    ['プライバシーポリシー・情報管理方針', 'Privacy Policy & Information Management', 'นโยบายความเป็นส่วนตัวและการจัดการข้อมูล'],
    ['作業の流れ（9つのステップ）', 'Workflow (9 Steps)', 'ขั้นตอนการทำงาน (9 ขั้นตอน)'],
    ['サービス詳細', 'Service Detail', 'รายละเอียดบริการ'],
    ['サービス一覧', 'Services', 'บริการทั้งหมด'],
    ['お客様の声 詳細インタビュー', 'Client Interview', 'บทสัมภาษณ์ลูกค้า'],
    ['お客様の声・導入事例', 'Client Voices & Case Studies', 'เสียงจากลูกค้าและกรณีศึกษา'],
    ['制作・プロジェクト実績一覧', 'Project Portfolio', 'ผลงานและโปรเจกต์'],
    ['東京 × バンコク 日タイ事業デザイン支援', 'Tokyo × Bangkok Japan–Thailand Business Design Support', 'Tokyo × Bangkok บริการออกแบบธุรกิจญี่ปุ่น–ไทย'],
  ];
  // list pages: title and search description
  const PAGE_META = {
    service: { title: ['日本とタイで提供する6つのサービス｜オルトデザインオフィス', 'Services in Japan and Thailand | ALT Design Office', 'บริการในไทยและญี่ปุ่น | ALT Design Office'], desc: ['日タイの事業開発、ブランディングとマーケティング、システム開発とAI活用、展示会運営、共同研究、ヘルスケア・ウェルネス分野のタイFDA申請支援など、6分野の仕事と事例を紹介します。', 'Explore ALT’s services in Japan and Thailand, from business development and design to software, events, research and support with Thai FDA applications.', 'ดูงานทั้งหกด้านของ ALT ในไทยและญี่ปุ่น ตั้งแต่พัฒนาธุรกิจ ออกแบบและทำการตลาด พัฒนาระบบและใช้ AI จัดงาน ทำวิจัย จนถึงช่วยยื่นคำขอต่อ อย. ไทย'] },
    works: { title: ['プロジェクト実績｜オルトデザインオフィス', 'Our Projects | ALT Design Office', 'ผลงานของ ALT Design Office'], desc: ['日本経済新聞社「ScoutAsia」の2言語サイトや、ジェトロの日本パビリオンなど、オルトが日本とタイで手がけたプロジェクトと担当範囲を紹介します。', 'Explore ALT’s role in projects across Japan and Thailand, including Nikkei’s bilingual ScoutAsia website and the design and operation of JETRO’s Japan Pavilion.', 'ดูงานที่ ALT รับผิดชอบในไทยและญี่ปุ่น เช่น การออกแบบเว็บไซต์สองภาษาให้ ScoutAsia ของนิกเคอิ และการออกแบบและดูแลพาวิลเลียนญี่ปุ่นของเจโทร'] },
    voice: { title: ['お客様の声｜オルトデザインオフィス', 'Client Stories | ALT Design Office', 'เสียงจากลูกค้า | ALT Design Office'] },
  }[(location.pathname.match(/\/(service|works|voice)(?:\.html)?$/) || [])[1]];
  const BASE_TITLE = document.title;
  const TITLE_ROW = TITLE_MAP.find((r) => BASE_TITLE.includes(r[0]));
  const TITLE_VARIANTS = TITLE_ROW ? TITLE_ROW.map((s) => BASE_TITLE.replace(TITLE_ROW[0], s)) : [];
  const translateTitle = () => {
    if (PAGE_META) {
      const col = { ja: 0, en: 1, th: 2 }[(document.documentElement.lang || 'ja').slice(0, 2)] ?? 0;
      if (document.title !== PAGE_META.title[col]) document.title = PAGE_META.title[col];
      const meta = document.querySelector('meta[name="description"]');
      if (PAGE_META.desc && meta && meta.content !== PAGE_META.desc[col]) meta.content = PAGE_META.desc[col];
      return;
    }
    if (!TITLE_ROW || !TITLE_VARIANTS.includes(document.title)) return; /* detail pages set their own title */
    const lang = (document.documentElement.lang || 'ja').slice(0, 2);
    const next = TITLE_VARIANTS[{ ja: 0, en: 1, th: 2 }[lang] ?? 0];
    if (document.title !== next) document.title = next;
  };
  new MutationObserver(() => { translate(); translateUi(); translatePrivacy(); translateTitle(); translateShared(); }).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['lang']
  });
  translate();
  translateUi();
  translatePrivacy();
  translateTitle();
  translateShared();
})();
