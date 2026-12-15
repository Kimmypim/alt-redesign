(() => {
  'use strict';

  const SERVICES = [
    {
      id: 'consulting',
      kicker: '01 · BUSINESS CONSULTING',
      image: '../../assets/images/home-v2/153a0.jpg',
      ja: {
        title: 'ビジネスコンサルティング',
        desc: '市場調査、フィージビリティスタディ、市場参入戦略の策定、および専門家との連携調整を支援します。',
      },
      en: {
        title: 'Business Consulting',
        desc: 'Market research, feasibility studies, Thailand market entry strategy, and specialist partner coordination.',
      },
      th: {
        title: 'ที่ปรึกษาธุรกิจ',
        desc: 'วิจัยตลาด ศึกษาความเป็นไปได้ วางกลยุทธ์การเข้าสู่ตลาดไทย และประสานงานผู้เชี่ยวชาญเฉพาะทาง',
      },
    },
    {
      id: 'bd',
      kicker: '02 · BUSINESS DEVELOPMENT',
      image: '../../assets/images/home-v2/32a19.jpg',
      ja: {
        title: '事業開発・販路開拓',
        desc: '現地パートナー探索、アウトリーチ、B2B商談アレンジから継続的な市場開拓まで伴走します。',
      },
      en: {
        title: 'Business Development',
        desc: 'Local partner discovery, bilingual outreach, B2B meeting setup, and sustained market expansion.',
      },
      th: {
        title: 'พัฒนาธุรกิจและขยายช่องทางขาย',
        desc: 'ค้นหาพันธมิตรในพื้นที่ ติดต่อประสานงาน นัดหมายเจรจาธุรกิจ B2B และขยายตลาดอย่างต่อเนื่อง',
      },
    },
    {
      id: 'design',
      kicker: '03 · DESIGN & MARKETING',
      image: '../../assets/images/home-v2/def64.jpg',
      ja: {
        title: 'デザイン・マーケティング',
        desc: 'ブランド戦略、Webサイト制作、ローカライズ、リード獲得施策、コミュニケーション設計を提供します。',
      },
      en: {
        title: 'Design & Marketing',
        desc: 'Brand strategy, multilingual websites, localization, lead generation, and integrated communications.',
      },
      th: {
        title: 'ดีไซน์และการตลาด',
        desc: 'วางกลยุทธ์แบรนด์ พัฒนาเว็บไซต์หลายภาษา โลคัลไลเซชัน สร้างลีด และออกแบบการสื่อสารครบวงจร',
      },
    },
    {
      id: 'tech',
      kicker: '04 · TECHNOLOGY & AI',
      image: '../../assets/images/home-v2/a7694.jpg',
      ja: {
        title: 'テクノロジー・AI活用',
        desc: 'デジタルトランスフォーメーション（DX）、AI活用ワークフロー、業務自動化、システム構築を推進します。',
      },
      en: {
        title: 'Technology & AI',
        desc: 'Digital transformation (DX), AI-powered workflows, business automation, and custom system engineering.',
      },
      th: {
        title: 'เทคโนโลยีและ AI',
        desc: 'ขับเคลื่อน DX เวิร์กโฟลว์ AI ระบบอัตโนมัติ และการพัฒนาซอฟต์แวร์สำหรับองค์กร',
      },
    },
    {
      id: 'events',
      kicker: '05 · EVENTS & EXHIBITIONS',
      image: '../../assets/images/home-v2/f0934.jpg',
      ja: {
        title: '展示会・イベント企画運営',
        desc: 'パビリオン、カンファレンス、ビジネスミッション、イベント制作およびビジネスマッチングを統括します。',
      },
      en: {
        title: 'Events & Exhibitions',
        desc: 'Japan Pavilions, conferences, business missions, event production, and B2B matchmaking operations.',
      },
      th: {
        title: 'นิทรรศการและอีเวนต์',
        desc: 'ดูแลพาวิลเลียน งานประชุม คณะดูงานธุรกิจ การผลิตอีเวนต์ และการจับคู่ธุรกิจ B2B ครบวงจร',
      },
    },
    {
      id: 'research',
      kicker: '06 · RESEARCH & PARTNERSHIPS',
      image: '../../assets/images/home-v2/c0985.jpg',
      ja: {
        title: 'リサーチ・産官学連携',
        desc: '産業リサーチ、大学・研究機関との学術連携、イノベーションエコシステム構築を支援します。',
      },
      en: {
        title: 'Research & Partnerships',
        desc: 'Industry research, academic collaboration with universities & institutes, and innovation ecosystem building.',
      },
      th: {
        title: 'งานวิจัยและความร่วมมือพันธมิตร',
        desc: 'วิจัยอุตสาหกรรม ความร่วมมือกับมหาวิทยาลัยและสถาบันวิจัย รวมถึงการสร้างระบบนิเวศนวัตกรรม',
      },
    },
  ];

  const UI = {
    ja: {
      nav_tagline: '東京 × バンコク 日タイ事業デザイン支援',
      nav_works: '制作実績',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_voice: 'お客様の声',
      nav_news: 'ニュース',
      nav_blog: 'ブログ',
      nav_company: '会社概要',
      nav_about: '私たちについて',
      nav_message: '代表ご挨拶',
      nav_members: 'コアメンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      hero_sub: 'サービス',
      hero_lead: '6つの専門領域を統合したアプローチ。<br />タイと日本における市場理解から現地実行まで一貫してご支援します。',
      contact_cta: 'お問い合わせ・無料相談はこちら',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: 'サービス概要・支援事例資料ダウンロード',
      pf_recruit: '東京・バンコクで共に挑戦する仲間を募集中',
    },
    en: {
      nav_tagline: 'Tokyo × Bangkok Business Design Partner',
      nav_works: 'Works',
      nav_service: 'Service',
      nav_process: 'Process',
      nav_voice: 'Voice',
      nav_news: 'News',
      nav_blog: 'Blog',
      nav_company: 'Company',
      nav_about: 'About Us',
      nav_message: 'CEO Message',
      nav_members: 'Core Members',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      hero_sub: 'Our Services',
      hero_lead: 'An integrated approach across 6 specialized domains.<br />Supporting your journey from market insight to local execution in Thailand and Japan.',
      contact_cta: 'Contact Us for a Free Consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our service overview & case study deck',
      pf_recruit: 'Join our Tokyo & Bangkok cross-border team',
    },
    th: {
      nav_tagline: 'พันธมิตรธุรกิจไทย–ญี่ปุ่น กรุงเทพฯ × โตเกียว',
      nav_works: 'ผลงาน',
      nav_service: 'บริการ',
      nav_process: 'ขั้นตอนการทำงาน',
      nav_voice: 'เสียงจากลูกค้า',
      nav_news: 'ข่าวสาร',
      nav_blog: 'บล็อก',
      nav_company: 'ข้อมูลบริษัท',
      nav_about: 'เกี่ยวกับเรา',
      nav_message: 'สารจากผู้บริหาร',
      nav_members: 'ทีมงานหลัก',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      hero_sub: 'บริการของเรา',
      hero_lead: 'แนวทางบูรณาการครบ 6 ด้านความเชี่ยวชาญ<br />สนับสนุนตั้งแต่การเข้าใจตลาดจนถึงการลงมือปฏิบัติจริงทั้งในไทยและญี่ปุ่น',
      contact_cta: 'ติดต่อสอบถามและขอรับคำปรึกษาฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริการและกรณีศึกษา',
      pf_recruit: 'ร่วมงานกับทีมโตเกียวและกรุงเทพฯ ของเรา',
    },
  };

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  const render = () => {
    const ui = UI[currentLang] || UI.ja;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (ui[key]) el.textContent = ui[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (ui[key]) el.innerHTML = ui[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    const gridEl = document.getElementById('svGrid');
    if (!gridEl) return;

    gridEl.innerHTML = SERVICES.map((s, idx) => {
      const t = s[currentLang] || s.ja;
      return `
        <a href="service-detail.html?id=${s.id}" class="sv-card" style="animation-delay: ${idx * 75}ms">
          <div class="sv-media">
            <img src="${s.image}" alt="${t.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="sv-body">
            <p class="sv-kicker">${s.kicker}</p>
            <h2 class="sv-card-title">${t.title}</h2>
            <div class="sv-row">
              <p class="sv-desc">${t.desc}</p>
              <span class="sv-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </a>
      `;
    }).join('');
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      render();
    });
  });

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

  render();
})();
