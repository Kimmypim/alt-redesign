(() => {
  'use strict';

  // ?id= picks the article from js/news-data.js
  const ALL = window.ALT_NEWS || [];
  const wanted = new URLSearchParams(location.search).get('id');
  const NEWS = ALL.find((n) => n.id === wanted) || ALL[0];

  const EVENT_INFO = {
    '20260604': { date: { ja: '2026年6月26日', en: 'June 26, 2026', th: '26 มิถุนายน 2026' } },
  };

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
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
    },
    th: {
      nav_tagline: 'โตเกียว × กรุงเทพฯ พาร์ทเนอร์ออกแบบธุรกิจไทย–ญี่ปุ่น',
      nav_about: 'เกี่ยวกับเรา',
      nav_company: 'ข้อมูลบริษัท',
      nav_message: 'สารจากผู้บริหาร',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'ความคิดเห็นจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI_STRINGS[saved]) currentLang = saved;
  } catch (_) {}

  const renderNews = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const t = NEWS[currentLang] || NEWS.ja;

    document.documentElement.lang = currentLang;
    document.title = `${t.title} | NEWS | ALT Design Office`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    const bcEl = document.getElementById('ndBreadcrumbTitle');
    if (bcEl) bcEl.textContent = t.title;
    const catEl = document.getElementById('ndCategory');
    if (catEl) catEl.textContent = (({ NEWS: { ja: 'ニュース', en: 'NEWS', th: 'ข่าวสาร' }, SEMINAR: { ja: 'セミナー', en: 'SEMINAR', th: 'สัมมนา' }, MEDIA: { ja: 'メディア', en: 'MEDIA', th: 'สื่อ' } })[NEWS.category] || {})[currentLang] || NEWS.category;
    const dateEl = document.getElementById('ndDate');
    if (dateEl) {
      dateEl.textContent = NEWS.date;
      dateEl.setAttribute('datetime', NEWS.date.replace(/\./g, '-'));
    }
    const titleEl = document.getElementById('ndTitle');
    if (titleEl) titleEl.textContent = t.title;
    // full-width opening brackets carry a blank half-em on the left: pull the title back so it lines up
    if (titleEl) titleEl.style.marginLeft = /^[【「『（〈《［]/.test(t.title) ? '-0.5em' : '';

    const pWrap = document.getElementById('ndParagraphs');
    if (pWrap) pWrap.innerHTML = t.body;
    // this article only: body lines up with the title on the left
    const layout = document.querySelector('.art-layout');
    if (layout) layout.classList.add('is-left');

    // EVENT INFO box: only for articles listed in EVENT_INFO
    const info = EVENT_INFO[NEWS.id];
    const side = document.getElementById('ndSidebar');
    if (side) side.hidden = !info;
    if (layout) layout.classList.toggle('is-single', !info);
    if (info) document.getElementById('ndInfoDate').textContent = info.date[currentLang];

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  };

  // newer / all / older links under the article (list is newest first)
  const PAGER = {
    ja: { newer: '新しい記事', older: '前の記事', all: 'ニュース一覧へ' },
    en: { newer: 'Newer', older: 'Older', all: 'All news' },
    th: { newer: 'ข่าวที่ใหม่กว่า', older: 'ข่าวก่อนหน้า', all: 'ดูข่าวทั้งหมด' },
  };
  const renderPager = () => {
    const host = document.querySelector('.art-body-section .art-container');
    if (!host || !NEWS) return;
    let nav = document.getElementById('ndPager');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'ndPager';
      nav.className = 'nd-pager';
      host.appendChild(nav);
    }
    const s = PAGER[currentLang] || PAGER.ja;
    nav.setAttribute('aria-label', s.all);
    nav.textContent = '';
    const i = ALL.indexOf(NEWS);
    const side = (item, cls, label) => {
      const el = document.createElement(item ? 'a' : 'span');
      el.className = `nd-pager-item ${cls}`;
      if (item) {
        el.href = `news-detail.html?id=${encodeURIComponent(item.id)}`;
        const l = document.createElement('span');
        l.className = 'nd-pager-label';
        l.textContent = label;
        const d = document.createElement('time');
        d.dateTime = item.date.replace(/\./g, '-');
        d.textContent = item.date;
        l.append(' ', d);
        const t = document.createElement('span');
        t.className = 'nd-pager-title';
        t.textContent = (item[currentLang] || item.ja).title;
        el.append(l, t);
      }
      return el;
    };
    const all = document.createElement('a');
    all.className = 'nd-pager-all';
    all.href = 'news.html?tab=news';
    all.textContent = s.all;
    nav.append(side(ALL[i - 1], 'is-newer', s.newer), all, side(ALL[i + 1], 'is-older', s.older));
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI_STRINGS[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderNews();
      renderPager();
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

  // Contact CTA
  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });

  renderNews();
  renderPager();
})();
