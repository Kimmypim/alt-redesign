(() => {
  'use strict';

  const STEPS = [
    {
      num: 'STEP 01',
      image: '../../assets/images/process/step-01.png',
      title: {
        ja: 'お問い合わせ・ご相談（無料）',
        en: 'Inquiry & Consultation (Free)',
        th: 'ติดต่อสอบถามและปรึกษาเบื้องต้น (ฟรี)',
      },
      paragraphs: {
        ja: ['お客様の課題やご要望についてお聞かせください。ご相談は無料で承ります。'],
        en: ['Tell us about your challenges, goals, and requirements. Initial consultation is completely free of charge.'],
        th: ['เล่าโจทย์ธุรกิจและความต้องการของคุณให้เราฟัง ยินดีให้คำปรึกษาเบื้องต้นโดยไม่มีค่าใช้จ่าย'],
      },
    },
    {
      num: 'STEP 02',
      image: '../../assets/images/process/step-02.png',
      title: {
        ja: 'ご提案・お見積り',
        en: 'Proposal & Estimate',
        th: 'นำเสนอแนวทางและใบเสนอราคา',
      },
      paragraphs: {
        ja: ['お問い合わせ内容をマインドマップにて端的に整理しながら、制作内容のご提案とお見積りをご提出いたします。'],
        en: ['We organize your requirements concisely using a mind map and present a tailored project proposal and transparent estimate.'],
        th: ['สรุปความต้องการทั้งหมดอย่างชัดเจนด้วย Mind Map พร้อมจัดทำข้อเสนอแนวทางการผลิตและใบเสนอราคา'],
      },
      figureLabel: {
        ja: 'マインドマップ',
        en: 'Mind Map',
        th: 'แผนผังความคิด (Mind Map)',
      },
      figures: [
        { src: '../../assets/images/process/mindmap.png', kind: 'is-mindmap', alt: 'Mind map planning example' },
      ],
    },
    {
      num: 'STEP 03',
      image: '../../assets/images/process/step-03.png',
      title: {
        ja: 'ご契約',
        en: 'Contract',
        th: 'ลงนามสัญญา',
      },
      paragraphs: {
        ja: [
          '弊社からのご提案にご納得いただけましたら、ご契約をお願いいたします。',
          '※タイ本社での受注の場合、現地の商流にあわせ着手金50％をいただいております。',
        ],
        en: [
          'Once you are satisfied with our proposal and scope, we proceed to formalize the contract.',
          '* For orders contracted via our Thailand HQ, a 50% upfront deposit applies in accordance with local business practice.',
        ],
        th: [
          'เมื่อพึงพอใจกับข้อเสนอและขอบเขตงานแล้ว จะเข้าสู่ขั้นตอนการลงนามสัญญาเพื่อเริ่มโครงการ',
          '* กรณีทำสัญญาผ่านสำนักงานใหญ่ประเทศไทย มีเงื่อนไขชำระมัดจำ 50% ตามมาตรฐานธุรกิจในประเทศ',
        ],
      },
    },
    {
      num: 'STEP 04',
      image: '../../assets/images/process/step-04.png',
      title: {
        ja: 'データ分析による構成案作成・SEOライティング',
        en: 'Data-Driven Architecture & SEO Writing',
        th: 'วิเคราะห์ข้อมูล วางโครงสร้าง และเขียนเนื้อหา SEO',
      },
      paragraphs: {
        ja: [
          'ウェブ解析担当者が、ヒアリングの実施とともにデータ分析や競合分析を実施し、レイアウトをご提案させていただきます。',
          'またデータ分析結果やカスタマージャーニーをもとに構成案を作成し、マーケティングに強い文章を作成。ウェブサイトの骨格となる部分を作成します。',
        ],
        en: [
          'Our web analytics specialist conducts stakeholder interviews alongside data and competitor analysis to propose the optimal layout.',
          'Based on analytical findings and customer journeys, we build the information architecture and craft marketing-driven SEO copy that forms the backbone of your website.',
        ],
        th: [
          'ผู้เชี่ยวชาญด้าน Web Analytics จะสัมภาษณ์เชิงลึกควบคู่กับการวิเคราะห์ข้อมูลและคู่แข่งเพื่อเสนอเลย์เอาต์ที่เหมาะสมที่สุด',
          'จากผลวิเคราะห์และ Customer Journey เราจะวางโครงสร้างเนื้อหาพร้อมเขียนบทความที่แข็งแกร่งด้านการตลาดและ SEO เพื่อเป็นแกนหลักของเว็บไซต์',
        ],
      },
      figureLabel: {
        ja: 'ご提案例',
        en: 'Proposal Examples',
        th: 'ตัวอย่างข้อเสนอโครงสร้าง',
      },
      figures: [
        { src: '../../assets/images/process/proposal-1.png', kind: 'is-proposal', alt: 'Structure proposal example' },
        { src: '../../assets/images/process/proposal-2.png', kind: 'is-proposal', alt: 'Layout proposal example' },
      ],
    },
    {
      num: 'STEP 05',
      image: '../../assets/images/process/step-05.png',
      title: {
        ja: 'デザイン',
        en: 'Design',
        th: 'ออกแบบดีไซน์',
      },
      paragraphs: {
        ja: ['マーケティングを最大化する「勝ちデザイン」を制作します。'],
        en: ['We craft a high-impact “winning design” engineered to maximize your marketing performance and brand trust.'],
        th: ['สร้างสรรค์ “งานออกแบบที่ชนะตลาด” เพื่อยกระดับภาพลักษณ์และประสิทธิภาพทางการตลาดสูงสุด'],
      },
    },
    {
      num: 'STEP 06',
      image: '../../assets/images/process/step-06.png',
      title: {
        ja: 'コーディング・開発',
        en: 'Coding & Development',
        th: 'เขียนโค้ดและพัฒนาระบบ',
      },
      paragraphs: {
        ja: [
          'ウェブサイトの公開に向けて、プログラムの記述やEC機能などの開発を、日本とタイのプロフェッショナルが対応いたします。',
          '弊社では、基本的なWebアクセシビリティ対策も無償で実施しております。',
        ],
        en: [
          'Our engineering professionals in Japan and Thailand handle front-end coding, back-end programming, and e-commerce functionality for launch.',
          'We also implement foundational web accessibility compliance at no additional charge.',
        ],
        th: [
          'ทีมวิศวกรมืออาชีพจากทั้งญี่ปุ่นและไทยดูแลการเขียนโค้ด พัฒนาระบบ และฟังก์ชันต่างๆ รวมถึง E-Commerce ให้พร้อมใช้งาน',
          'เรายังดำเนินการปรับมาตรฐาน Web Accessibility ขั้นพื้นฐานให้โดยไม่มีค่าใช้จ่ายเพิ่มเติม',
        ],
      },
    },
    {
      num: 'STEP 07',
      image: '../../assets/images/process/step-07.png',
      title: {
        ja: '複数の第三者によるテスト検証',
        en: 'Multi-Tester Quality Assurance',
        th: 'ทดสอบและตรวจสอบคุณภาพโดยผู้เชี่ยวชาญหลายฝ่าย',
      },
      paragraphs: {
        ja: ['客観的な検証を行なうため、外部委託のテスターが制作後のサイトをデザインの見栄えだけでなく、開発面まで細かく丹念にチェックいたします（3名〜5名体制）。'],
        en: ['To ensure objective verification, 3 to 5 independent QA testers thoroughly inspect every detail of the finished site—both visual fidelity and technical functionality.'],
        th: ['เพื่อให้ได้มาตรฐานที่เป็นกลาง ทีมผู้ทดสอบอิสระ 3–5 คนจะร่วมตรวจสอบอย่างละเอียดทั้งความสวยงามของดีไซน์และความสมบูรณ์ของระบบ'],
      },
    },
    {
      num: 'STEP 08',
      image: '../../assets/images/process/step-08.png',
      title: {
        ja: '納品・公開',
        en: 'Delivery & Launch',
        th: 'ส่งมอบและเปิดใช้งานจริง',
      },
      paragraphs: {
        ja: ['お客さまの検品が完了し、納品となりましたら、ページを公開させていただきます。'],
        en: ['Once your final inspection and sign-off are complete, we deliver and publish your website live.'],
        th: ['เมื่อลูกค้าตรวจรับงานเรียบร้อยแล้ว เราจะดำเนินการส่งมอบและเผยแพร่เว็บไซต์ขึ้นระบบจริง'],
      },
    },
    {
      num: 'STEP 09',
      image: '../../assets/images/process/step-09.png',
      title: {
        ja: '保守・運用（効果検証・PDCA）',
        en: 'Maintenance & Operations (Analytics & PDCA)',
        th: 'ดูแลบำรุงรักษาและวิเคราะห์ผลต่อเนื่อง (PDCA)',
      },
      paragraphs: {
        ja: ['保守・運用契約をいただいたお客様には、納品後に制作したホームページの効果検証をデータアナリストが実施し、定期的にご報告・改善施策の提案を実施させていただきます。'],
        en: ['For clients on a maintenance & operations plan, our data analysts continuously measure post-launch performance, deliver regular reports, and propose actionable improvements.'],
        th: ['สำหรับลูกค้าที่ใช้บริการดูแลต่อเนื่อง นักวิเคราะห์ข้อมูลของเราจะติดตามวัดผลเว็บไซต์หลังเปิดตัว พร้อมรายงานผลและเสนอแนวทางปรับปรุงอย่างสม่ำเสมอ'],
      },
    },
  ];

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
      hero_sub: '作業の流れ',
      hero_lead: 'ご相談から運用まで、9つのステップ。',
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
      hero_sub: 'How We Work',
      hero_lead: '9 clear steps from initial consultation to ongoing operation.',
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
      hero_sub: 'ขั้นตอนการทำงาน',
      hero_lead: '9 ขั้นตอนชัดเจนตั้งแต่การปรึกษาเบื้องต้นจนถึงการดูแลต่อเนื่อง',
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

  const render = () => {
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

    const timelineEl = document.getElementById('prTimeline');
    if (!timelineEl) return;

    timelineEl.innerHTML = STEPS.map((step) => {
      const title = step.title[currentLang] || step.title.ja;
      const paras = step.paragraphs[currentLang] || step.paragraphs.ja;
      const descHtml = paras.map((p) => `<p class="pr-step-desc">${p}</p>`).join('');

      let figuresHtml = '';
      if (step.figures && step.figures.length) {
        const figLabel = step.figureLabel ? (step.figureLabel[currentLang] || step.figureLabel.ja) : '';
        const figItems = step.figures
          .map(
            (fig) => `
            <figure class="pr-step-figure ${fig.kind}">
              <button type="button" class="pr-figure-btn" data-lightbox-src="${fig.src}" data-lightbox-caption="${(figLabel || fig.alt).replace(/"/g, '&quot;')}" aria-label="Zoom ${fig.alt}">
                <img src="${fig.src}" alt="${fig.alt}" loading="lazy" decoding="async" />
              </button>
            </figure>`
          )
          .join('');
        figuresHtml = `
          ${figLabel ? `<p class="pr-step-fig-label">${figLabel}</p>` : ''}
          <div class="pr-step-figures">${figItems}</div>
        `;
      }

      return `
        <li class="pr-step-item">
          <div class="pr-step-marker">
            <span class="pr-step-pill">${step.num}</span>
          </div>
          <div class="pr-step-card">
            <div class="pr-step-thumb">
              <img src="${step.image}" alt="${title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
            </div>
            <div class="pr-step-text">
              <h2 class="pr-step-title">${title}</h2>
              <div class="pr-step-desc-group">${descHtml}</div>
              ${figuresHtml}
            </div>
          </div>
        </li>
      `;
    }).join('');

    initStepAnimations();
  };

  let stepObserver = null;
  let scrollBound = false;

  const updateScrollProgress = () => {
    const wrap = document.getElementById('prTimelineWrap');
    const lineEl = wrap ? wrap.querySelector('.pr-timeline-line') : null;
    const progressEl = document.getElementById('prTimelineProgress');
    const items = Array.from(document.querySelectorAll('.pr-step-item'));
    if (!wrap || !items.length) return;

    const wrapRect = wrap.getBoundingClientRect();
    const firstPill = items[0].querySelector('.pr-step-pill');
    const lastPill = items[items.length - 1].querySelector('.pr-step-pill');

    let lineTop = 28;
    let lineHeight = Math.max(1, wrapRect.height - 56);
    if (lineEl && firstPill && lastPill) {
      const fRect = firstPill.getBoundingClientRect();
      const lRect = lastPill.getBoundingClientRect();
      lineTop = fRect.top - wrapRect.top + fRect.height / 2;
      const lineEnd = lRect.top - wrapRect.top + lRect.height / 2;
      lineHeight = Math.max(0, lineEnd - lineTop);
      lineEl.style.top = `${lineTop}px`;
      lineEl.style.bottom = 'auto';
      lineEl.style.height = `${lineHeight}px`;
    }

    const vh = window.innerHeight || 800;
    const focusY = vh * 0.42;

    if (progressEl && lineHeight > 0) {
      const passed = focusY - (wrapRect.top + lineTop);
      const ratio = Math.max(0, Math.min(1, passed / lineHeight));
      progressEl.style.transform = `scaleY(${ratio.toFixed(4)})`;
    }

    let activeIdx = 0;
    items.forEach((item, idx) => {
      const r = item.getBoundingClientRect();
      if (r.top <= focusY + 40) {
        activeIdx = idx;
      }
    });

    items.forEach((item, idx) => {
      item.classList.toggle('is-active', idx === activeIdx);
    });
  };

  const initStepAnimations = () => {
    const items = Array.from(document.querySelectorAll('.pr-step-item'));
    if (!items.length) return;

    if (stepObserver) {
      stepObserver.disconnect();
      stepObserver = null;
    }

    if ('IntersectionObserver' in window) {
      let revealQueue = [];
      let queueTimer = 0;

      const flushQueue = () => {
        if (!revealQueue.length) {
          queueTimer = 0;
          return;
        }
        const nextEl = revealQueue.shift();
        nextEl.classList.add('is-visible');
        queueTimer = window.setTimeout(flushQueue, 220);
      };

      stepObserver = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

          entering.forEach((entry) => {
            stepObserver.unobserve(entry.target);
            revealQueue.push(entry.target);
          });

          if (entering.length && !queueTimer) {
            flushQueue();
          }
        },
        { threshold: 0.16, rootMargin: '0px 0px -70px 0px' }
      );
      items.forEach((item) => stepObserver.observe(item));
    } else {
      items.forEach((item) => item.classList.add('is-visible'));
    }

    if (!scrollBound) {
      scrollBound = true;
      let rafId = 0;
      const onScroll = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateScrollProgress();
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }

    updateScrollProgress();
  };

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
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

  // Contact CTA Redirect
  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });

  // Lightbox Modal for Mind Map & Proposal Examples
  const lightbox = document.getElementById('prLightbox');
  const lightboxImg = document.getElementById('prLightboxImg');
  const lightboxCaption = document.getElementById('prLightboxCaption');
  const lightboxClose = document.getElementById('prLightboxClose');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.pr-figure-btn');
    if (!btn || !lightbox || !lightboxImg) return;
    lightboxImg.src = btn.dataset.lightboxSrc || '';
    lightboxImg.alt = btn.dataset.lightboxCaption || '';
    if (lightboxCaption) lightboxCaption.textContent = btn.dataset.lightboxCaption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  render();
})();
