(() => {
  'use strict';

  // Unified Voice Detail (shown for every Voice card clicked)
  const UNIFIED_VOICE = { badge: 'VOICE' };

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

  let cmsVoiceOverride = null;

  const renderVoice = () => {
    const ui = UI_STRINGS[currentLang] || UI_STRINGS.ja;
    const params = new URLSearchParams(window.location.search);
    const cmsId = params.get('cms') || '';
    const id = params.get('id') || cmsId.replace(/^voice-/, '');
    const voice = cmsVoiceOverride || (window.VOICE_DATA || {})[id] || (window.VOICE_DATA || {}).tmcl;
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

  const translatedLangs = {};
  const splitParas = (html) =>
    String(html || '')
      .replace(/<\/p>\s*<p>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

  const ensureVoiceTranslation = (lang) => {
    const cid = new URLSearchParams(window.location.search).get('cms');
    if (!cid || !cmsVoiceOverride || (lang !== 'en' && lang !== 'th')) return;
    if (translatedLangs[lang]) return;
    const t = cmsVoiceOverride[lang];
    if (t && t.title && t.title !== cmsVoiceOverride.ja.title) {
      translatedLangs[lang] = true;
      return;
    }
    translatedLangs[lang] = true;
    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: cid, lang }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.ok && res.i18n) {
          cmsVoiceOverride[lang] = {
            ...cmsVoiceOverride[lang],
            title: res.i18n.title || cmsVoiceOverride.ja.title,
            company: res.i18n.subtitle || cmsVoiceOverride[lang].company || cmsVoiceOverride.ja.company,
            paragraphs: res.i18n.body ? splitParas(res.i18n.body) : cmsVoiceOverride[lang].paragraphs,
          };
          if (currentLang === lang) renderVoice();
        }
      })
      .catch(() => { translatedLangs[lang] = false; });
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
      ensureVoiceTranslation(currentLang);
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

  const cmsId = new URLSearchParams(window.location.search).get('cms');
  if (cmsId) {
    fetch('/api/items?type=voice', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rows = Array.isArray(data?.items) ? data.items : [];
        const found = rows.find((r) => r.id === cmsId);
        if (!found) return;
        let extra = {};
        try { extra = JSON.parse(found.extra_json || '{}'); } catch (_) {}
        const i18n = extra.i18n || {};
        const slug = cmsId.replace(/^voice-/, '');
        const fbAll = (window.VOICE_DATA || {})[slug] || {};
        const fallback = fbAll.ja || {};
        const paras = found.body ? splitParas(found.body) : (fallback.paragraphs || []);
        const jaContent = {
          title: found.title || fallback.title || '',
          company: found.subtitle || fallback.company || '',
          location: extra.location || fallback.location || '',
          business: extra.services || fallback.business || '',
          paragraphs: paras,
        };
        const buildLang = (l) => ({
          title: i18n[l]?.title || fbAll[l]?.title || jaContent.title,
          company: i18n[l]?.subtitle || fbAll[l]?.company || jaContent.company,
          location: fbAll[l]?.location || jaContent.location,
          business: fbAll[l]?.business || jaContent.business,
          paragraphs: i18n[l]?.body ? splitParas(i18n[l].body) : (fbAll[l]?.paragraphs || jaContent.paragraphs),
        });
        cmsVoiceOverride = {
          image: found.image_url || '',
          ja: jaContent,
          en: buildLang('en'),
          th: buildLang('th'),
        };
        renderVoice();
        ensureVoiceTranslation(currentLang);
      })
      .catch(() => {});
  }
})();
