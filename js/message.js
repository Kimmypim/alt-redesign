(() => {
  'use strict';

  const CONTENT = {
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
      hero_sub: '代表ご挨拶',
      sub_company: '会社概要 Company',
      sub_message: '代表ご挨拶 Message',
      sub_members: '主要メンバー Members',
      statementHtml: '人が動きたくなる<br />きっかけを、<br />デザインする。',
      leadHeading: 'あいだに新しい接点をつくる会社です。',
      paragraphs: [
        'オルトデザインオフィスは2018年、バンコクで生まれました。私たちは、デザインとテクノロジーを通じて、日系企業とタイ市場のあいだに新しい接点をつくる会社です。',
        'Webサイトを見て、問い合わせにつながる。展示会で出会った企業と、次の商談が生まれる。市場調査を通じて、進むべき方向が見えてくる。企業の強みが正しく伝わり、相手が動く意思決定につながる。そのような「人が動くきっかけ」を、企画・デザイン・開発・運営の面から支えることが、私たちの仕事です。',
        '私はこれまで約20年にわたり、タイと日本を行き来しながら、研究と実務の両面から、人の行動、意思決定、文化や社会の違いについて考えてきました。現在も大学の客員研究員として、タイの大学との連携や研究に継続して関わっています。また、文化交流、広報、イベント運営、官公庁・支援機関による展示会事業、大学や大企業を含むプロジェクトなど、さまざまな現場で、人と組織を接続し、信頼をつくり、事業が前に進むプロセスに関わってきました。こうした経験が、現在のオルトデザインオフィスの基盤になっています。',
        '現在、私たちはバンコクと東京を拠点に、Web制作、ブランド戦略、ローカライズ、市場調査、ビジネスマッチング、展示会・イベント支援、DX/AI業務改善などを行っています。特に、日本企業がタイで事業を展開する際に必要となる「伝える」「つなぐ」「動かす」ための実務を、現地の文脈に合わせて支援しています。',
        '私たちが大切にしているのは、見た目だけを整えるデザインではありません。企業の状況や課題を理解し、誰に、何を、どのように届けるべきかを整理すること。そして、それをWebサイト、資料、展示会、商談、コミュニケーション設計に落とし込み、実際の行動につなげていくこと。その積み重ねが、事業を前に進めるためのデザインだと考えています。',
        '派手に見せることよりも、正しく伝えること。大きく見せることよりも、信頼されること。一度きりの制作で終わるのではなく、必要なときに相談できる実働のパートナーであること。それが、私たちが考える誠実なクリエイティブです。',
        'これからも、デザイン、テクノロジー、研究、そしてタイでの現場経験を掛け合わせながら、日本企業とタイ市場のあいだに、意味のある出会いと前進のきっかけを生み出してまいります。',
      ],
      sigRole: 'オルトデザインオフィス代表取締役',
      sigJp: '信藤 博之',
      val_1: '伝える',
      val_2: 'つなぐ',
      val_3: '動かす',
      exp_text: '2004年から、タイ・日本での研究 / 実務（20年以上）',
      founder_profile_note: 'Business strategy, research, design and Japan–Thailand engagement since 2004',
      glance_1: '450+ Group project experience',
      glance_2: '20+ Years of founder’s Thailand experience',
      glance_note: '(Project count reflects cumulative group track record)',
      affil_sub: '— 兼任活動',
      affiliations: [
        { role: 'Member', text: 'Thai Japanese Association (TJA)' },
        { role: 'PR Committee Member', text: 'Japan–Thailand Business Forum (JTBF)' },
        { role: 'Research Fellow', text: 'Urban Resilience Research Center, Osaka Metropolitan University – Bangkok base at Chulalongkorn University (UReC)' },
        { role: 'Research Fellow', text: 'タイビジネス経済研究開発研究所 (IBERD)' },
        { role: 'Research Member', text: 'Information Processing Society of Japan (IPSJ)' },
        { role: 'Committee Member', text: 'Computer Graphic Arts Society (CG-ARTS)' },
        { role: 'Ecosystem Partner', text: 'JSIP Pte. Ltd. (JSIP)' },
      ],
      research_sub: '— 研究・実践実績',
      researchLabel: '研究・実践実績（researchmap）',
      researchUrl: 'https://researchmap.jp/46964073',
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
      hero_sub: 'Message from the CEO',
      sub_company: 'Company Profile',
      sub_message: 'CEO Message',
      sub_members: 'Members',
      statementHtml: 'Designing the spark<br />that moves people forward.',
      leadHeading: 'We build new bridges in the spaces between.',
      paragraphs: [
        'A visitor explores a website and reaches out. Two companies meet at an exhibition and launch a partnership. Market research illuminates the right path forward. —',
        'Operating across Bangkok and Tokyo, we combine thoughtful design with hands-on local execution to communicate, connect, and inspire action. Even the strongest technology or service cannot move people across borders without intentional design between languages, cultures, and business norms.',
        'By uniting academic rigor with field-tested execution in Thailand and Japan, ALT Design Office strives toward a society where no one is left behind from information—and where cross-border businesses grow on lasting trust.',
      ],
      sigRole: 'Founder & CEO, ALT Design Office',
      sigJp: 'Hiroyuki Nobuto',
      val_1: 'Communicate',
      val_2: 'Connect',
      val_3: 'Move Forward',
      exp_text: '20+ years of research & practice across Thailand and Japan (since 2004)',
      founder_profile_note: 'Business strategy, research, design and Japan–Thailand engagement since 2004',
      glance_1: '450+ Group project experience',
      glance_2: '20+ Years of founder’s Thailand experience',
      glance_note: '(Project count reflects cumulative group track record)',
      affil_sub: '— Roles & Memberships',
      affiliations: [
        { role: 'Member', text: 'Thai Japanese Association (TJA)' },
        { role: 'PR Committee Member', text: 'Japan–Thailand Business Forum (JTBF)' },
        { role: 'Research Fellow', text: 'Urban Resilience Research Center, Osaka Metropolitan University – Bangkok base at Chulalongkorn University (UReC)' },
        { role: 'Research Fellow', text: 'Institute of Business and Economic Research and Development (IBERD)' },
        { role: 'Research Member', text: 'Information Processing Society of Japan (IPSJ)' },
        { role: 'Committee Member', text: 'Computer Graphic Arts Society (CG-ARTS)' },
        { role: 'Ecosystem Partner', text: 'JSIP Pte. Ltd. (JSIP)' },
      ],
      research_sub: '— Research & Publications',
      researchLabel: 'Research & Academic Profile (researchmap)',
      researchUrl: 'https://researchmap.jp/46964073',
      contact_cta: 'Get in Touch for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our 2026 Corporate Profile & case study deck',
      pf_recruit: 'Collaborating across Bangkok and Tokyo',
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
      hero_sub: 'สารจากผู้บริหาร',
      sub_company: 'ข้อมูลบริษัท Company',
      sub_message: 'สารจากผู้บริหาร Message',
      sub_members: 'ทีมงาน Members',
      statementHtml: 'ออกแบบ “จุดเริ่มต้น”<br />ที่ทำให้ผู้คนอยากก้าวไปข้างหน้า',
      leadHeading: 'บริษัทที่สร้างจุดเชื่อมต่อใหม่ในพื้นที่ระหว่างกัน',
      paragraphs: [
        'การเปิดเว็บไซต์แล้วเกิดความไว้วางใจจนติดต่อเข้ามา การพบกันในงานแสดงสินค้าแล้วต่อยอดสู่การเจรจาธุรกิจจริง หรือการทำวิจัยตลาดจนเห็นทิศทางที่ชัดเจน —',
        'ด้วยฐานปฏิบัติการทั้งในกรุงเทพฯ และโตเกียว เราส่งมอบงานสร้างสรรค์ที่จริงใจและการดำเนินงานหน้างานเพื่อ “สื่อสาร” “เชื่อมโยง” และ “ขับเคลื่อน” ธุรกิจข้ามพรมแดน เพราะแม้เทคโนโลยีหรือบริการจะยอดเยี่ยมเพียงใด หากขาดการออกแบบที่เข้าใจช่องว่างระหว่างภาษาและวัฒนธรรม ก็ยากที่จะสร้างการเคลื่อนไหวได้จริง',
        'ALT Design Office ผสานมุมมองวิจัยเชิงวิชาการเข้ากับความเชี่ยวชาญหน้างานในไทยและญี่ปุ่น เพื่อสร้างสังคมที่ทุกคนเข้าถึงข้อมูลได้อย่างเท่าเทียม และสร้างความร่วมมือทางธุรกิจที่เติบโตบนความไว้วางใจระยะยาว',
      ],
      sigRole: 'ผู้ก่อตั้งและประธานเจ้าหน้าที่บริหาร ALT Design Office',
      sigJp: 'ฮิโรยูกิ โนบุโตะ',
      val_1: 'สื่อสาร',
      val_2: 'เชื่อมโยง',
      val_3: 'ขับเคลื่อน',
      exp_text: 'กว่า 20 ปีแห่งงานวิจัยและปฏิบัติจริงในไทย–ญี่ปุ่น (ตั้งแต่ปี 2004)',
      founder_profile_note: 'กลยุทธ์ธุรกิจ งานวิจัย การออกแบบ และการเชื่อมโยงไทย–ญี่ปุ่นตั้งแต่ปี 2004',
      glance_1: 'ประสบการณ์โครงการในเครือกว่า 450+ โครงการ',
      glance_2: 'ประสบการณ์ทำงานในประเทศไทยของผู้ก่อตั้งกว่า 20 ปี',
      glance_note: '(จำนวนโครงการนับรวมผลงานสะสมของกลุ่มบริษัท)',
      affil_sub: '— บทบาทและเครือข่ายองค์กร',
      affiliations: [
        { role: 'Member', text: 'Thai Japanese Association (TJA)' },
        { role: 'PR Committee Member', text: 'Japan–Thailand Business Forum (JTBF)' },
        { role: 'Research Fellow', text: 'Urban Resilience Research Center, Osaka Metropolitan University – Bangkok base at Chulalongkorn University (UReC)' },
        { role: 'Research Fellow', text: 'สถาบันวิจัยและพัฒนาเศรษฐกิจธุรกิจไทย (IBERD)' },
        { role: 'Research Member', text: 'Information Processing Society of Japan (IPSJ)' },
        { role: 'Committee Member', text: 'Computer Graphic Arts Society (CG-ARTS)' },
        { role: 'Ecosystem Partner', text: 'JSIP Pte. Ltd. (JSIP)' },
      ],
      research_sub: '— งานวิจัยและผลงานวิชาการ',
      researchLabel: 'ประวัติงานวิจัยและผลงานวิชาการ (researchmap)',
      researchUrl: 'https://researchmap.jp/46964073',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสาร Corporate Profile 2026 และกรณีศึกษา',
      pf_recruit: 'ร่วมงานและสร้างความร่วมมือทั้งในกรุงเทพฯ และโตเกียว',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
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
    document.getElementById('msgLeadHeading').textContent = t.leadHeading;

    const pWrap = document.getElementById('msgParagraphs');
    pWrap.innerHTML = '';
    t.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      pWrap.appendChild(p);
    });

    document.getElementById('msgSigRole').textContent = t.sigRole;
    document.getElementById('msgSigJp').textContent = t.sigJp;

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
      <a class="msg-research-link" href="${t.researchUrl}" target="_blank" rel="noopener noreferrer">${t.researchUrl}</a>
    `;

    initMessageReveal();
  };

  let msgObserver = null;
  const initMessageReveal = () => {
    const groups = [
      { sel: '.msg-lead-heading', step: 0 },
      { sel: '#msgParagraphs p', step: 0.07 },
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

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (msgObserver) msgObserver.disconnect();
    msgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            msgObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => msgObserver.observe(el));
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
