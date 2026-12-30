/* ==========================================================================
   Lists (WORKS, VOICE, NEWS, BLOG): remember filter, page and scroll position,
   so the browser's Back button returns to the same card.
   Also the "nothing found" message with its "clear filters" button.
   Loaded before works.js / voice.js / news.js.
   ========================================================================== */
window.altPlace = (() => {
  let read = null;

  const save = () => {
    if (!read) return;
    try {
      history.replaceState({ ...(history.state || {}), altPlace: { ...read(), y: window.scrollY } }, '');
    } catch (_) { /* history not available */ }
  };

  // what was saved for this page, or null on a first visit
  const saved = () => {
    try { return (history.state && history.state.altPlace) || null; } catch (_) { return null; }
  };

  // getState returns the current filter and page
  const track = (getState) => {
    read = getState;
    let timer = 0;
    window.addEventListener('scroll', () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(save, 150);
    }, { passive: true });
    document.addEventListener('click', (e) => { if (e.target.closest('a')) save(); }, true);
    window.addEventListener('pagehide', save);
  };

  // go back to the saved position; again once pictures and fonts are in, unless the reader has moved on
  const scrollBack = (y) => {
    if (!(y > 0)) return;
    try { history.scrollRestoration = 'manual'; } catch (_) { /* older browsers */ }
    let moved = false;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
    const jump = () => { if (!moved) window.scrollTo({ top: y, behavior: 'instant' }); };
    requestAnimationFrame(jump);
    window.addEventListener('load', () => { jump(); window.setTimeout(jump, 250); });
  };

  const TEXT = {
    ja: ['該当する記事がありません。条件を変えてお試しください。', '絞り込みを解除'],
    en: ['No results. Try a different filter.', 'Clear filters'],
    th: ['ไม่พบรายการ ลองเปลี่ยนตัวกรอง', 'ล้างตัวกรอง'],
  };

  // message box for an empty list; onClear resets the filters
  const emptyBox = (onClear) => {
    const box = document.createElement('div');
    box.className = 'alt-empty';
    box.setAttribute('role', 'status');
    const p = document.createElement('p');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.addEventListener('click', onClear);
    box.append(p, btn);
    const write = () => { [p.textContent, btn.textContent] = TEXT[document.documentElement.lang] || TEXT.ja; };
    write();
    new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return box;
  };

  return { saved, track, scrollBack, emptyBox };
})();
