(() => {
  'use strict';

  // Unified Blog Detail (shown for every blog card clicked)
  const UNIFIED_ARTICLE = {
    slug: 'thai-performing-arts-design',
    date: '2025.11.12',
    mainImage: '../assets/images/blog-thai-dance.jpg',
    ja: {
      category: 'コラム',
      title: 'タイの民俗芸能に触れて、デザインの現場を考える',
      lead: 'タイの民俗芸能に触れると、デザインの現場とどこか似た空気を感じることがあります。地方の文化や人々と深く関わる仕事の中で、その土地の空気やリズムに耳を傾け、表現のあり方を考える機会が増えてきました。',
      intro: 'バンコクでデザインとテクノロジーの仕事をしていると、クライアントの背景や文化をどう理解し、どう形にするかを日々問われます。今回は、タイの民俗芸能の体験から感じた「デザインの現場で大切にしたいこと」を整理してみます。',
      sections: [
        {
          id: 'sec-1',
          toc: '文化は見えるようになると動き出す',
          heading: '文化は見えるようになると動き出す',
          paragraphs: [
            'タイの伝統舞踊や音楽の現場では、言葉以上に「所作」「間」「衣装の文脈」が多くの情報を伝えています。どれほど歴史ある表現でも、現代の受け手に届く形に翻訳されなければ、その価値は十分に伝わりません。',
            'これは企業のWebサイトやブランド設計でも同じです。技術や実績が優れていても、相手が理解できる文脈で「見える化」されて初めて、共感や問い合わせという行動につながります。',
          ],
        },
        {
          id: 'sec-2',
          toc: '制度だけでは拾いきれないものもある',
          heading: '制度だけでは拾いきれないものもある',
          paragraphs: [
            '文化保護の制度やマニュアルが整っていても、現場の熱量や細かなニュアンスまでは記録しきれないことがあります。実際に地域へ足を運び、担い手と対話して初めて見えてくる背景があります。',
            'ビジネスの現場でも、調査レポートの数値だけでは判断できない「現地の空気感」を掴むことが、次の打ち手を決める重要な手がかりになります。',
          ],
        },
        {
          id: 'sec-3',
          toc: '2025年の新法は文化を人の側から捉え直した',
          heading: '2025年の新法は文化を人の側から捉え直した',
          paragraphs: [
            '近年の文化振興の議論では、単なる保存にとどまらず「関わる人がどう学び、楽しみ、次世代へつなぐか」という人間中心の視点が重視されるようになっています。',
            'ユーザー体験（UX）の設計も同様に、機能や仕様の正しさだけでなく、使う人の感情や行動の変化に寄り添うことが本質的な価値を生み出します。',
          ],
        },
        {
          id: 'sec-4',
          toc: '地域が主役になると、文化は自然に続いていく',
          heading: '地域が主役になると、文化は自然に続いていく',
          paragraphs: [
            '外部からの一過性の支援ではなく、地域の担い手自身が誇りを持ち、発信の主役になることで、文化は無理なく日常に根づいていきます。',
            '日タイ越境プロジェクトにおいても、現地チームが自走できる仕組みや共通言語を整えることが、長期的な成果につながります。',
          ],
        },
        {
          id: 'sec-5',
          toc: '弊社の事例：文化から読み解くデザイン実践',
          heading: '弊社の事例：文化から読み解くデザイン実践',
          paragraphs: [
            '私たちは展示会パビリオンの空間設計や多言語Web制作において、日本のブランドが持つ誠実さと、タイ現地の感覚に自然に馴染む表現のバランスを丁寧に設計しています。',
            '現地の色使いや視線誘導、情報の優先順位を踏まえることで、初見の来場者にもストレスなく価値が伝わる体験を実現してきました。',
          ],
        },
        {
          id: 'sec-6',
          toc: 'Alt Design Office が提供する価値は文化の翻訳にある',
          heading: 'Alt Design Office が提供する価値は文化の翻訳にある',
          paragraphs: [
            '私たちが担うのは、単なる言語の翻訳ではなく、背景にある文脈や意図を相手国の文化に合わせて再構成する「文化の翻訳」です。',
          ],
          quoteTitle: '「その文脈の中で誰にどう届けるかを設計する」',
          quoteText: '',
          afterParagraphs: [
            '日本の強みを損なうことなく、タイの意思決定者や生活者に自然と受け入れられる形へ翻訳することで、確かな信頼と商談機会を生み出します。',
          ],
        },
        {
          id: 'sec-7',
          toc: '文化は未来を形づくるインフラになる',
          heading: '文化は未来を形づくるインフラになる',
          paragraphs: [
            '文化への敬意と現場での丁寧な対話は、これからの国際ビジネスを支える見えないインフラになります。デザインとテクノロジーを通じて、日本とタイのあいだに豊かな接点をつくり続けてまいります。',
          ],
        },
      ],
    },
    en: {
      category: 'Column',
      title: 'Experiencing Thai Performing Arts & Rethinking the Craft of Design',
      lead: 'Encountering traditional Thai performing arts often feels remarkably close to the atmosphere of a design studio—listening closely to local rhythm, context, and people.',
      intro: 'Working at the intersection of design and technology in Bangkok, we are constantly asked how to understand a client’s culture and translate it into tangible form. Here are a few reflections from Thai performing arts on what matters most in design.',
      sections: [
        {
          id: 'sec-1',
          toc: 'Culture Moves Forward Once Made Visible',
          heading: 'Culture Moves Forward Once Made Visible',
          paragraphs: [
            'In Thai classical dance and music, posture, timing, and costume carry meaning beyond words. Even the richest tradition needs thoughtful translation to resonate with contemporary audiences.',
            'The same is true for B2B websites and brand strategy: strong technology only sparks action once it is framed in a context the audience immediately grasps.',
          ],
        },
        {
          id: 'sec-2',
          toc: 'What Formal Systems Alone Cannot Capture',
          heading: 'What Formal Systems Alone Cannot Capture',
          paragraphs: [
            'Policies and manuals alone rarely capture the living nuance of local communities. Stepping into the field and listening to practitioners reveals context that desk research misses.',
          ],
        },
        {
          id: 'sec-3',
          toc: 'Re-Centering Culture Around People',
          heading: 'Re-Centering Culture Around People',
          paragraphs: [
            'Modern cultural initiatives emphasize how people experience, learn, and pass traditions forward—mirroring human-centered UX design.',
          ],
        },
        {
          id: 'sec-4',
          toc: 'Sustainability When Local Communities Lead',
          heading: 'Sustainability When Local Communities Lead',
          paragraphs: [
            'Long-term continuity happens when local teams take ownership rather than relying on one-off external support.',
          ],
        },
        {
          id: 'sec-5',
          toc: 'Our Practice: Designing Through Cultural Context',
          heading: 'Our Practice: Designing Through Cultural Context',
          paragraphs: [
            'Across exhibition pavilions and multilingual websites, we balance Japanese brand craft with visual cues and information hierarchy tailored to Thailand.',
          ],
        },
        {
          id: 'sec-6',
          toc: 'ALT Design Office’s Value: Cultural Translation',
          heading: 'ALT Design Office’s Value: Cultural Translation',
          paragraphs: [
            'Our role goes beyond literal language translation—we re-architect intent and context across borders.',
          ],
          quoteTitle: '“Designing how value reaches the right audience in their own context.”',
          quoteText: '',
          afterParagraphs: [
            'By bridging Japanese strengths with Thai decision-making norms, we turn cultural understanding into lasting business trust.',
          ],
        },
        {
          id: 'sec-7',
          toc: 'Culture as Infrastructure for the Future',
          heading: 'Culture as Infrastructure for the Future',
          paragraphs: [
            'Respect for culture and field dialogue forms the invisible infrastructure of cross-border business between Japan and Thailand.',
          ],
        },
      ],
    },
    th: {
      category: 'คอลัมน์',
      title: 'สัมผัสรากวัฒนธรรมและศิลปะการแสดงไทย สู่แนวคิดการทำงานออกแบบ',
      lead: 'การได้สัมผัสศิลปะการแสดงพื้นบ้านของไทยให้ความรู้สึกคล้ายกับบรรยากาศหน้างานออกแบบ ที่ต้องรับฟังจังหวะ บริบท และผู้คนในพื้นที่อย่างลึกซึ้ง',
      intro: 'การทำงานด้านดีไซน์และเทคโนโลยีในกรุงเทพฯ ทำให้เราได้ทบทวนอยู่เสมอว่าจะเข้าใจรากวัฒนธรรมและถ่ายทอดออกมาอย่างไรให้เกิดคุณค่าจริง',
      sections: [
        {
          id: 'sec-1',
          toc: 'วัฒนธรรมจะขับเคลื่อนต่อได้เมื่อถูกทำให้มองเห็น',
          heading: 'วัฒนธรรมจะขับเคลื่อนต่อได้เมื่อถูกทำให้มองเห็น',
          paragraphs: [
            'ในศิลปะการแสดงไทย ท่วงท่า จังหวะ และเครื่องแต่งกายล้วนสื่อสารความหมายลึกซึ้ง เช่นเดียวกับงานออกแบบเว็บไซต์และแบรนด์ที่ต้องถ่ายทอดจุดแข็งให้ผู้รับสารเข้าใจได้ทันที',
          ],
        },
        {
          id: 'sec-2',
          toc: 'สิ่งที่ระบบหรือเอกสารเพียงอย่างเดียวไม่อาจเก็บได้ครบ',
          heading: 'สิ่งที่ระบบหรือเอกสารเพียงอย่างเดียวไม่อาจเก็บได้ครบ',
          paragraphs: [
            'ข้อมูลตัวเลขไม่อาจแทนบรรยากาศจริงในพื้นที่ได้ การลงพื้นที่และรับฟังผู้คนจริงคือหัวใจของการออกแบบที่ตรงจุด',
          ],
        },
        {
          id: 'sec-3',
          toc: 'มุมมองใหม่ที่มองวัฒนธรรมจากฝั่งผู้คน',
          heading: 'มุมมองใหม่ที่มองวัฒนธรรมจากฝั่งผู้คน',
          paragraphs: [
            'การออกแบบประสบการณ์ผู้ใช้ (UX) ให้ความสำคัญกับความรู้สึกและการมีส่วนร่วมของผู้ใช้งานเป็นศูนย์กลาง',
          ],
        },
        {
          id: 'sec-4',
          toc: 'ความยั่งยืนเกิดขึ้นเมื่อคนในพื้นที่เป็นตัวเอก',
          heading: 'ความยั่งยืนเกิดขึ้นเมื่อคนในพื้นที่เป็นตัวเอก',
          paragraphs: [
            'โครงการข้ามพรมแดนจะเติบโตได้ต่อเนื่องเมื่อทีมในพื้นที่สามารถขับเคลื่อนและต่อยอดได้ด้วยตนเอง',
          ],
        },
        {
          id: 'sec-5',
          toc: 'กรณีศึกษาของเรา: การออกแบบที่อ่านจากบริบทวัฒนธรรม',
          heading: 'กรณีศึกษาของเรา: การออกแบบที่อ่านจากบริบทวัฒนธรรม',
          paragraphs: [
            'ทั้งในงานออกแบบบูธนิทรรศการและเว็บไซต์หลายภาษา เราผสานความประณีตแบบญี่ปุ่นเข้ากับความเข้าใจผู้บริโภคไทยอย่างลงตัว',
          ],
        },
        {
          id: 'sec-6',
          toc: 'คุณค่าของ ALT Design Office คือการแปลความหมายทางวัฒนธรรม',
          heading: 'คุณค่าของ ALT Design Office คือการแปลความหมายทางวัฒนธรรม',
          paragraphs: [
            'บทบาทของเราไม่ใช่แค่การแปลภาษา แต่คือการเรียบเรียงบริบทและเจตนาทางธุรกิจให้สื่อสารถึงกันได้จริง',
          ],
          quoteTitle: '“ออกแบบวิธีการส่งต่อคุณค่าให้ถึงกลุ่มเป้าหมายในบริบทของพื้นที่นั้นๆ”',
          quoteText: '',
          afterParagraphs: [
            'เพื่อสร้างความไว้วางใจและโอกาสทางธุรกิจที่ยั่งยืนระหว่างไทยและญี่ปุ่น',
          ],
        },
        {
          id: 'sec-7',
          toc: 'วัฒนธรรมคือโครงสร้างพื้นฐานของอนาคต',
          heading: 'วัฒนธรรมคือโครงสร้างพื้นฐานของอนาคต',
          paragraphs: [
            'ความเคารพในวัฒนธรรมและการรับฟังหน้างานคือรากฐานสำคัญที่เชื่อมโยงธุรกิจไทยและญี่ปุ่นสู่อนาคต',
          ],
        },
      ],
    },
  };

  const RELATED_BLOGS = [
    {
      href: 'blog.html',
      image: '../assets/images/blog-rel-1.jpg',
      date: '2026.07.10',
      tag: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      title: {
        ja: '展示会デザインは「人が動く仕組み」をつくること。弊社の空間設計とマネジメントの現場',
        en: 'Exhibition Design Is About Creating Systems That Move People',
        th: 'การออกแบบงานแสดงสินค้าคือการสร้างกลไกที่ขับเคลื่อนผู้คน',
      },
    },
    {
      href: 'blog.html',
      image: '../assets/images/blog-rel-2.jpg',
      date: '2026.03.14',
      tag: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      title: {
        ja: '研究と実践をつなぐ作法—人が一歩を踏み出す接点をどう設計するか',
        en: 'Bridging Research and Practice: Designing Touchpoints That Inspire Action',
        th: 'เชื่อมโยงงานวิจัยสู่การปฏิบัติจริง: ออกแบบจุดเชื่อมต่อที่สร้างการตัดสินใจ',
      },
    },
    {
      href: 'blog.html',
      image: '../assets/images/blog-rel-3.jpg',
      date: '2025.09.18',
      tag: { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
      title: {
        ja: '生成AI時代に問われる人間の価値—タイ拠点の制作現場から考えるクリエイティブの本質',
        en: 'Human Value in the Generative AI Era: Reflections from Bangkok',
        th: 'คุณค่าของมนุษย์ในยุค Generative AI จากมุมมองทีมสร้างสรรค์ในกรุงเทพฯ',
      },
    },
  ];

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
      toc_title: '目次',
      related_sub: '— 関連記事',
      related_all: '記事一覧へ',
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
      toc_title: 'Table of Contents',
      related_sub: '— Related Insights',
      related_all: 'All Articles',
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
      toc_title: 'สารบัญบทความ',
      related_sub: '— บทความที่เกี่ยวข้อง',
      related_all: 'ดูบทความทั้งหมด',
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

  const renderParagraphs = (containerId, list) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    (list || []).forEach((pText) => {
      const p = document.createElement('p');
      p.textContent = pText;
      el.appendChild(p);
    });
  };

  const renderArticle = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const t = UNIFIED_ARTICLE[currentLang] || UNIFIED_ARTICLE.ja;

    document.documentElement.lang = currentLang;
    document.title = `${t.title} | ALT Design Office`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    document.getElementById('artBreadcrumbTitle').textContent = t.title;
    const dateEl = document.getElementById('artDate');
    dateEl.textContent = UNIFIED_ARTICLE.date;
    dateEl.setAttribute('datetime', UNIFIED_ARTICLE.date.replace(/\./g, '-'));
    document.getElementById('artCategory').textContent = t.category;
    document.getElementById('artTitle').textContent = t.title;

    const mainImg = document.getElementById('artMainImage');
    mainImg.src = UNIFIED_ARTICLE.mainImage;
    mainImg.alt = t.title;

    document.getElementById('artLead').textContent = t.lead;
    document.getElementById('artIntro').textContent = t.intro;

    t.sections.forEach((sec, idx) => {
      const n = idx + 1;
      const hEl = document.getElementById(`sec-${n}`);
      if (hEl) hEl.textContent = sec.heading;
      const tocEl = document.getElementById(`tocLabel${n}`);
      if (tocEl) tocEl.textContent = sec.toc;
      renderParagraphs(`artSec${n}Body`, sec.paragraphs);
      if (n === 6) {
        const qTitle = document.getElementById('artQuoteTitle');
        const qText = document.getElementById('artQuoteText');
        if (qTitle) qTitle.textContent = sec.quoteTitle || '';
        if (qText) qText.textContent = sec.quoteText || '';
        renderParagraphs('artSec6After', sec.afterParagraphs);
      }
    });

    const relatedGrid = document.getElementById('artRelatedGrid');
    if (relatedGrid) {
      relatedGrid.innerHTML = RELATED_BLOGS.map((item) => {
        const title = item.title[currentLang] || item.title.ja;
        const tag = item.tag[currentLang] || item.tag.ja;
        return `
          <a href="${item.href}" class="rel-card">
            <div class="rel-card-thumb">
              <img src="${item.image}" alt="${title.replace(/"/g, '&quot;')}" loading="lazy" />
            </div>
            <div class="rel-card-body">
              <h3 class="rel-card-title">${title}</h3>
              <div class="rel-card-meta">
                <time class="rel-card-date" datetime="${item.date.replace(/\./g, '-')}">${item.date}</time>
                <span class="art-cat-pill">${tag}</span>
              </div>
            </div>
          </a>`;
      }).join('');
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
      renderArticle();
    });
  });

  // Scrollspy for TOC
  const tocLinks = document.querySelectorAll('.art-toc-link');
  const sectionEls = ['sec-1', 'sec-2', 'sec-3', 'sec-4', 'sec-5', 'sec-6', 'sec-7']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sectionEls.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((lnk) => {
              lnk.classList.toggle('is-active', lnk.dataset.target === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sectionEls.forEach((sec) => spy.observe(sec));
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

  // Contact CTA
  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });

  renderArticle();
})();
