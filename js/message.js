(() => {
  'use strict';

  const CONTENT = {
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
      hero_sub: "代表メッセージ",
      sub_company: '会社概要 Company',
      sub_message: '代表ご挨拶 Message',
      sub_members: '主要メンバー Members',
      statementHtml: "日本とタイで<br />仕事をするなかで",
      paragraphs: [
        "私が初めてタイに来たのは2004年。プーケットへの留学がきっかけでした。その後、バンコクの旧市街で、住民の方々とアートを通じた地域づくりを研究してきました。",
        "今も関心があるのは、どんなきっかけがあれば、人はその場に参加したくなるのかということです。日タイの企業が集まる商談会を企画するときにも、同じことを考えます。",
        "たとえば、ジェトロの製造業向け商談会では、出展企業が自社の技術を1分で紹介する時間を設けました。参加者が自分の仕事に使えそうな技術を見つけ、その場で相手と話せるようにするためです。",
        "日本とタイの企業が一緒に仕事を始めるまでには、話し合うことがいくつもあります。相手を探すところから、商談で出た質問に答える資料づくりや、取引条件の調整まで、私たちがお手伝いします。",
      ],
      values: [
        { title: "話を聞く相手を広げる", text: "催しを企画する人と、参加する人。同じ場にいた人たちに、それぞれの立場から話を聞きます。" },
        { title: "会った後も連絡を取り合う", text: "商談で何に関心を持ってもらえたか。次にどんな資料が必要かを双方に確かめます。" },
        { title: "調査の結果を伝える", text: "調査に協力してくださった方にも、わかったことをお伝えしたいと思っています。" },
      ],
      sigRole: "オルトデザインオフィス 代表",
      sigJp: '信藤 博之, Ph.D.',
      sigEn: '',
      affil_sub: "— 所属・社会活動",
      affiliations: [
        { role: '会員', text: '泰日協会（TJA）' },
        { role: '広報委員', text: '日タイ・ビジネスフォーラム（JTBF）' },
        { role: '客員研究員', text: '大阪公立大学 都市科学・防災研究センター（タイ支部：チュラロンコン大学内）' },
        { role: '研究員', text: 'タイビジネス経済研究開発研究所 (IBERD)' },
        { role: '<span>研究会<wbr><span style="white-space:nowrap">メンバー</span></span>', text: '情報処理学会 メディア知能情報領域 アクセシビリティ研究会' },
        { role: '協会委員', text: '公益社団法人 画像情報教育振興協会（CG-ARTS）' },
        { role: 'エコシステムパートナー', text: 'JSIP (Singapore)' },
      ],
      research_sub: "— 研究・教育活動",
      researchLabel: "アートやデザインを通じた地域づくりを研究。AIを使った数学学習支援の国際共同研究も率いる。",
      researchUrl: 'https://researchmap.jp/46964073',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
      modal_title: 'お問い合わせ・無料相談',
      modal_desc: 'タイ進出・展示会・Web制作など、お気軽にご相談ください。1営業日以内に担当者よりご連絡いたします。',
      modal_submit: '送信する →',
      researchLink: "研究業績をresearchmapで見る",
      val_label: "大切にしていること",
      bio_sub: "— これまでの歩み",
      bio_1: "2004年、タイ南部のプーケットへ留学。その後、バンコク旧市街で住民とアートを通じた地域づくりの研究を続ける。",
      bio_2: "国際交流基金バンコク日本文化センター、慶應義塾大学での勤務を経て、バンコクでオルトデザインオフィスを設立。",
      page_title: "代表メッセージ・信藤博之｜オルトデザインオフィス",
      page_desc: "2004年のタイ留学、バンコク旧市街での研究、日タイ企業の商談会。代表の信藤博之が、これまでの経験とオルトの仕事についてお話しします。",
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
      hero_sub: "From our founder",
      sub_company: 'Company Profile',
      sub_message: 'CEO Message',
      sub_members: 'Members',
      statementHtml: "Working in Japan<br />and Thailand",
      paragraphs: [
        "I first came to Thailand in 2004 to study in Phuket. Later, in Bangkok’s old town, I studied how residents use art to shape their neighbourhood.",
        "I’m still interested in what makes someone want to take part. I think about that question when we plan meetings between companies from Japan and Thailand.",
        "At a JETRO event for manufacturers, we gave each exhibitor a minute to introduce its technology. People could pick out an idea they might use in their own work and speak to the company behind it there and then.",
        "Companies in Japan and Thailand have plenty to work out before they can do business together. We help them find each other, prepare material that answers questions raised in meetings and negotiate terms.",
      ],
      values: [
        { title: "Hear both sides", text: "I ask event organisers and participants how they experienced the same occasion." },
        { title: "Follow up after a meeting", text: "I check what caught each side’s interest and what information they need next." },
        { title: "Share the findings", text: "I want the people who helped with the research to hear what we learned." },
      ],
      sigRole: "Founder of ALT Design Office",
      sigJp: 'Hiroyuki Nobuto, Ph.D.',
      sigEn: '',
      affil_sub: "— Affiliations and community work",
      affiliations: [
        { role: 'Member', text: 'Thai Japanese Association (TJA)' },
        { role: 'PR Committee Member', text: 'Japan–Thailand Business Forum (JTBF)' },
        { role: 'Research Fellow', text: 'Urban Resilience Research Center, Osaka Metropolitan University – Bangkok base at Chulalongkorn University (UReC)' },
        { role: 'Research Fellow', text: 'Institute of Business and Economic Research and Development (IBERD)' },
        { role: 'Research Member', text: 'Information Processing Society of Japan (IPSJ)' },
        { role: 'Committee Member', text: 'The Visual Information Society of Japan (CG-ARTS)' },
        { role: 'Ecosystem Partner', text: 'JSIP (Singapore)' },
      ],
      research_sub: "— Research and teaching",
      researchLabel: "He studies how art and design shape communities and leads international research on AI in maths education.",
      researchUrl: 'https://researchmap.jp/46964073?lang=en',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
      modal_title: 'Contact & Free Consultation',
      modal_desc: 'Reach out for Thailand market entry, exhibitions, UX design, or AI development. We reply within 1 business day.',
      modal_submit: 'Send Message →',
      researchLink: "Research profile on researchmap",
      val_label: "How I work",
      bio_sub: "",
      bio_1: "Hiroyuki first came to Phuket as a student in 2004. His subsequent fieldwork in Bangkok’s old town explores how residents shape their neighbourhood through art.",
      bio_2: "After working at the Japan Foundation in Bangkok and Keio University, he founded ALT Design Office in Bangkok.",
      page_title: "A Message from Hiroyuki Nobuto | ALT Design Office",
      page_desc: "Hiroyuki Nobuto reflects on studying in Thailand, researching Bangkok’s old town and bringing companies from Japan and Thailand together at business events.",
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
      hero_sub: "สารจากผู้ก่อตั้ง",
      sub_company: 'ข้อมูลบริษัท Company',
      sub_message: 'สารจากผู้บริหาร Message',
      sub_members: 'ทีมงาน Members',
      statementHtml: "การทำงานในไทย<br />และญี่ปุ่น",
      paragraphs: [
        "ผมมาไทยครั้งแรกในปี 2004 เพื่อเรียนที่ภูเก็ต ต่อมาผมทำวิจัยว่าคนในย่านเก่าของกรุงเทพฯ ใช้ศิลปะพัฒนาชุมชนอย่างไร",
        "ทุกวันนี้ผมยังสนใจว่า อะไรทำให้คนอยากเข้ามามีส่วนร่วม เวลาวางแผนงานจับคู่ธุรกิจให้บริษัทไทยกับญี่ปุ่น ผมก็นึกถึงคำถามนี้",
        "ในงานจับคู่ธุรกิจสำหรับภาคการผลิตของเจโทร เราให้ผู้แสดงสินค้าแต่ละรายแนะนำเทคโนโลยีในหนึ่งนาที ผู้ร่วมงานจะได้เลือกเรื่องที่น่าจะใช้กับงานของตัวเอง แล้วเดินไปคุยกับเจ้าของเทคโนโลยีได้ทันที",
        "กว่าบริษัทไทยกับญี่ปุ่นจะเริ่มทำงานร่วมกันได้ มีหลายเรื่องที่ต้องตกลงกัน เราช่วยตั้งแต่หาคู่ค้า ทำเอกสารตอบคำถามที่ได้รับระหว่างเจรจา จนถึงประสานเงื่อนไขทางธุรกิจ",
      ],
      values: [
        { title: "ฟังจากหลายฝ่าย", text: "ผมฟังทั้งผู้จัดงานและผู้เข้าร่วมว่าแต่ละฝ่ายมองงานเดียวกันอย่างไร" },
        { title: "ติดตามผลหลังการเจรจา", text: "ผมถามทั้งสองฝ่ายว่าสนใจเรื่องใดจากการเจรจาและยังต้องการข้อมูลอะไรอีก" },
        { title: "นำผลวิจัยกลับไปบอกชุมชน", text: "ผมอยากให้คนที่ช่วยให้ข้อมูลงานวิจัยได้รับรู้ด้วยว่าเราค้นพบอะไรบ้าง" },
      ],
      sigRole: "ผู้ก่อตั้ง ALT Design Office",
      sigJp: "Hiroyuki Nobuto, Ph.D.",
      sigEn: '',
      affil_sub: "— สังกัดและงานเพื่อสังคม",
      affiliations: [
        { role: 'สมาชิก', text: 'สมาคมไทย-ญี่ปุ่น (TJA)' },
        { role: 'กรรมการประชาสัมพันธ์', text: 'Japan–Thailand Business Forum (JTBF)' },
        { role: 'นักวิจัยรับเชิญ', text: 'ศูนย์วิจัยความยืดหยุ่นเมือง (UReC) Osaka Metropolitan University – ฐานกรุงเทพฯ ที่จุฬาลงกรณ์มหาวิทยาลัย' },
        { role: 'นักวิจัย', text: 'สถาบันวิจัยและพัฒนาเศรษฐกิจธุรกิจไทย (IBERD)' },
        { role: 'สมาชิกวิจัย', text: 'สมาคมการประมวลผลข้อมูลแห่งประเทศญี่ปุ่น (IPSJ)' },
        { role: 'กรรมการ', text: 'สมาคม CG-ARTS' },
        { role: 'พันธมิตรระบบนิเวศ', text: 'JSIP (Singapore)' },
      ],
      research_sub: "— งานวิจัยและการสอน",
      researchLabel: "เขาศึกษาการพัฒนาชุมชนผ่านศิลปะและการออกแบบ และนำทีมวิจัยนานาชาติเรื่องการใช้ AI ช่วยเรียนคณิตศาสตร์",
      researchUrl: 'https://researchmap.jp/46964073',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
      researchLink: "ดูผลงานวิจัยใน researchmap",
      val_label: "สิ่งที่ผมให้ความสำคัญ",
      bio_sub: "— ประวัติการทำงาน",
      bio_1: "ปี 2004 ฮิโรยูกิมาศึกษาที่ภูเก็ต ต่อมาได้ทำวิจัยในย่านเก่าของกรุงเทพฯ ว่าคนในชุมชนร่วมกันพัฒนาย่านผ่านศิลปะอย่างไร",
      bio_2: "หลังทำงานที่เจแปนฟาวน์เดชั่น กรุงเทพฯ และมหาวิทยาลัยเคโอ เขาได้ก่อตั้ง ALT Design Office ที่กรุงเทพฯ",
      page_title: "สารจากฮิโรยูกิ โนบุโตะ | ALT Design Office",
      page_desc: "ฮิโรยูกิ โนบุโตะ เล่าถึงการมาเรียนที่ไทยในปี 2004 งานวิจัยในย่านเก่ากรุงเทพฯ และการจัดงานจับคู่ธุรกิจให้บริษัทไทยและญี่ปุ่น",
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && CONTENT[saved]) currentLang = saved;
  } catch (_) {}

  const render = () => {
    const t = CONTENT[currentLang] || CONTENT.ja;
    document.documentElement.lang = currentLang;
    document.title = t.page_title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.page_desc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!t[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = t[key];
      } else {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    document.getElementById('msgStatement').innerHTML = t.statementHtml;

    const pWrap = document.getElementById('msgParagraphs');
    pWrap.innerHTML = '';
    t.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      pWrap.appendChild(p);
    });

    document.getElementById('msgValues').innerHTML = t.values
      .map((v) => `<li><strong>${v.title}</strong><p>${v.text}</p></li>`)
      .join('');
    document.getElementById('msgBioSub').textContent = t.bio_sub;

    document.getElementById('msgSigRole').textContent = t.sigRole;
    document.getElementById('msgSigJp').textContent = t.sigJp;
    const sigEn = document.getElementById('msgSigEn');
    const sigEnText = t.sigEn === undefined ? 'NOBUTO Hiroyuki, Ph.D.' : t.sigEn;
    sigEn.textContent = sigEnText;
    sigEn.hidden = !sigEnText;

    const affilList = document.getElementById('msgAffilList');
    affilList.innerHTML = '';
    t.affiliations.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'msg-affil-row';
      li.innerHTML = `<span class="msg-affil-role">${item.role}</span><span class="msg-affil-text">${item.text}</span>`;
      affilList.appendChild(li);
    });

    const researchBody = document.getElementById('msgResearchBody');
    researchBody.innerHTML = `
      <p class="msg-research-label">${t.researchLabel}</p>
      <a class="msg-research-link" href="${t.researchUrl}" target="_blank" rel="noopener noreferrer">${t.researchLink}</a>
    `;

    initMessageReveal();
  };

  const initMessageReveal = () => {
    const groups = [
      { sel: '#msgParagraphs p', step: 0.07 },
      { sel: '.msg-bio p', step: 0.07 },
      { sel: '.msg-values-aside .msg-aside-block', step: 0.09 },
      { sel: '#msgAffilList .msg-affil-row', step: 0.05 },
      { sel: '#msgResearchBody', step: 0.08 },
    ];

    const targets = [];
    groups.forEach(({ sel, step }) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('msg-reveal');
        el.style.setProperty('--msg-delay', `${(idx * step).toFixed(2)}s`);
        targets.push(el);
      });
    });

    targets.forEach((el) => el.classList.add('is-visible'));
  };

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!CONTENT[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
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
    if (e.key === 'Escape') closeModal();
  });

  render();
})();
