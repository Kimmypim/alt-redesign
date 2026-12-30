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
    if (e.key !== 'Escape') return;
    // Escape closes the menu and puts the focus back on its button
    const open = dropdowns.find((dd) => dd.classList.contains('is-open'));
    closeAll();
    if (open && open.contains(document.activeElement)) open.querySelector('.nav-dropdown-trigger')?.focus();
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

    const applyHeadingReveal = (el, opts = {}) => {
      if (!el) return;
      wrapHeadingChars(el);
      // only the page title (h1) animates; titles further down are shown at once
      if (reducedMotion || el.tagName !== 'H1') {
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
      requestAnimationFrame(() => {
        el.classList.add('is-bar-revealed');
      });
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

// Current page in the menu, for screen readers
document.querySelectorAll('.hv2-main-nav a.is-current').forEach((a) => a.setAttribute('aria-current', 'page'));

// Phones: the "back to top" button steps aside while it would cover a button or arrow, and while typing
(() => {
  const TARGETS = '.related-all-row a, .wk-card-arrow, .vp-go, .sv-arrow, .sd-faq-toggle, .wk-page-btn, .vp-page-btn, .nc-page-btn, .nd-pager a, .av2-more, .av2-map-link, .ct-new-form select, .ct-new-submit-btn';
  const phone = window.matchMedia('(max-width: 860px)');
  let queued = false;
  const check = () => {
    queued = false;
    const top = document.querySelector('.alt-back-to-top');
    if (!top) return;
    const f = top.getBoundingClientRect();
    const gap = 8;
    const hit = phone.matches && Array.from(document.querySelectorAll(TARGETS)).some((el) => {
      const a = el.getBoundingClientRect();
      return a.width && a.left < f.right + gap && a.right > f.left - gap && a.top < f.bottom + gap && a.bottom > f.top - gap;
    });
    document.body.classList.toggle('is-over-btn', hit);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  document.addEventListener('click', queue);
  const isField = (el) => el.matches && el.matches('input:not([type="checkbox"]), select, textarea');
  document.addEventListener('focusin', (e) => document.body.classList.toggle('is-typing', isField(e.target)));
  document.addEventListener('focusout', () => { document.body.classList.remove('is-typing'); queue(); });
})();

// End of the page (CONTACT panel and footer): the floating buttons (chat, back to top) go away and stay away
(() => {
  const end = document.querySelector('.h3-contact') || document.querySelector('.alt-footer');
  if (!end) return;
  let queued = false;
  const check = () => {
    queued = false;
    const top = end.getBoundingClientRect().top;
    // on a short page the button would only flash by, so it is left out
    const short = top + window.scrollY - window.innerHeight < 720;
    document.body.classList.toggle('is-at-footer', short || top < window.innerHeight);
    document.body.classList.toggle('is-nav-away', top < 80 && window.scrollY > 36); // the panel has reached the menu bar
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  check();
})();
