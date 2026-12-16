const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..');

function loadWindowScript(relPath) {
  const ctx = {
    window: {},
    document: {},
    localStorage: { getItem: () => null, setItem: () => {} },
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, relPath), 'utf8'), ctx);
  return ctx.window;
}

const items = [];
const normImg = (p) => (p ? String(p).replace(/^\.\.\//, '/') : '');
const normDate = (d) => (d ? String(d).replace(/\./g, '-').slice(0, 10) : '');

// 1. News
try {
  const w = loadWindowScript('js/news-data.js');
  const raw = w.NEWS_ITEMS || w.ALT_NEWS_DATA || Object.values(w)[0] || [];
  const list = Array.isArray(raw) ? raw : Object.values(raw);
  list.forEach((n, i) => {
    const title = n.ja || (n.title && n.title.ja) || (typeof n.title === 'string' ? n.title : '');
    if (!title) return;
    items.push({
      id: `news-${n.id || i + 1}`,
      type: 'news',
      category: n.category || 'EVENT',
      title,
      subtitle: '',
      body: (n.body && n.body.ja) || (Array.isArray(n.paragraphs) ? n.paragraphs.join('\n') : ''),
      published_date: normDate(n.date),
      image_url: normImg(n.image || n.thumb || ''),
    });
  });
} catch (e) { console.error('news:', e.message); }

// 2. Blog
try {
  const w = loadWindowScript('js/blog-data.js');
  const raw = w.BLOG_ITEMS || w.ALT_BLOG_DATA || Object.values(w)[0] || [];
  const list = Array.isArray(raw) ? raw : Object.values(raw);
  list.forEach((b, i) => {
    const title = b.ja || (b.title && b.title.ja) || (typeof b.title === 'string' ? b.title : '');
    if (!title) return;
    items.push({
      id: `blog-${b.id || i + 1}`,
      type: 'blog',
      category: b.category || 'Co-Creation',
      title,
      subtitle: '',
      body: (b.excerpt && b.excerpt.ja) || (b.lead && b.lead.ja) || '',
      published_date: normDate(b.date),
      image_url: normImg(b.image || b.thumb || ''),
    });
  });
} catch (e) { console.error('blog:', e.message); }

// 3. Works
try {
  const w = loadWindowScript('js/work-data.js');
  const raw = w.WORK_ITEMS || w.ALT_WORK_DATA || w.WORKS_DATA || Object.values(w)[0] || [];
  const list = Array.isArray(raw) ? raw : Object.entries(raw).map(([id, v]) => ({ id, ...v }));
  list.forEach((wk, i) => {
    const title = (wk.title && wk.title.ja) || wk.ja || (typeof wk.title === 'string' ? wk.title : '');
    if (!title) return;
    items.push({
      id: `work-${wk.id || i + 1}`,
      type: 'work',
      category: (Array.isArray(wk.cats) ? wk.cats[0] : wk.cat || wk.category) || 'website',
      title,
      subtitle: wk.client || '',
      body: (wk.summary && wk.summary.ja) || (wk.lead && wk.lead.ja) || '',
      published_date: '',
      image_url: normImg(wk.image || wk.heroImage || ''),
    });
  });
} catch (e) { console.error('work:', e.message); }

// 4. Voice
try {
  const w = loadWindowScript('js/voice-data.js');
  const raw = w.VOICE_ITEMS || w.ALT_VOICE_DATA || w.VOICE_STORIES || Object.values(w)[0] || [];
  const list = Array.isArray(raw) ? raw : Object.entries(raw).map(([id, v]) => ({ id, ...v }));
  list.forEach((v, i) => {
    const title = (v.headline && v.headline.ja) || (v.title && v.title.ja) || (typeof v.quote === 'string' ? v.quote : '');
    if (!title) return;
    items.push({
      id: `voice-${v.id || i + 1}`,
      type: 'voice',
      category: v.cat || v.category || 'web',
      title,
      subtitle: v.company || v.client || '',
      body: (v.body && v.body.ja) || (v.summary && v.summary.ja) || '',
      published_date: '',
      image_url: normImg(v.image || v.face || v.photo || ''),
    });
  });
} catch (e) { console.error('voice:', e.message); }

// 5. Members
try {
  const src = fs.readFileSync(path.join(root, 'js/members.js'), 'utf8');
  const m = src.match(/const ROSTER = (\{[\s\S]*?\n  \});/);
  if (m) {
    const roster = vm.runInNewContext(`(${m[1]})`);
    Object.entries(roster).forEach(([group, list]) => {
      list.forEach((mb, i) => {
        const title = (mb.name && mb.name.ja) || '';
        if (!title) return;
        items.push({
          id: `member-${mb.id || `${group}-${i + 1}`}`,
          type: 'member',
          category: group,
          title,
          subtitle: (mb.role && mb.role.ja) || '',
          body: (mb.bio && mb.bio.ja) || '',
          published_date: '',
          image_url: normImg(mb.photo || ''),
        });
      });
    });
  }
} catch (e) { console.error('members:', e.message); }

const esc = (s) => String(s || '').replace(/'/g, "''");
const sqlLines = [
  '-- Auto-generated seed of existing ALT Design Office website content',
  ...items.map((x, idx) =>
    `INSERT OR IGNORE INTO cms_items (id, type, category, title, subtitle, body, published_date, image_url, sort_order) VALUES ('${esc(x.id)}', '${esc(x.type)}', '${esc(x.category)}', '${esc(x.title)}', '${esc(x.subtitle)}', '${esc(x.body)}', '${esc(x.published_date)}', '${esc(x.image_url)}', ${idx + 1});`
  ),
];

fs.writeFileSync(path.join(root, 'db/seed.sql'), sqlLines.join('\n') + '\n', 'utf8');
fs.writeFileSync(path.join(root, 'admin/seed-preview.json'), JSON.stringify(items, null, 2), 'utf8');

const counts = items.reduce((a, b) => { a[b.type] = (a[b.type] || 0) + 1; return a; }, {});
console.log('Extracted total:', items.length, counts);
