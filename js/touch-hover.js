/* Phones and tablets keep the last tapped element in its :hover look until the next tap.
   Without a mouse, take the :hover parts out of the stylesheets; every other selector stays. */
(() => {
  'use strict';
  if (!window.matchMedia('(hover: none)').matches) return;

  // Split "a, b:is(c, d)" at the outer commas only
  const split = (text) => {
    const parts = [''];
    let depth = 0;
    for (const ch of text) {
      if (ch === '(' || ch === '[') depth += 1;
      if (ch === ')' || ch === ']') depth -= 1;
      if (ch === ',' && !depth) parts.push('');
      else parts[parts.length - 1] += ch;
    }
    return parts.map((p) => p.trim());
  };

  // The same selector without its :hover alternatives, or '' when nothing is left
  const withoutHover = (text) => split(text).map((part) => {
    if (!part.includes(':hover')) return part;
    let out = '';
    let i = 0;
    while (i < part.length) {
      const fn = /^:(is|where|not)\(/.exec(part.slice(i));
      if (!fn) {
        if (/^:hover(?![\w-])/.test(part.slice(i))) return '';
        out += part[i];
        i += 1;
        continue;
      }
      let depth = 1;
      let end = i + fn[0].length;
      while (depth) {
        if (part[end] === '(') depth += 1;
        if (part[end] === ')') depth -= 1;
        end += 1;
      }
      const inner = part.slice(i + fn[0].length, end - 1);
      const kept = withoutHover(inner);
      if (kept) out += `:${fn[1]}(${kept})`;
      else if (fn[1] !== 'not') return '';
      i = end;
    }
    return out;
  }).filter(Boolean).join(', ');

  const clean = (owner) => {
    for (let i = owner.cssRules.length - 1; i >= 0; i -= 1) {
      const rule = owner.cssRules[i];
      if (rule.selectorText && rule.selectorText.includes(':hover')) {
        const next = withoutHover(rule.selectorText);
        if (next) rule.selectorText = next;
        else owner.deleteRule(i);
      } else if (!rule.selectorText && rule.cssRules) clean(rule);
    }
  };

  const run = () => Array.from(document.styleSheets).forEach((sheet) => {
    try { clean(sheet); } catch (_) { /* a stylesheet of another site cannot be read */ }
  });
  run();
  window.addEventListener('load', run);
})();
