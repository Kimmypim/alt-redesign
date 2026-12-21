/* ==========================================================================
   ALT Design Office — Unified "About Us" Navbar Dropdown Behavior
   ========================================================================== */
(() => {
  const dropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));
  if (!dropdowns.length) return;

  const closeAll = (except = null) => {
    dropdowns.forEach((dd) => {
      if (dd === except) return;
      dd.classList.remove('is-open');
      const btn = dd.querySelector('.nav-dropdown-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAll(dd);
      dd.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  // Shared trilingual labels for News & Blog nav items across all 14 pages
  const NAV_EXTRA_I18N = {
    ja: { nav_news: 'ニュース', nav_blog: 'ブログ' },
    en: { nav_news: 'News', nav_blog: 'Blog' },
    th: { nav_news: 'ข่าวสาร', nav_blog: 'บล็อก' },
  };

  const applyNavExtraLang = (lang) => {
    const dict = NAV_EXTRA_I18N[lang] || NAV_EXTRA_I18N.ja;
    document.querySelectorAll('[data-i18n="nav_news"], [data-i18n="nav_blog"]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
  };

  let initLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && NAV_EXTRA_I18N[saved]) initLang = saved;
  } catch (_) {}
  applyNavExtraLang(initLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (NAV_EXTRA_I18N[next]) applyNavExtraLang(next);
    });
  });

  // Unified Home V2 Navbar scroll morph (Full-width transparent at top -> Floating pill on scroll)
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader && siteHeader.classList.contains('hv2-header')) {
    const hasDarkHero = Boolean(
      document.querySelector('.hero, .hv2-hero, .ct-v2-band, .ct-new-hero')
    );
    if (!hasDarkHero) {
      siteHeader.classList.add('is-light-top');
    }
    const syncHeaderScroll = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncHeaderScroll();
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  }

  // Floating Back-to-Top button across all pages
  if (!document.getElementById('altBackToTop')) {
    const btt = document.createElement('button');
    btt.type = 'button';
    btt.id = 'altBackToTop';
    btt.className = 'alt-back-to-top' + (document.getElementById('altChatFab') ? ' has-chat' : '');
    btt.setAttribute('aria-label', 'Back to top');
    btt.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    document.body.appendChild(btt);

    const toggleBtt = () => {
      btt.classList.toggle('is-visible', window.scrollY > 320);
    };
    toggleBtt();
    window.addEventListener('scroll', toggleBtt, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Footer "Page Top" button smooth scroll across all pages
  document.querySelectorAll('.alt-ft-pagetop').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Unified Home-style character bar-sweep heading animation on subpages
  const isHomePage = Boolean(document.querySelector('.hv2-hero'));
  if (!isHomePage) {
    const SUBPAGE_HEADING_SELECTOR = [
      '.av2-pp-motto',
      '.av2-comp-title',
      '.sd-sec-title',
      '.sd-faq-title',
      '.wd-sec-title',
      '.msg-sec-title',
      '.mb-group-title',
    ].join(', ');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const splitGraphemes = (str) => {
      const lang = document.documentElement.lang || 'ja';
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter(lang, { granularity: 'grapheme' });
        return Array.from(seg.segment(str), (s) => s.segment);
      }
      return Array.from(str);
    };

    const wrapHeadingChars = (el) => {
      if (!el) return;
      if (el.querySelector('.bar-char')) return;

      const totalLen = (el.textContent || '').trim().length;
      const stepSec = totalLen > 22 ? 0.04 : totalLen > 12 ? 0.055 : 0.075;
      let charIndex = 0;

      const buildFragmentFromNode = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.nodeValue || '';
          const frag = document.createDocumentFragment();
          const chars = splitGraphemes(text);
          // letters of one Latin word share a holder, so a line never breaks inside it
          let word = null;
          chars.forEach((ch) => {
            if (!/^[A-Za-z0-9\u00C0-\u024F’'“”".,;:!?&()-]+$/.test(ch)) word = null;
            else if (!word) {
              word = document.createElement('span');
              word.style.whiteSpace = 'nowrap';
              frag.appendChild(word);
            }
            if (/^\s+$/.test(ch)) {
              const sp = document.createElement('span');
              sp.className = 'bar-char is-space';
              sp.setAttribute('aria-hidden', 'true');
              sp.textContent = ' ';
              frag.appendChild(sp);
              return;
            }
            const wrap = document.createElement('span');
            wrap.className = 'bar-char';
            wrap.style.setProperty('--char-delay', `${(charIndex * stepSec).toFixed(3)}s`);
            const inner = document.createElement('span');
            inner.className = 'bar-char-text';
            inner.textContent = ch;
            wrap.appendChild(inner);
            (word || frag).appendChild(wrap);
            charIndex += 1;
          });
          return frag;
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.tagName === 'BR') {
            return document.createElement('br');
          }
          const clone = node.cloneNode(false);
          Array.from(node.childNodes).forEach((child) => {
            clone.appendChild(buildFragmentFromNode(child));
          });
          return clone;
        }

        return document.createDocumentFragment();
      };

      const originalNodes = Array.from(el.childNodes);
      const frag = document.createDocumentFragment();
      originalNodes.forEach((child) => {
        frag.appendChild(buildFragmentFromNode(child));
      });
      el.innerHTML = '';
      el.appendChild(frag);
      el.classList.add('bar-reveal');
    };

    let headingObserver = null;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      headingObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-bar-revealed');
              headingObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );
    }

    const applyHeadingReveal = (el, opts = {}) => {
      if (!el) return;
      wrapHeadingChars(el);
      if (reducedMotion || !headingObserver) {
        el.classList.add('is-bar-revealed');
        return;
      }
      if (opts.forceReplay) {
        el.classList.remove('is-bar-revealed');
        void el.offsetWidth;
        requestAnimationFrame(() => {
          el.classList.add('is-bar-revealed');
        });
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight * 0.94) {
        requestAnimationFrame(() => {
          el.classList.add('is-bar-revealed');
        });
      } else {
        headingObserver.observe(el);
      }
    };

    window.altApplyHeadingReveal = applyHeadingReveal;

    const initSubpageHeadings = (forceReplay = false) => {
      document.querySelectorAll(SUBPAGE_HEADING_SELECTOR).forEach((el) => {
        applyHeadingReveal(el, { forceReplay });
      });
    };

    // Wait a tick so page-specific JS finishes rendering initial i18n copy
    window.setTimeout(() => initSubpageHeadings(false), 30);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.setTimeout(() => initSubpageHeadings(true), 40);
      });
    });
  }
})();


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


// Lightweight anonymous page-view counter for Admin Dashboard
(() => { try { if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') { const k = 'alt_pv:' + new Date().toISOString().slice(0, 10) + ':' + location.pathname; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); fetch('/api/analytics', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: location.pathname }), keepalive: true }).catch(() => {}); } } catch (_) {} })();
