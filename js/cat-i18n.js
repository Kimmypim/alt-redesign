/* category badges follow the selected language (<html lang>) */
(() => {
  // en, ja, th, then other spellings used in the pages
  const WORDS = [
    ['Website', 'ウェブサイト', 'เว็บไซต์'],
    ['Event', 'イベント', 'อีเวนต์'],
    ['Exhibition', '展示会', 'นิทรรศการ', 'Exhibitions'],
    ['Interpretation', '通訳', 'ล่าม'],
    ['Startup Support', 'スタートアップ支援', 'สนับสนุนสตาร์ทอัพ'],
    ['Sustainability', 'サステナビリティ', 'ความยั่งยืน'],
    ['Business Tour', 'ビジネスツアー', 'ทัวร์ธุรกิจ'],
    ['All', 'すべて', 'ทั้งหมด'],
    ['Works', '実績', 'ผลงาน'],
    ['News', 'ニュース', 'ข่าวสาร'],
    ['Voice', 'お客様の声', 'ความคิดเห็นจากลูกค้า'],
    ['Media', 'メディア', 'สื่อ'],
    ['Seminar', 'セミナー', 'สัมมนา'],
    ['Company Catalog', '企業カタログ', 'แคตตาล็อกองค์กร'],
    ['Column', 'コラム', 'คอลัมน์'],
    ['Conference Presentations', '学会発表', 'นำเสนอทางวิชาการ', 'Conference'],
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

  const SELECTOR = '.hv2-wa-pill, .hv2-news-cat, .hv2-blog-cat, .wk-tag, .wk-pill, .nc-news-cat, ' +
    '.nc-wk-tag, .nc-blog-tag, .sd-work-cat, .art-cat-pill, .wd-cat-badge, .wd-rel-tag, .vd-yellow-pill';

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
    ['実績一覧へ', 'All works', 'ดูผลงานทั้งหมด'],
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
  new MutationObserver(() => { translate(); translateUi(); translatePrivacy(); }).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['lang']
  });
  translate();
  translateUi();
  translatePrivacy();
})();
