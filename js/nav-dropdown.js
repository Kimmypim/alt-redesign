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

/* ==========================================================================
   ALT Concierge AI Chatbot Widget — Auto-injected on all subpages
   ========================================================================== */
(() => {
  if (document.getElementById('altChatWidget')) return;

  const isInPagesDir = /\/pages\//i.test(location.pathname);
  const basePrefix = isInPagesDir ? '../' : '';

  if (!document.querySelector('link[href*="chatbot-widget.css"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${basePrefix}css/chatbot-widget.css?v=259`;
    document.head.appendChild(link);
  }

  const widget = document.createElement('div');
  widget.className = 'alt-chat-widget';
  widget.id = 'altChatWidget';
  widget.innerHTML = `
    <div class="alt-chat-panel" id="altChatPanel" aria-hidden="true" role="dialog" aria-label="ALT AI Concierge">
      <div class="alt-chat-header">
        <div class="alt-chat-brand">
          <div class="alt-chat-avatar" aria-hidden="true">
            <img src="${basePrefix}assets/images/alt-logo.png" alt="ALT Design Office" />
          </div>
          <div>
            <div class="alt-chat-name">ALT Concierge</div>
            <div class="alt-chat-status"><span class="status-dot"></span>Online · JP / EN / TH</div>
          </div>
        </div>
        <button type="button" class="alt-chat-close" id="altChatClose" aria-label="Close chat">×</button>
      </div>

      <div class="alt-chat-messages" id="altChatMessages">
        <div class="chat-msg bot">
          <div class="chat-bubble"></div>
        </div>
      </div>

      <div class="alt-chat-chips" id="altChatChips"></div>

      <form class="alt-chat-input-bar" id="altChatForm">
        <input type="text" id="altChatInput" placeholder="พิมพ์คำถามของคุณ... (TH / JP / EN)" autocomplete="off" />
        <button type="submit" class="alt-chat-send" aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>

    <button type="button" class="alt-chat-fab" id="altChatFab" aria-label="Open ALT Concierge Chat" aria-expanded="false">
      <img src="${basePrefix}assets/images/alt-logo.png" class="fab-logo-mark" alt="ALT Design Office" />
      <span class="fab-dot" aria-hidden="true"></span>
    </button>
  `;
  document.body.appendChild(widget);

  const btt = document.getElementById('altBackToTop');
  if (btt) btt.classList.add('has-chat');

  const chatFab = document.getElementById('altChatFab');
  const chatPanel = document.getElementById('altChatPanel');
  const chatClose = document.getElementById('altChatClose');
  const chatMessages = document.getElementById('altChatMessages');
  const chatForm = document.getElementById('altChatForm');
  const chatInput = document.getElementById('altChatInput');
  const chatChips = document.getElementById('altChatChips');

  const getSiteLang = () => {
    const raw = (document.documentElement.lang || localStorage.getItem('alt_lang') || 'ja').slice(0, 2);
    return raw === 'en' ? 'en' : raw === 'th' ? 'th' : 'ja';
  };

  const toggleChat = (forceState) => {
    const isOpen = typeof forceState === 'boolean' ? forceState : !chatPanel.classList.contains('open');
    chatPanel.classList.toggle('open', isOpen);
    chatPanel.setAttribute('aria-hidden', String(!isOpen));
    chatFab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) window.setTimeout(() => chatInput?.focus(), 180);
  };

  chatFab.addEventListener('click', () => toggleChat());
  chatClose?.addEventListener('click', () => toggleChat(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatPanel.classList.contains('open')) toggleChat(false);
  });

  const appendMessage = (html, sender = 'bot') => {
    const wrap = document.createElement('div');
    wrap.className = `chat-msg ${sender}`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    if (sender === 'user') {
      bubble.textContent = html;
    } else {
      bubble.innerHTML = html;
    }
    wrap.appendChild(bubble);
    chatMessages.appendChild(wrap);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    wrap.querySelectorAll('.js-chat-open-contact').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleChat(false);
        const contactSec = document.getElementById('contact');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
        } else {
          location.href = isInPagesDir ? 'contact.html' : 'pages/contact.html';
        }
      });
    });
  };

  const detectChatLang = (text) => {
    if (/[\u0E00-\u0E7F]/.test(text)) return 'th';
    if (/[\u3040-\u30FF\u4E00-\u9FAF]/.test(text)) return 'ja';
    if (/[a-zA-Z]{2,}/.test(text)) return 'en';
    return getSiteLang();
  };

  const contactBtnHtml = (lang) => {
    const label =
      lang === 'ja'
        ? 'お問い合わせページへ →'
        : lang === 'en'
          ? 'Go to Contact →'
          : 'ไปยังหน้าติดต่อ ALT →';
    return `<br/><button type="button" class="chat-action-btn js-chat-open-contact">${label}</button>`;
  };

  const defaultChips = {
    th: ['6 บริการหลักของ ALT', 'ขั้นตอน Market Entry 4 ขั้นตอน', 'รายชื่อลูกค้าและผลงาน', 'ข้อมูลบริษัทและช่องทางติดต่อ'],
    en: ['Six Capabilities', '4-Step Market Entry', 'Clients & Track Record', 'Corporate Info & Contact'],
    ja: ['6つの提供領域', 'Market Entry 4ステップ', '実績・クライアント', '会社概要・お問い合わせ'],
  };

  const welcomeMsgs = {
    ja: 'こんにちは！<strong>ALT DESIGN OFFICE</strong> のAIアシスタントです。<br/>日タイ事業支援、制作実績、会社概要など、何でもお気軽にご質問ください。',
    en: 'Hello! I’m the AI assistant for <strong>ALT DESIGN OFFICE</strong>.<br/>Feel free to ask about our Japan–Thailand services, track record, or corporate info.',
    th: 'สวัสดีครับ! ผมคือผู้ช่วย AI ของ <strong>ALT DESIGN OFFICE</strong><br/>สอบถามเรื่องบริการเชื่อมธุรกิจไทย–ญี่ปุ่น ผลงาน หรือข้อมูลบริษัทได้เลยครับ',
  };

  const chatHistory = [];
  const CHAT_DAILY_LIMIT = 0; // 0 = per-device limit disabled (server global 450/day cap active)
  const CHAT_MAX_CHARS = 500;
  const chatSendBtn = chatForm.querySelector('.alt-chat-send');
  let isSending = false;

  const charCounter = document.createElement('span');
  charCounter.className = 'alt-chat-counter';
  charCounter.setAttribute('aria-live', 'polite');
  charCounter.textContent = `0/${CHAT_MAX_CHARS}`;
  if (chatSendBtn && chatForm) chatForm.insertBefore(charCounter, chatSendBtn);

  const updateCharCounter = () => {
    const len = String(chatInput?.value || '').length;
    charCounter.textContent = `${len}/${CHAT_MAX_CHARS}`;
    charCounter.classList.toggle('is-over', len > CHAT_MAX_CHARS);
  };
  chatInput?.addEventListener('input', updateCharCounter);

  const setSendingState = (sending) => {
    isSending = sending;
    if (chatSendBtn) chatSendBtn.disabled = sending;
    chatChips.querySelectorAll('.chat-chip').forEach((btn) => {
      btn.disabled = sending;
    });
  };

  const renderFollowUpChips = (lang) => {
    const list = defaultChips[lang] || defaultChips.th;
    chatChips.innerHTML = list.map((label) => `<button type="button" class="chat-chip">${label}</button>`).join('');
    chatChips.querySelectorAll('.chat-chip').forEach((chip) => {
      chip.addEventListener('click', () => sendUserQuery(chip.textContent));
    });
  };

  const syncChatLocale = (lang) => {
    const l = lang === 'en' ? 'en' : lang === 'th' ? 'th' : 'ja';
    const firstBubble = chatMessages.querySelector('.chat-msg.bot .chat-bubble');
    if (firstBubble && chatHistory.length === 0) firstBubble.innerHTML = welcomeMsgs[l];
    chatInput.placeholder =
      l === 'en' ? 'Ask a question...' : l === 'th' ? 'พิมพ์คำถามของคุณที่นี่...' : 'ご質問を入力してください...';
    if (chatHistory.length === 0) renderFollowUpChips(l);
  };

  const getChatClientId = () => {
    try {
      let cid = localStorage.getItem('alt_chat_client_id');
      if (!cid) {
        cid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
        localStorage.setItem('alt_chat_client_id', cid);
      }
      return cid;
    } catch (_) {
      return '';
    }
  };

  const getClientAiCount = () => {
    try {
      const day = new Date().toISOString().slice(0, 10);
      const saved = JSON.parse(localStorage.getItem('alt_chat_quota') || '{}');
      return saved.day === day ? Number(saved.count || 0) : 0;
    } catch (_) {
      return 0;
    }
  };

  const incClientAiCount = () => {
    try {
      const day = new Date().toISOString().slice(0, 10);
      localStorage.setItem('alt_chat_quota', JSON.stringify({ day, count: getClientAiCount() + 1 }));
    } catch (_) {}
  };

  const getQuotaMessage = (errorType, lang) => {
    const msgs = {
      daily_limit: {
        th: 'ขออภัยครับ วันนี้คุณใช้งานครบโควตาการถาม AI แล้ว (20 คำถาม/วัน)<br/>ระบบจะรีเซ็ตโควตาใหม่ทุกวันเวลา <strong>07:00 น. (เวลาประเทศไทย)</strong> ครับ' + contactBtnHtml('th'),
        en: 'You have reached today’s AI question limit (20 questions/day).<br/>Quota resets daily at <strong>07:00 Bangkok time</strong>.' + contactBtnHtml('en'),
        ja: '本日のAI質問上限（1日20回）に達しました。<br/>毎日 <strong>日本時間 09:00</strong> にリセットされます。' + contactBtnHtml('ja'),
      },
      global_quota: {
        th: 'ขออภัยครับ ขณะนี้โควตาการใช้งาน AI ของวันนี้เต็มแล้ว<br/>ระบบจะรีเซ็ตใหม่ในวันถัดไปเวลา <strong>15:00 น. (เวลาประเทศไทย)</strong> ครับ สามารถติดต่อทีมงานโดยตรงได้ที่ปุ่มด้านล่างครับ' + contactBtnHtml('th'),
        en: 'Today’s AI service quota is currently full.<br/>It resets tomorrow at <strong>15:00 Bangkok time (00:00 PT)</strong>. You can contact our team directly below:' + contactBtnHtml('en'),
        ja: '本日のAI利用上限に達しました。<br/>翌日 <strong>日本時間 17:00（タイ時間 15:00）</strong> にリセットされます。直接のお問い合わせは下記よりお願いいたします。' + contactBtnHtml('ja'),
      },
      cooldown: {
        th: 'กรุณารอสักครู่ (ประมาณ 2 วินาที) แล้วส่งคำถามใหม่อีกครั้งครับ',
        en: 'Please wait a moment (about 2 seconds) before sending another question.',
        ja: '少し時間をおいて（約2秒後）もう一度送信してください。',
      },
      minute_limit: {
        th: 'ขณะนี้มีผู้ใช้งานจำนวนมาก กรุณารอประมาณ 1 นาทีแล้วลองส่งคำถามใหม่อีกครั้งครับ',
        en: 'We are experiencing high traffic right now. Please wait about 1 minute and try again.',
        ja: '現在アクセスが集中しております。1分ほどお待ちいただいてから再度送信してください。',
      },
      too_long: {
        th: 'ขออภัยครับ ข้อความยาวเกินไป (จำกัดไม่เกิน 500 ตัวอักษร) กรุณาย่อคำถามให้สั้นลงแล้วส่งใหม่อีกครั้งครับ',
        en: 'Sorry, your message is too long (maximum 500 characters). Please shorten your question and try again.',
        ja: '申し訳ございません。メッセージが長すぎます（最大500文字まで）。内容を短くして再度送信してください。',
      },
      busy: {
        th: 'ขออภัยครับ ขณะนี้ระบบ AI กำลังมีผู้ใช้งานหนาแน่น กรุณาลองส่งคำถามใหม่อีกครั้งในอีกสักครู่ หรือติดต่อทีมงานโดยตรงครับ' + contactBtnHtml('th'),
        en: 'The AI assistant is temporarily busy. Please try again in a moment or contact our team directly:' + contactBtnHtml('en'),
        ja: '現在AIサーバーが混み合っております。しばらくしてから再度お試しいただくか、直接お問い合わせください。' + contactBtnHtml('ja'),
      },
    };
    const bucket = msgs[errorType] || msgs.busy;
    return bucket[lang] || bucket.th;
  };

  const formatAiTextToHtml = (rawText) => {
    const esc = (s) =>
      String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc(rawText)
      .replace(/^\s*---+\s*$/gm, '<hr style="border:none;border-top:1px solid rgba(17,17,17,0.1);margin:8px 0;"/>')
      .replace(/^\s*#{1,4}\s+(.+)$/gm, '<strong>$1</strong>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
      .replace(/^\s*[-*•]\s+/gm, '• ')
      .replace(/\r?\n/g, '<br/>');
  };

  const sendUserQuery = async (displayText) => {
    const trimmed = String(displayText || '').trim();
    if (!trimmed || isSending) return;

    const lang = detectChatLang(trimmed);
    appendMessage(trimmed, 'user');

    if (trimmed.length > CHAT_MAX_CHARS) {
      appendMessage(getQuotaMessage('too_long', lang), 'bot');
      renderFollowUpChips(lang);
      return;
    }

    if (CHAT_DAILY_LIMIT > 0 && getClientAiCount() >= CHAT_DAILY_LIMIT) {
      appendMessage(getQuotaMessage('daily_limit', lang), 'bot');
      renderFollowUpChips(lang);
      return;
    }

    setSendingState(true);
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-msg bot';
    typingEl.innerHTML = '<div class="chat-typing"><span></span><span></span><span></span></div>';
    chatMessages.appendChild(typingEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: chatHistory.slice(-8),
          lang,
          clientId: getChatClientId(),
        }),
      });
      const data = await res.json().catch(() => null);
      typingEl.remove();

      if (res.ok && data && data.reply) {
        incClientAiCount();
        let html = formatAiTextToHtml(data.reply);
        if (data.suggestContact) html += contactBtnHtml(lang);
        appendMessage(html, 'bot');
        chatHistory.push({ role: 'user', text: trimmed });
        chatHistory.push({ role: 'model', text: String(data.reply || '').slice(0, CHAT_MAX_CHARS), sig: data.sig || '' });
        return;
      }

      const errType = data?.errorType || (res.status === 429 ? 'minute_limit' : 'busy');
      appendMessage(getQuotaMessage(errType, lang), 'bot');
    } catch (_) {
      typingEl.remove();
      appendMessage(getQuotaMessage('busy', lang), 'bot');
    } finally {
      setSendingState(false);
      renderFollowUpChips(lang);
    }
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isSending) return;
    const val = chatInput.value;
    if (!String(val || '').trim()) return;
    chatInput.value = '';
    updateCharCounter();
    sendUserQuery(val);
  });

  syncChatLocale(getSiteLang());
  new MutationObserver(() => syncChatLocale(getSiteLang())).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
  document.querySelectorAll('.lang-btn, [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(() => syncChatLocale(btn.dataset.lang || getSiteLang()), 0);
    });
  });

  // Auto-invert FAB to white when overlapping dark bands or footers
  const darkSections = Array.from(
    document.querySelectorAll('.hero, .hv2-hero, .hv2-contact, .hv2-footer, .alt-footer, .ct-v2-band, .ct-new-hero, footer')
  );
  let fabTicking = false;
  const updateFabTheme = () => {
    fabTicking = false;
    const rect = chatFab.getBoundingClientRect();
    const cy = rect.top + rect.height * 0.5;
    const onDark = darkSections.some((sec) => {
      const sr = sec.getBoundingClientRect();
      return cy >= sr.top && cy <= sr.bottom;
    });
    chatFab.classList.toggle('is-on-dark', onDark);
  };
  const scheduleFabTheme = () => {
    if (!fabTicking) {
      fabTicking = true;
      requestAnimationFrame(updateFabTheme);
    }
  };
  updateFabTheme();
  window.addEventListener('scroll', scheduleFabTheme, { passive: true });
  window.addEventListener('resize', scheduleFabTheme, { passive: true });
})();
