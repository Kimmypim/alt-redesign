(() => {
  'use strict';

  const UI = {
    ja: {
      tyo_addr: '〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階',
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
      opt_o1: '01 ビジネスコンサルティング',
      opt_o2: '02 事業開発・販路開拓',
      opt_o3: '03 デザイン・マーケティング',
      opt_o4: '04 テクノロジー・AI活用',
      opt_o5: '05 展示会・イベント企画運営',
      opt_o6: '06 リサーチ・産官学連携',
      opt_o7: '資料ダウンロード（サービス概要・支援事例）',
      opt_o8: 'その他のお問い合わせ',
      ph_name: '例）山田 太郎',
      ph_company: '例）株式会社○○',
      ph_email: 'name@example.com',
      ph_phone: '例）+66 2 000 0000',
      ph_msg: 'ご相談内容をご記入ください',
      hero_sub: 'お問い合わせ・ご相談',
      hero_lead: 'タイ進出・事業開発・展示会・Web/AI制作など、初回のご相談は無料です。通常1営業日以内に東京またはバンコク拠点の担当者よりご返信いたします。',
      lbl_name: 'お名前',
      lbl_company: '会社名',
      lbl_role: '部署 / 役職名',
      lbl_email: 'メールアドレス',
      lbl_phone: '電話番号',
      lbl_phone_no_hyphen: '電話番号（ハイフンなし）',
      lbl_type: 'お問い合わせ種別',
      opt_default: '選択してください',
      lbl_message: 'ご相談内容',
      lbl_privacy: 'プライバシーポリシーに同意する',
      v2_headline: 'お気軽に<br />ご相談を',
      v2_p1: 'タイ進出支援・事業開発・展示会・Web/AI制作に関する資料ダウンロード、および初回無料相談はこちらで承ります。',
      v2_p2: '右記のフォームに必要事項をご記入の上、お問い合わせください。（約2分）',
      v2_p3: '通常1営業日以内に、バンコクまたは東京拠点の担当者より可能な限り速やかにご返信いたします。',
      v2_p4_pre: 'サービス内容や進め方については',
      v2_link_service: '「サービス詳細」',
      v2_p4_mid: '・',
      v2_link_process: '「作業の流れ」',
      v2_p4_post: 'でもご覧いただけます。',
      v2_privacy: 'ALT Design Officeのプライバシーポリシーに同意します。',
      v2_newsletter: 'ALT Design Officeからのニュースレターや最新レポートを受け取ります。',
      btn_submit: '送信する',
      succ_title: 'お問い合わせを受け付けました',
      succ_desc: 'ご連絡ありがとうございます。内容を確認のうえ、1営業日以内に東京またはバンコク拠点の担当者より折り返しご連絡いたします。',
      succ_btn: '別の内容を送信する',
      office_hours: '受付時間：平日 09:00–18:00（タイ時間）',
      doc_title: 'サービス概要・支援事例資料ダウンロード',
      doc_link: '→ 資料をダウンロード',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
    },
    en: {
      tyo_addr: 'Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo 150-0044, Japan',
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
      opt_o1: '01 Business Consulting',
      opt_o2: '02 Business Development',
      opt_o3: '03 Design & Marketing',
      opt_o4: '04 Technology & AI',
      opt_o5: '05 Events & Exhibitions',
      opt_o6: '06 Research & Partnerships',
      opt_o7: 'Document Download (services & case studies)',
      opt_o8: 'Other inquiries',
      ph_name: 'e.g. Taro Yamada',
      ph_company: 'Company or organization',
      ph_email: 'name@example.com',
      ph_phone: 'e.g. +66 2 000 0000',
      ph_msg: 'Tell us what you would like to discuss',
      hero_sub: 'Inquiries & Free Consultation',
      hero_lead: 'Initial consultations for Thailand market entry, exhibitions, UX design, or AI development are free. Our Bangkok or Tokyo team replies within 1\u00a0business\u00a0day.',
      lbl_name: 'Your Name',
      lbl_company: 'Company Name',
      lbl_role: 'Department / Title',
      lbl_email: 'Email Address',
      lbl_phone: 'Phone Number',
      lbl_phone_no_hyphen: 'Phone Number (no hyphens)',
      lbl_type: 'Inquiry Type',
      opt_default: 'Please select',
      lbl_message: 'Message',
      lbl_privacy: 'I agree to the Privacy Policy',
      v2_headline: "Let's Start<br />a Conversation",
      v2_p1: 'Request our Corporate Profile PDF or book a free initial consultation for Thailand market entry, exhibitions, UX design, or AI systems.',
      v2_p2: 'Fill in the form on the right and send us a note (takes about 2 minutes).',
      v2_p3: 'Our Bangkok or Tokyo team responds as quickly as possible—typically within 1 business day.',
      v2_p4_pre: 'You can also explore our',
      v2_link_service: 'Service Details',
      v2_p4_mid: 'and',
      v2_link_process: '9-Step Process',
      v2_p4_post: 'at any time.',
      v2_privacy: 'I agree to the ALT Design Office Privacy Policy.',
      v2_newsletter: 'I would like to receive newsletters and Thailand business insights from ALT.',
      btn_submit: 'Send Message',
      succ_title: 'Your inquiry has been received',
      succ_desc: 'Thank you for reaching out. Our Bangkok or Tokyo team will reply within 1 business day.',
      succ_btn: 'Send another inquiry',
      office_hours: 'Office hours: 09:00–18:00 (Thailand, weekdays)',
      doc_title: 'Download Corporate Profile & Case Studies',
      doc_link: '→ Request Document PDF',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
    },
    th: {
      tyo_addr: 'Navi Shibuya V ชั้น 3 เลขที่ 5-5 มารุยามะโจ เขตชิบุยะ โตเกียว 150-0044 ประเทศญี่ปุ่น',
      nav_tagline: 'โตเกียว × กรุงเทพฯ พาร์ทเนอร์ออกแบบธุรกิจไทย–ญี่ปุ่น',
      nav_about: 'เกี่ยวกับเรา',
      nav_company: 'ข้อมูลบริษัท',
      nav_message: 'สารจากผู้บริหาร',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'ความคิดเห็นจากลูกค้า',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      opt_o1: '01 ที่ปรึกษาธุรกิจ',
      opt_o2: '02 พัฒนาธุรกิจและขยายช่องทางขาย',
      opt_o3: '03 ดีไซน์และการตลาด',
      opt_o4: '04 เทคโนโลยีและ AI',
      opt_o5: '05 นิทรรศการและอีเวนต์',
      opt_o6: '06 งานวิจัยและความร่วมมือพันธมิตร',
      opt_o7: 'ดาวน์โหลดเอกสาร (บริการและกรณีศึกษา)',
      opt_o8: 'สอบถามเรื่องอื่น ๆ',
      ph_name: 'เช่น สมชาย ใจดี',
      ph_company: 'ชื่อบริษัทหรือองค์กร',
      ph_email: 'name@example.com',
      ph_phone: 'เช่น +66 2 000 0000',
      ph_msg: 'โปรดระบุรายละเอียดที่ต้องการปรึกษา',
      hero_sub: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      hero_lead: 'ปรึกษาเบื้องต้นฟรีสำหรับงานขยายตลาดไทย จัดงานแสดงสินค้า พัฒนาเว็บไซต์ หรือระบบ AI ทีมงานกรุงเทพฯ และโตเกียวติดต่อกลับภายใน 1 วันทำการ',
      lbl_name: 'ชื่อ–นามสกุล',
      lbl_company: 'ชื่อบริษัท / องค์กร',
      lbl_role: 'แผนก / ตำแหน่ง',
      lbl_email: 'อีเมล',
      lbl_phone: 'เบอร์โทรศัพท์',
      lbl_phone_no_hyphen: 'เบอร์โทรศัพท์ (ไม่ต้องใส่ขีด)',
      lbl_type: 'หัวข้อที่ต้องการติดต่อ',
      opt_default: 'กรุณาเลือกหัวข้อ',
      lbl_message: 'รายละเอียดที่ต้องการปรึกษา',
      lbl_privacy: 'ยินยอมตามนโยบายความเป็นส่วนตัว (Privacy Policy)',
      v2_headline: 'ปรึกษาทีมงาน<br />ได้ทุกเรื่อง',
      v2_p1: 'ขอรับเอกสารแนะนำบริษัท หรือขอรับคำปรึกษาเบื้องต้นฟรีสำหรับงานขยายตลาดไทย จัดงานแสดงสินค้า ออกแบบเว็บไซต์ และระบบ AI ได้ที่นี่',
      v2_p2: 'กรอกรายละเอียดในแบบฟอร์มด้านขวาเพื่อส่งข้อความถึงทีมงาน (ใช้เวลาประมาณ 2 นาที)',
      v2_p3: 'ทีมงานสำนักงานกรุงเทพฯ หรือโตเกียวจะติดต่อกลับอย่างรวดเร็วที่สุดภายใน 1 วันทำการ',
      v2_p4_pre: 'สามารถดูข้อมูลเพิ่มเติมได้ที่หน้า',
      v2_link_service: 'รายละเอียดบริการ',
      v2_p4_mid: 'และ',
      v2_link_process: 'ขั้นตอนการทำงาน',
      v2_p4_post: 'ได้เช่นกัน',
      v2_privacy: 'ยินยอมตามนโยบายความเป็นส่วนตัวของ ALT Design Office',
      v2_newsletter: 'ต้องการรับข่าวสารและรายงานอินไซต์ธุรกิจไทย–ญี่ปุ่นจาก ALT Design Office',
      btn_submit: 'ส่งข้อความ',
      succ_title: 'ได้รับข้อความของคุณเรียบร้อยแล้ว',
      succ_desc: 'ขอบคุณที่ติดต่อเรา ทีมงานสำนักงานกรุงเทพฯ หรือโตเกียวจะติดต่อกลับภายใน 1 วันทำการ',
      succ_btn: 'ส่งข้อความอื่นเพิ่มเติม',
      office_hours: 'เวลาทำการ: จันทร์–ศุกร์ 09:00–18:00 น. (เวลาไทย)',
      doc_title: 'ดาวน์โหลดเอกสารแนะนำบริษัทและกรณีศึกษา',
      doc_link: '→ ขอรับเอกสาร PDF',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  const applyLang = () => {
    const t = UI[currentLang] || UI.ja;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const v = t[el.getAttribute('data-i18n-ph')];
      if (v) el.setAttribute('placeholder', v);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!t[key]) return;
      if (el.classList.contains('btn-yellow') && el.querySelector('span')) {
        el.querySelector('span').textContent = t[key];
      } else {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key]) el.innerHTML = t[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      applyLang();
    });
  });

  // Dark photographic hero: ensure top header uses light-on-dark style
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    siteHeader.classList.remove('is-light-top');
  }

  const params = new URLSearchParams(window.location.search);

  // Form handling
  const newForm = document.getElementById('ctNewForm');
  const newSuccess = document.getElementById('ctNewSuccess');
  const newResetBtn = document.getElementById('ctNewResetBtn');
  const newTypeSelect = document.getElementById('newType');

  const preTopic = params.get('topic');
  if (preTopic && newTypeSelect) {
    const opt = newTypeSelect.querySelector(`option[value="${preTopic}"]`);
    if (opt) newTypeSelect.value = preTopic;
  }

  const selectDocAndScroll = () => {
    if (newTypeSelect) newTypeSelect.value = 'document';
    const target = document.getElementById('contactNewCard');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('newName')?.focus();
  };

  document.getElementById('pfDocBtn')?.addEventListener('click', selectDocAndScroll);
  document.getElementById('ctNewDocShortcut')?.addEventListener('click', selectDocAndScroll);

  if (newForm && newSuccess) {
    newForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newForm.hidden = true;
      newSuccess.hidden = false;
      newSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (newResetBtn && newForm && newSuccess) {
    newResetBtn.addEventListener('click', () => {
      newForm.reset();
      newForm.hidden = false;
      newSuccess.hidden = true;
    });
  }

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

  applyLang();
})();
