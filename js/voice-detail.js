(() => {
  'use strict';

  // Unified Voice Detail (shown for every Voice card clicked)
  const UNIFIED_VOICE = { badge: 'VOICE' };

  const UI_STRINGS = {
    ja: {
      nav_tagline: '日本とタイでビジネスをデザインする',
      nav_about: 'オルトについて',
      nav_company: '会社概要',
      nav_message: '代表メッセージ',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '実績',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_members: 'メンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス・事例資料（PDF）',
      pf_recruit: '募集職種を見る',
    },
    en: {
      nav_tagline: 'Designing businesses in Japan and Thailand',
      nav_about: 'About ALT',
      nav_company: 'Company',
      nav_message: 'From our founder',
      nav_service: 'Services',
      nav_process: 'Process',
      nav_works: 'Our work',
      nav_voice: 'Client stories',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_members: 'Our team',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Services and case studies (PDF)',
      pf_recruit: 'See open positions',
    },
    th: {
      nav_tagline: 'ออกแบบธุรกิจในไทยและญี่ปุ่น',
      nav_about: 'รู้จัก ALT',
      nav_company: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้ก่อตั้ง',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_works: 'ผลงาน',
      nav_voice: 'เสียงจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_members: 'ทีมงาน',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'เอกสารบริการและผลงาน (PDF)',
      pf_recruit: 'ดูตำแหน่งที่เปิดรับ',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI_STRINGS[saved]) currentLang = saved;
  } catch (_) {}

  const renderVoice = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const id = new URLSearchParams(window.location.search).get('id');
    const voice = (window.VOICE_DATA || {})[id] || (window.VOICE_DATA || {}).tmcl;
    const t = voice[currentLang] || voice.ja;

    document.documentElement.lang = currentLang;
    document.title = `${t.company} | CLIENT VOICE | ALT Design Office`;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    const bcEl = document.getElementById('vdBreadcrumbTitle');
    if (bcEl) bcEl.textContent = t.title;

    const catEl = document.getElementById('vdCategory');
    if (catEl) catEl.textContent = UNIFIED_VOICE.badge;

    const titleEl = document.getElementById('vdTitle');
    if (titleEl) titleEl.textContent = t.title;

    const mainImg = document.getElementById('vdMainImage');
    if (mainImg) {
      mainImg.src = voice.image;
      mainImg.alt = t.company;
    }

    const pWrap = document.getElementById('vdParagraphs');
    if (pWrap) {
      pWrap.innerHTML = t.paragraphs.map((p) => `<p>${p}</p>`).join('');
    }

    const compEl = document.getElementById('vdInfoCompany');
    if (compEl) compEl.textContent = t.company;
    const locEl = document.getElementById('vdInfoLocation');
    if (locEl) locEl.textContent = t.location;
    const bizEl = document.getElementById('vdInfoBusiness');
    if (bizEl) bizEl.textContent = t.business || voice.en.business;

    // same headings as alt-design.tech
    const INFO_LABELS = {
      ja: ['会社名', '制作サイト', '所在地', '事業内容'],
      en: ['Company Name', 'Website', 'Location', 'Our Services'],
      th: ['ชื่อบริษัท', 'เว็บไซต์ผลงาน', 'ที่ตั้ง', 'ลักษณะธุรกิจ'],
    }[currentLang];
    ['vdInfoCompany', 'vdInfoLocation', 'vdInfoBusiness'].forEach((id, i) => {
      const label = document.getElementById(id)?.previousElementSibling;
      if (label) label.textContent = [INFO_LABELS[0], INFO_LABELS[2], INFO_LABELS[3]][i];
    });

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
      renderVoice();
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

  renderVoice();
})();
