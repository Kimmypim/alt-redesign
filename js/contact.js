(() => {
  'use strict';

  const UI = {
    ja: {
      tyo_addr: '〒150-0044 東京都渋谷区円山町5-5 Navi渋谷V 3階',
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
      opt_o2: '01 日タイ事業開発',
      opt_o3: '02 デザイン・マーケティング',
      opt_o4: '03 テクノロジー・AI活用',
      opt_o5: '04 展示会・イベント企画運営',
      opt_o6: '05 リサーチ・産官学連携',
      opt_wellness: '06 ヘルスケア・ウェルネス',
      opt_o7: '資料ダウンロード（サービス概要・支援事例）',
      opt_o8: "その他・まだ決まっていない",
      ph_name: "お名前をご記入ください",
      ph_company: "会社名または団体名",
      ph_email: "name@example.com",
      ph_phone: "国番号からご入力ください",
      ph_msg: "例　タイの展示会に初めて出展します。ブースのデザインと、現地企業との商談の手配をお願いできますか。",
      hero_sub: "ご相談・お問い合わせ",
      hero_lead: "ご相談やお見積もりのご依頼は、日本語、タイ語、英語でお受けしています。初回のご相談は無料です。",
      lbl_name: "お名前",
      lbl_company: "会社・団体名",
      lbl_role: '部署 / 役職名',
      lbl_email: "メールアドレス",
      lbl_phone: "電話番号",
      lbl_phone_no_hyphen: '電話番号（ハイフンなし）',
      lbl_type: "ご相談の分野",
      opt_default: "近いものをお選びください",
      lbl_message: "ご相談内容",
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
      btn_submit: "この内容で送信する",
      succ_title: 'お問い合わせを受け付けました',
      succ_desc: 'ご連絡ありがとうございます。内容を確認のうえ、1営業日以内に東京またはバンコク拠点の担当者より折り返しご連絡いたします。',
      succ_btn: '別の内容を送信する',
      office_hours: '受付時間：平日 09:00–18:00（タイ時間）',
      doc_title: "会社案内",
      doc_link: "会社案内をダウンロード（PDF）",
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
      req_note: "＊は必須項目です。",
      type_note: "複数の分野にまたがる場合は、いちばん近いものを一つお選びください。",
      opt_recruit: "採用・インターン",
      ph_recruit: "希望する仕事と時期、これまでの経験をお書きください。作品を紹介するURLも添えていただけます。",
      office_title: "各拠点へのお問い合わせ",
      doc_desc: "オルトのサービスと、日本やタイで手がけたプロジェクトをまとめた会社案内です。",
      page_title: "ご相談・お問い合わせ｜オルトデザインオフィス",
      page_desc: "日タイの販路開拓やデザイン、システム開発、展示会、調査、タイFDAへの申請支援などのご相談・お見積もりを日本語、タイ語、英語で受け付けています。初回相談は無料です。",
    },
    en: {
      tyo_addr: 'Navi Shibuya V 3F, 5-5 Maruyamacho, Shibuya-ku, Tokyo 150-0044, Japan',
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
      opt_o2: '01 Japan–Thailand Business Development',
      opt_o3: '02 Design & Marketing',
      opt_o4: '03 Technology & AI',
      opt_o5: '04 Events & Exhibitions',
      opt_o6: '05 Research & Innovation',
      opt_wellness: '06 Healthcare & Wellness',
      opt_o7: 'Document Download (services & case studies)',
      opt_o8: "Other or not sure yet",
      ph_name: "Your full name",
      ph_company: "Name of your organisation",
      ph_email: "name@example.com",
      ph_phone: "Include your country code",
      ph_msg: "We’re exhibiting in Thailand for the first time. Can you design our stand and arrange meetings with local companies?",
      hero_sub: "Contact us",
      hero_lead: "Contact us in Japanese, Thai or English to discuss a project or request a quote. Your first consultation is free.",
      lbl_name: "Name",
      lbl_company: "Company or organisation",
      lbl_role: 'Department / Title',
      lbl_email: "Email address",
      lbl_phone: "Phone number",
      lbl_phone_no_hyphen: 'Phone Number (no hyphens)',
      lbl_type: "What can we help with?",
      opt_default: "Choose the closest topic",
      lbl_message: "Tell us about your project",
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
      btn_submit: "Send enquiry",
      succ_title: 'Your inquiry has been received',
      succ_desc: 'Thank you for reaching out. Our Bangkok or Tokyo team will reply within 1 business day.',
      succ_btn: 'Send another inquiry',
      office_hours: 'Office hours: 09:00–18:00 (Thailand, weekdays)',
      doc_title: "Company profile",
      doc_link: "Download our profile (PDF)",
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
      req_note: "Fields marked * are required.",
      type_note: "If several topics apply, choose the closest match.",
      opt_recruit: "Jobs and internships",
      ph_recruit: "Tell us about your interests, availability and experience. You can also include a link to your portfolio.",
      office_title: "Contact our offices",
      doc_desc: "Our company profile introduces our services and selected projects in Japan and Thailand.",
      page_title: "Contact Us | ALT Design Office",
      page_desc: "Contact ALT in Japanese, Thai or English for a quote or a free first consultation on business development, design, technology, events, research or healthcare.",
    },
    th: {
      tyo_addr: 'Navi Shibuya V ชั้น 3 เลขที่ 5-5 มารุยามะโจ เขตชิบุยะ โตเกียว 150-0044 ประเทศญี่ปุ่น',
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
      opt_o2: '01 พัฒนาธุรกิจไทย–ญี่ปุ่น',
      opt_o3: '02 การออกแบบและการตลาด',
      opt_o4: '03 เทคโนโลยีและ AI',
      opt_o5: '04 การจัดอีเวนต์และนิทรรศการ',
      opt_o6: '05 การวิจัยและนวัตกรรม',
      opt_wellness: '06 สุขภาพและเวลเนส',
      opt_o7: 'ดาวน์โหลดเอกสาร (บริการและกรณีศึกษา)',
      opt_o8: "อื่น ๆ หรือยังไม่แน่ใจ",
      ph_name: "กรอกชื่อและนามสกุล",
      ph_company: "ชื่อบริษัทหรือหน่วยงาน",
      ph_email: "name@example.com",
      ph_phone: "ระบุรหัสประเทศด้วย",
      ph_msg: "ตัวอย่าง บริษัทจะออกงานแสดงสินค้าในไทยเป็นครั้งแรก ช่วยออกแบบบูทและนัดเจรจากับบริษัทในไทยได้ไหม",
      hero_sub: "ติดต่อเรา",
      hero_lead: "ปรึกษาโครงการหรือขอใบเสนอราคาได้ทั้งภาษาไทย ญี่ปุ่น และอังกฤษ โดยไม่มีค่าใช้จ่ายในการปรึกษาครั้งแรก",
      lbl_name: "ชื่อและนามสกุล",
      lbl_company: "บริษัทหรือหน่วยงาน",
      lbl_role: 'แผนก / ตำแหน่ง',
      lbl_email: "อีเมล",
      lbl_phone: "หมายเลขโทรศัพท์",
      lbl_phone_no_hyphen: 'เบอร์โทรศัพท์ (ไม่ต้องใส่ขีด)',
      lbl_type: "เรื่องที่ต้องการปรึกษา",
      opt_default: "เลือกหัวข้อที่ใกล้เคียงที่สุด",
      lbl_message: "รายละเอียดที่อยากปรึกษา",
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
      btn_submit: "ส่งข้อความ",
      succ_title: 'ได้รับข้อความของคุณเรียบร้อยแล้ว',
      succ_desc: 'ขอบคุณที่ติดต่อเรา ทีมงานสำนักงานกรุงเทพฯ หรือโตเกียวจะติดต่อกลับภายใน 1 วันทำการ',
      succ_btn: 'ส่งข้อความอื่นเพิ่มเติม',
      office_hours: 'เวลาทำการ: จันทร์–ศุกร์ 09:00–18:00 น. (เวลาไทย)',
      doc_title: "เอกสารแนะนำบริษัท",
      doc_link: "ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)",
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
      req_note: "กรุณากรอกช่องที่มีเครื่องหมาย *",
      type_note: "หากเกี่ยวข้องกับหลายหัวข้อ ให้เลือกข้อที่ตรงที่สุดเพียงข้อเดียว",
      opt_recruit: "สมัครงานและฝึกงาน",
      ph_recruit: "บอกงานที่สนใจ ช่วงเวลาที่สะดวก และประสบการณ์ที่ผ่านมา หากมีพอร์ตผลงาน ใส่ลิงก์ได้เลย",
      office_title: "ติดต่อแต่ละสำนักงาน",
      doc_desc: "ดูบริการของ ALT และตัวอย่างโครงการที่เราทำในไทยและญี่ปุ่นได้ในเอกสารแนะนำบริษัท",
      page_title: "ติดต่อ ALT Design Office",
      page_desc: "ปรึกษาหรือขอใบเสนอราคาเรื่องหาคู่ค้า ออกแบบ พัฒนาระบบ จัดงาน วิจัย หรือยื่นคำขอต่อ อย. ไทยได้ทั้งภาษาไทย ญี่ปุ่น และอังกฤษ ปรึกษาครั้งแรกฟรี",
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
    document.title = t.page_title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.page_desc);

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

  const preTopic = params.get('topic') === 'consulting' ? 'bd' : params.get('topic');
  if (preTopic && newTypeSelect) {
    const opt = newTypeSelect.querySelector(`option[value="${preTopic}"]`);
    if (opt) newTypeSelect.value = preTopic;
  }

  // Jobs and internships ask for other details than a project does
  const newMessage = document.getElementById('newMessage');
  const setMessageHint = () => {
    if (!newTypeSelect || !newMessage) return;
    const recruit = newTypeSelect.value === 'recruit';
    newMessage.dataset.i18nPh = recruit ? 'ph_recruit' : 'ph_msg';
    newMessage.placeholder = (UI[currentLang] || UI.ja)[newMessage.dataset.i18nPh];
    newMessage.rows = recruit ? 9 : 6;
  };
  newTypeSelect?.addEventListener('change', setMessageHint);
  setMessageHint();

  // Messages under the fields, in the language of the page
  const ERR = {
    ja: { empty: 'この項目を入力してください。', email: 'メールアドレスの形式をご確認ください。', type: 'ご相談の分野をお選びください。', agree: 'プライバシーポリシーをご確認のうえ、同意にチェックを入れてください。' },
    en: { empty: 'Please fill in this field.', email: 'Check your email address.', type: 'Please choose a topic.', agree: 'Read the privacy policy and tick the box to agree.' },
    th: { empty: 'กรุณากรอกข้อมูลช่องนี้', email: 'กรุณาตรวจสอบรูปแบบอีเมล', type: 'กรุณาเลือกหัวข้อ', agree: 'กรุณาอ่านนโยบายความเป็นส่วนตัวและทำเครื่องหมายยอมรับ' },
  };
  const fields = newForm ? Array.from(newForm.querySelectorAll('[required]')) : [];
  const errorOf = (el) => {
    if (el.type === 'checkbox') return el.checked ? '' : 'agree';
    if (!el.value.trim()) return el.tagName === 'SELECT' ? 'type' : 'empty';
    return el.type === 'email' && !el.validity.valid ? 'email' : '';
  };
  const showError = (el, key) => {
    let p = document.getElementById(`${el.id}Err`);
    if (!key) {
      p?.remove();
      el.removeAttribute('aria-invalid');
      if (el === newTypeSelect) el.setAttribute('aria-describedby', 'newTypeNote');
      else el.removeAttribute('aria-describedby');
      return;
    }
    if (!p) {
      p = document.createElement('p');
      p.className = 'ct-err';
      p.id = `${el.id}Err`;
      (el.type === 'checkbox' ? el.closest('label') : el).after(p);
    }
    p.dataset.err = key;
    p.textContent = (ERR[currentLang] || ERR.ja)[key];
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', el === newTypeSelect ? `newTypeNote ${p.id}` : p.id);
  };
  if (newForm) newForm.noValidate = true;
  fields.forEach((el) => {
    const recheck = () => { if (el.getAttribute('aria-invalid')) showError(el, errorOf(el)); };
    el.addEventListener('input', recheck);
    el.addEventListener('change', recheck);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => btn.addEventListener('click', () => {
    fields.forEach((el) => { if (el.getAttribute('aria-invalid')) showError(el, errorOf(el)); });
  }));

  if (newForm && newSuccess) {
    newForm.addEventListener('submit', (e) => {
      e.preventDefault();
      fields.forEach((el) => showError(el, errorOf(el)));
      const first = fields.find((el) => el.getAttribute('aria-invalid'));
      if (first) {
        // label, field and message together, clear of the menu bar and the phone keyboard
        first.focus({ preventScroll: true });
        const box = first.closest('.ct-new-field') || first.closest('label');
        const toField = () => window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
        toField();
        window.visualViewport?.addEventListener('resize', toField, { once: true });
        return;
      }
      newForm.hidden = true;
      newSuccess.hidden = false;
      newSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (newResetBtn && newForm && newSuccess) {
    newResetBtn.addEventListener('click', () => {
      newForm.reset();
      setMessageHint();
      fields.forEach((el) => showError(el, ''));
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
