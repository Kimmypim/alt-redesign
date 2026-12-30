(() => {
  'use strict';

  // news content comes from js/news-data.js; th is our translation
  const NEWS_ITEMS = (window.ALT_NEWS || []).map((n) => ({
    id: n.id, category: n.category, date: n.date, href: `news-detail.html?id=${encodeURIComponent(n.id)}`,
    ja: n.ja.card, en: n.en.card, th: n.th.card,
  }));

  // blog content comes from js/blog-data.js
  const BLOG_CATS = {
    COLUMN: { ja: 'コラム', en: 'Perspectives', th: 'คอลัมน์' },
    CONFERENCE: { ja: '学会発表', en: 'Conference papers', th: 'งานนำเสนอวิชาการ' },
  };
  // summary on the cards = first real paragraph of the article itself
  const leadText = (html) => {
    const doc = new DOMParser().parseFromString(String(html || '').replace(/<br\s*\/?>/gi, ' '), 'text/html');
    const texts = [...doc.querySelectorAll('p')].map((p) => p.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
    return texts.find((s) => s.length > 40) || texts[0] || '';
  };
  const BLOG_ITEMS = (window.ALT_BLOG || []).map((p) => ({
    id: p.id, category: p.category, tagLabel: BLOG_CATS[p.category], date: p.date, image: p.image,
    href: `blog.html?id=${encodeURIComponent(p.id)}`,
    ja: p.ja.card, en: p.en.card, th: p.th.card,
    lead: { ja: leadText(p.ja.body), en: leadText(p.en.body), th: leadText(p.th.body) },
  }));

  const VOICE_ITEMS = [
    {
      id: 'jetro',
      category: 'market',
      company: 'JETRO BANGKOK',
      image: '../assets/images/voice-1.jpg',
      href: 'voice-detail.html?id=jetro',
      ja: {
        title: '「企画・集客から11社ピッチ・商談フォローまで一貫して完遂」',
        excerpt: '2026年「タイ製造業DX・AI」全3回シリーズにて、Glowfish Sathornでの現地開催、日本企業11社のピッチ運営、アウトリーチ・マッチングから事後フォローまで現場主導で支援いただきました。',
        credit: 'JETRO Bangkok / Manufacturing DX & AI 2026 プロジェクト',
      },
      en: {
        title: '“End-to-end delivery from planning & 11-company pitch to post-event follow-up”',
        excerpt: 'Across the 3-volume 2026 Thailand Manufacturing DX & AI series at Glowfish Sathorn, ALT led local operations, 11 Japanese pitches, outreach, matching, and follow-up.',
        credit: 'JETRO Bangkok / Manufacturing DX & AI 2026 Project',
      },
      th: {
        title: '“ดูแลครบวงจรตั้งแต่การวางแผน เวที Pitch 11 บริษัท จนถึงติดตามผลการเจรจา”',
        excerpt: 'ในซีรีส์ Thailand Manufacturing DX & AI 2026 ทั้ง 3 ครั้ง ณ Glowfish Sathorn ทีม ALT ดูแลงานหน้างาน การประสานงาน จับคู่ธุรกิจ และติดตามผลอย่างใกล้ชิด',
        credit: 'JETRO Bangkok / โครงการ Manufacturing DX & AI 2026',
      },
    },
    {
      id: 'pavilion',
      category: 'event',
      company: 'JAPAN PAVILION',
      image: '../assets/images/voice-2.jpg',
      href: 'voice-detail.html?id=pavilion',
      ja: {
        title: '「パビリオン設計・施工からSushi Pitch・商談創出まで一気通貫」',
        excerpt: 'Techsauce Global Summit 2025（13社）やAsia Sustainable Energy Week 2025（9社）にて、展示コンセプト設計・施工管理・出展社サポート・ビジネスマッチングを高品質に統括してくれました。',
        credit: '東京都・福岡市・JETRO連携 / Japan Pavilion 出展プロジェクト',
      },
      en: {
        title: '“Seamless execution from Japan Pavilion build to Sushi Pitch & B2B deals”',
        excerpt: 'For Techsauce Global Summit 2025 (13 startups) and ASEW 2025 (9 exhibitors), ALT unified pavilion concept, build supervision, exhibitor support, and matching.',
        credit: 'Tokyo / Fukuoka / JETRO — Japan Pavilion Projects',
      },
      th: {
        title: '“บริหารครบตั้งแต่การออกแบบก่อสร้าง Pavilion จนถึง Sushi Pitch และจับคู่ธุรกิจ”',
        excerpt: 'ในงาน Techsauce Global Summit 2025 (13 บริษัท) และ ASEW 2025 (9 บริษัท) ทีม ALT คุมคุณภาพตั้งแต่แนวคิดบูธ การก่อสร้าง และการจับคู่ธุรกิจได้ยอดเยี่ยม',
        credit: 'ความร่วมมือโตเกียว・ฟุกุโอกะ・JETRO / Japan Pavilion',
      },
    },
    {
      id: 'tech',
      category: 'web',
      company: 'TECH & B2B',
      image: '../assets/images/voice-3.jpg',
      href: 'voice-detail.html?id=tech',
      ja: {
        title: '「タイ市場に根ざしたローカライズと継続的なB2B開拓を実現」',
        excerpt: 'Sansan Global、Zeroboard、Studistをはじめとする日系テクノロジー・サービス企業や金融機関のタイ展開において、市場理解・Webコミュニケーション・現地パートナー接続を統合的に推進しています。',
        credit: '日系テクノロジー・エンタープライズ企業 / タイ現地法人チーム',
      },
      en: {
        title: '“Localized digital communication and sustained B2B expansion in Thailand”',
        excerpt: 'Supporting leading Japanese technology and enterprise teams with deep market insight, localized web platforms, and ongoing local partner introductions.',
        credit: 'Japanese Technology & Enterprise Clients / Thailand',
      },
      th: {
        title: '“ยกระดับโลคัลไลเซชันและการขยายตลาด B2B ในไทยอย่างต่อเนื่อง”',
        excerpt: 'สนับสนุนองค์กรเทคโนโลยีชั้นนำจากญี่ปุ่นในการสื่อสารดิจิทัล ปรับเนื้อหาให้เข้ากับตลาดไทย และเชื่อมโยงพันธมิตรในพื้นที่อย่างเป็นระบบ',
        credit: 'องค์กรเทคโนโลยีและธุรกิจจากญี่ปุ่น / ทีมประจำประเทศไทย',
      },
    },
    {
      id: 'sansan',
      category: 'web',
      company: 'SANSAN GLOBAL PTE. LTD.',
      image: '../assets/images/service-web.jpg',
      href: 'voice-detail.html?id=sansan',
      ja: {
        title: '「海外ビジネス戦略LPの設計から多言語展開までスピード感高く実装」',
        excerpt: 'タイ市場の意思決定者に刺さる訴求構成の整理から、日・英・タイ語のLPデザインと実装、公開後の改善提案まで一貫して伴走いただきました。',
        credit: 'Sansan Global / 海外ビジネス戦略プロジェクト',
      },
      en: {
        title: '“Fast, strategic execution from overseas LP architecture to multilingual launch”',
        excerpt: 'From framing value propositions for Thai decision-makers to trilingual LP design, build, and post-launch optimization.',
        credit: 'Sansan Global / Overseas Strategy Project',
      },
      th: {
        title: '“วางโครงสร้างและพัฒนาแคมเปญ LP หลายภาษาได้อย่างรวดเร็วและตรงจุด”',
        excerpt: 'ดูแลตั้งแต่การวางเนื้อหาให้โดนใจผู้บริหารในไทย ออกแบบและพัฒนาหน้า LP 3 ภาษา จนถึงการปรับปรุงผลลัพธ์หลังเปิดใช้งาน',
        credit: 'Sansan Global / โครงการกลยุทธ์ตลาดต่างประเทศ',
      },
    },
    {
      id: 'sync',
      category: 'event',
      company: 'FOURDIGIT (THAILAND)',
      image: '../assets/images/works-stage.jpg',
      href: 'voice-detail.html?id=sync',
      ja: {
        title: '「日タイ共創イベントでの空間設計とバイリンガル進行力に高い信頼」',
        excerpt: 'SYNC Design & Innovation at SITE 2026にて、日タイのビジネス・デザインリーダーが集う場づくりと現地運営・パートナー調整を的確に支えていただきました。',
        credit: 'FOURDIGIT (Thailand) / SYNC 2026 共創プロジェクト',
      },
      en: {
        title: '“Trusted spatial direction and bilingual facilitation for cross-border co-creation”',
        excerpt: 'Supported SYNC Design & Innovation at SITE 2026 with seamless local coordination, executive networking, and bilingual operations.',
        credit: 'FOURDIGIT (Thailand) / SYNC 2026 Co-Creation',
      },
      th: {
        title: '“มั่นใจในการออกแบบพื้นที่และการประสานงานสองภาษาสำหรับงาน Co-Creation”',
        excerpt: 'ร่วมผลักดันงาน SYNC Design & Innovation at SITE 2026 ด้วยการบริหารหน้างานและการเชื่อมโยงผู้นำธุรกิจไทย–ญี่ปุ่นอย่างมืออาชีพ',
        credit: 'FOURDIGIT (Thailand) / โครงการ SYNC 2026',
      },
    },
    {
      id: 'fukuoka',
      category: 'market',
      company: 'MUNICIPAL & ECOSYSTEM',
      image: '../assets/images/bangkok-skyline.jpg',
      href: 'voice-detail.html?id=fukuoka',
      ja: {
        title: '「現地エコシステムへの確かなネットワークと視察ツアー運営力」',
        excerpt: 'スタートアップ視察団向けのバンコク企業・大学・公的機関訪問およびピッチ交流会を、TAT正式ライセンスのもと安全かつ実りあるプログラムとして完遂いただきました。',
        credit: '自治体・スタートアップ支援機関 / Bangkok Innovation Tour',
      },
      en: {
        title: '“Trusted local ecosystem access and seamless corporate tour execution”',
        excerpt: 'Operated a high-impact Bangkok startup delegation tour visiting Thai corporates, universities, and agencies under ALT’s official TAT license.',
        credit: 'Municipal & Startup Partners / Bangkok Innovation Tour',
      },
      th: {
        title: '“เครือข่ายระบบนิเวศนวัตกรรมที่แข็งแกร่งและการจัดคณะดูงานที่ราบรื่น”',
        excerpt: 'วางแผนและนำคณะสตาร์ทอัพเยี่ยมชมองค์กร มหาวิทยาลัย และหน่วยงานรัฐในกรุงเทพฯ ภายใต้ใบอนุญาต ททท. อย่างปลอดภัยและได้ผลลัพธ์จริง',
        credit: 'หน่วยงานภาครัฐและพันธมิตรสตาร์ทอัพ / Bangkok Innovation Tour',
      },
    },
  ];

  const TAB_FILTERS = {
    news: [
      { id: 'all', ja: 'すべて', en: 'All', th: 'ทั้งหมด' },
      { id: 'EVENT', ja: 'EVENT', en: 'EVENT', th: 'EVENT' },
      { id: 'WORKS', ja: 'WORKS', en: 'WORKS', th: 'WORKS' },
      { id: 'CO-CREATION', ja: 'CO-CREATION', en: 'CO-CREATION', th: 'CO-CREATION' },
      { id: 'RESEARCH', ja: 'RESEARCH', en: 'RESEARCH', th: 'RESEARCH' },
      { id: 'MEDIA', ja: 'MEDIA', en: 'MEDIA', th: 'MEDIA' },
      { id: 'COMPANY', ja: 'COMPANY', en: 'COMPANY', th: 'COMPANY' },
    ],
    blog: [
      { id: 'all', ja: 'すべての記事', en: 'All articles', th: 'บทความทั้งหมด' },
      { id: 'COLUMN', ja: 'コラム', en: 'Perspectives', th: 'คอลัมน์' },
      { id: 'CONFERENCE', ja: '学会発表', en: 'Conference papers', th: 'งานนำเสนอวิชาการ' },
    ],
    voice: [
      { id: 'all', ja: 'すべて', en: 'All', th: 'ทั้งหมด' },
      { id: 'market', ja: 'タイ進出', en: 'Entering Thailand', th: 'การเข้าตลาดไทย' },
      { id: 'event', ja: '展示会・イベント', en: 'Exhibitions and events', th: 'งานแสดงสินค้าและกิจกรรม' },
      { id: 'web', ja: 'Web・システム', en: 'Web & software', th: 'เว็บไซต์และระบบ' },
    ],
  };

  const LEAD = {
    news: { ja: 'セミナーや展示会の開催情報、プロジェクトの報告、研究発表、メディア掲載をお知らせします。', en: 'News about ALT’s projects, upcoming events, research presentations and press coverage.', th: 'ติดตามข่าวโครงการ งานสัมมนาและนิทรรศการ การนำเสนอผลงานวิจัย และข่าวของ ALT ในสื่อต่าง ๆ' },
    blog: { ja: '展示ブースで来場者が足を止める場所や、Webサイトで予約をためらう理由。デザインや調査の仕事を通じて、メンバーが気づいたことを綴ります。', en: 'Where do people pause at an exhibition stand? What makes them hesitate before booking online? Our team shares observations from design and research projects.', th: 'คนหยุดดูตรงไหนในบูธ อะไรทำให้คนลังเลก่อนกดจองบนเว็บ ทีมงานเขียนถึงสิ่งที่สังเกตได้ระหว่างทำงานออกแบบและลงพื้นที่วิจัย' },
  };
  // browser title and search description, one set for each tab
  const PAGE_TITLE = {
    news: { ja: 'お知らせ｜オルトデザインオフィス', en: 'News & Events | ALT Design Office', th: 'ข่าวสารและกิจกรรมของ ALT' },
    blog: { ja: 'オルトのブログ｜デザインとリサーチ', en: 'Design & Research | ALT Blog', th: 'บล็อก ALT ว่าด้วยงานออกแบบและวิจัย' },
  };
  const PAGE_DESC = {
    news: { ja: 'オルトデザインオフィスが日本とタイで関わる展示会やセミナーの開催情報、プロジェクトの報告、研究発表、メディア掲載を紹介します。', en: 'Follow ALT’s work in Japan and Thailand through event announcements, project updates, research presentations and media coverage.', th: 'ติดตามข่าวงานแสดงสินค้าและสัมมนาในไทยและญี่ปุ่นที่ ALT มีส่วนร่วม พร้อมรายงานโครงการ การนำเสนอผลงานวิจัย และข่าวในสื่อต่าง ๆ' },
    blog: { ja: 'Webサイトや展示ブースの設計、タイでのフィールドワークなど、オルトのメンバーが実際のプロジェクトや研究で試したことを紹介します。', en: 'ALT’s designers and researchers share observations from website projects, exhibition design and fieldwork in Thailand.', th: 'ทีมออกแบบและนักวิจัยของ ALT เล่าถึงสิ่งที่ได้ลองทำจากการออกแบบเว็บไซต์ บูทนิทรรศการ และการลงพื้นที่วิจัยในไทย' },
  };

  const UI = {
    ja: {
      nav_tagline: '日本とタイでビジネスをデザインする',
      nav_about: 'オルトについて',
      nav_company: '会社概要',
      nav_message: '代表メッセージ',
      nav_service: 'サービス',
      nav_process: '作業の流れ',
      nav_works: '実績',
      nav_voice: 'お客様の声',
      nav_members: 'メンバー',
      nav_policy: 'ポリシー',
      nav_contact: 'お問い合わせ',
      page_sub: 'お知らせ',
      blog_sub: 'オルトのブログ',
      type_label: 'Contentsの3構成：',
      tab_news: 'お知らせ News',
      tab_blog: 'コラム・ブログ Blog',
      tab_voice: 'お客様の声 Voice',
      all_years: 'すべての年',
      year_label: '年で絞り込む',
      read_article: '記事を読む',
      empty: '該当する記事が見つかりませんでした。フィルターを切り替えてご覧ください。',
      contact_cta: '初回の無料相談を申し込む',
      pf_media: 'タイ進出・現地ビジネスの最新情報を発信',
      pf_doc: '会社案内をダウンロード（PDF）',
      pf_recruit: '採用・インターンの問い合わせ',
      modal_title: 'お問い合わせ・無料相談',
      modal_desc: 'タイ進出・展示会・Web制作など、お気軽にご相談ください。1営業日以内に担当者よりご連絡いたします。',
      modal_submit: '送信する →',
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
      nav_members: 'Our team',
      nav_policy: 'Policy',
      nav_contact: 'Contact',
      page_sub: 'News',
      blog_sub: 'ALT blog',
      type_label: '3 Content Pillars:',
      tab_news: 'News',
      tab_blog: 'Blog & Insights',
      tab_voice: 'Client Voice',
      all_years: 'All years',
      year_label: 'Filter by year',
      read_article: 'Read Article',
      empty: 'No matching articles found. Try switching the filter above.',
      contact_cta: 'Request a free consultation',
      pf_media: 'Latest insights on Thailand market entry & local business',
      pf_doc: 'Download our profile (PDF)',
      pf_recruit: 'Ask about jobs and internships',
      modal_title: 'Contact & Free Consultation',
      modal_desc: 'Reach out for Thailand market entry, exhibitions, UX design, or AI development. We reply within 1 business day.',
      modal_submit: 'Send Message →',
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
      nav_members: 'ทีมงาน',
      nav_policy: 'นโยบาย',
      nav_contact: 'ติดต่อเรา',
      page_sub: 'ข่าวสาร',
      blog_sub: 'บล็อกของ ALT',
      type_label: 'หมวดหมู่เนื้อหา:',
      tab_news: 'ข่าวสาร News',
      tab_blog: 'บทความ Blog',
      tab_voice: 'ความคิดเห็นจากลูกค้า Voice',
      all_years: 'ทุกปี',
      year_label: 'กรองตามปี',
      read_article: 'อ่านบทความ',
      empty: 'ไม่พบบทความในหมวดหมู่นี้ กรุณาลองเลือกตัวกรองอื่น',
      contact_cta: 'นัดปรึกษาครั้งแรกฟรี',
      pf_media: 'อัปเดตข่าวสารและอินไซต์ธุรกิจไทย–ญี่ปุ่นล่าสุด',
      pf_doc: 'ดาวน์โหลดเอกสารแนะนำบริษัท (PDF)',
      pf_recruit: 'สอบถามเรื่องงานและฝึกงาน',
      modal_title: 'ติดต่อสอบถาม / ปรึกษาฟรี',
      modal_desc: 'สอบถามเรื่องการขยายตลาดไทย งานแสดงสินค้า เว็บไซต์ หรือระบบ AI ทีมงานติดต่อกลับภายใน 1 วันทำการ',
      modal_submit: 'ส่งข้อความ →',
    },
  };

  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get('tab');

  let currentLang = 'ja';
  try {
    const saved = localStorage.getItem('alt_lang');
    if (saved && UI[saved]) currentLang = saved;
  } catch (_) {}

  let activeType = ['news', 'blog', 'voice'].includes(initialTab) ? initialTab : 'news';
  let activeCat = 'all';
  let activeYear = 'all'; // news only
  let currentPage = 1;
  const place = window.altPlace;
  const back = place && place.saved();
  if (back && back.type) {
    activeType = back.type;
    activeCat = (TAB_FILTERS[activeType] || []).some((f) => f.id === back.cat) ? back.cat : 'all';
    activeYear = back.year || 'all';
    currentPage = back.page || 1;
  }

  const filterRowEl = document.getElementById('ncFilterRow');
  const heroFiltersEl = document.getElementById('ncHeroFilters');
  const featuredSectionEl = document.getElementById('ncFeaturedSection');
  const featuredImg = document.getElementById('ncFeaturedImg');
  const featuredTitle = document.getElementById('ncFeaturedTitle');
  const featuredDate = document.getElementById('ncFeaturedDate');
  const featuredCat = document.getElementById('ncFeaturedCat');
  const featuredBtn = document.getElementById('ncFeaturedBtn');
  const gridEl = document.getElementById('ncGrid');
  const paginationEl = document.getElementById('ncPagination');

  const splitDate = (dateStr) => {
    const parts = String(dateStr || '').split('.');
    if (parts.length === 3) {
      return { day: parts[2], ym: `${parts[0]}.${parts[1]}` };
    }
    return { day: '--', ym: dateStr || '' };
  };

  const renderFilters = () => {
    const targetEl = (activeType === 'news' || activeType === 'blog') ? heroFiltersEl : filterRowEl;
    if (!targetEl) return;
    const filters = TAB_FILTERS[activeType] || TAB_FILTERS.news;
    // same buttons as before: only switch the active one, so the colour fades like on WORKS
    const key = `${activeType}-${currentLang}`;
    if (targetEl.dataset.key === key) {
      targetEl.querySelectorAll('.nc-filter-pill').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.cat === activeCat);
        b.setAttribute('aria-pressed', String(b.dataset.cat === activeCat));
      });
      const yearEl = targetEl.querySelector('.nc-year-select');
      if (yearEl) yearEl.value = activeYear;
      return;
    }
    targetEl.dataset.key = key;
    targetEl.innerHTML = '';
    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nc-filter-pill${f.id === activeCat ? ' is-active' : ''}`;
      btn.dataset.cat = f.id;
      btn.setAttribute('aria-pressed', String(f.id === activeCat));
      btn.textContent = f[currentLang] || f.ja;
      btn.addEventListener('click', () => {
        activeCat = f.id;
        currentPage = 1;
        renderUI();
      });
      targetEl.appendChild(btn);
    });
    if (activeType === 'news') {
      const ui = UI[currentLang] || UI.ja;
      const years = [...new Set(NEWS_ITEMS.map((n) => n.date.slice(0, 4)))].sort().reverse();
      const wrap = document.createElement('label');
      wrap.className = 'nc-year';
      const select = document.createElement('select');
      select.className = 'nc-year-select';
      select.setAttribute('aria-label', ui.year_label);
      select.append(new Option(ui.all_years, 'all'), ...years.map((y) => new Option(y, y)));
      select.value = activeYear;
      select.addEventListener('change', () => {
        activeYear = select.value;
        currentPage = 1;
        renderUI();
      });
      wrap.appendChild(select);
      targetEl.appendChild(wrap);
    }
  };

  const renderUI = () => {
    const ui = UI[currentLang] || UI.ja;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ui[key]) return;
      if (el.classList.contains('js-open-contact') && el.querySelector('span')) {
        el.querySelector('span').textContent = ui[key];
      } else {
        el.textContent = ui[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    document.querySelectorAll('.nc-type-tab').forEach((tab) => {
      const isAct = tab.dataset.type === activeType;
      tab.classList.toggle('is-active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });

    // Keep Navbar active state synced with active tab (News / Blog / Voice)
    const navNews = document.querySelector('.hv2-main-nav a[data-i18n="nav_news"]');
    const navBlog = document.querySelector('.hv2-main-nav a[data-i18n="nav_blog"]');
    const navVoice = document.querySelector('.hv2-main-nav a[data-i18n="nav_voice"]');
    if (navNews) navNews.classList.toggle('is-current', activeType === 'news');
    if (navBlog) navBlog.classList.toggle('is-current', activeType === 'blog');
    if (navVoice) navVoice.classList.toggle('is-current', activeType === 'voice');
    [[navNews, 'news'], [navBlog, 'blog'], [navVoice, 'voice']].forEach(([a, type]) => {
      if (!a) return;
      if (activeType === type) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    // Sync News / Blog / Voice modes (all use light top hero)
    const isNewsMode = activeType === 'news';
    const isBlogMode = activeType === 'blog';
    document.body.classList.toggle('is-news-mode', isNewsMode);
    document.body.classList.toggle('is-blog-mode', isBlogMode);
    const siteHeader = document.getElementById('siteHeader');
    if (siteHeader) {
      siteHeader.classList.add('is-light-top');
    }

    // Sync hero heading, subtitle & breadcrumb per active tab
    const heroTitleEl = document.getElementById('ncHeroTitle');
    const heroSubEl = document.querySelector('.nc-subtitle');
    const bcCurrentEl = document.getElementById('ncBreadcrumbCurrent');
    const countEl = document.getElementById('ncCount');
    if (heroTitleEl) {
      if (isBlogMode) {
        heroTitleEl.textContent = 'BLOG';
      } else if (activeType === 'voice') {
        heroTitleEl.innerHTML = 'CLIENT <span class="is-yellow">VOICE</span>';
      } else {
        heroTitleEl.innerHTML = 'NEWS &amp; CONTENTS';
      }
    }
    if (heroSubEl) {
      heroSubEl.textContent = isBlogMode ? (ui.blog_sub || 'コラム・ブログ') : ui.page_sub;
    }
    const pageKey = isBlogMode ? 'blog' : 'news';
    const leadEl = document.getElementById('ncLead');
    if (leadEl) leadEl.textContent = LEAD[pageKey][currentLang];
    document.title = PAGE_TITLE[pageKey][currentLang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', PAGE_DESC[pageKey][currentLang]);
    if (bcCurrentEl) {
      bcCurrentEl.textContent = isBlogMode ? 'BLOG' : activeType === 'voice' ? 'VOICE' : 'CONTENTS';
    }

    renderFilters();

    // Choose dataset per active tab
    const sourceList =
      activeType === 'blog' ? BLOG_ITEMS : activeType === 'voice' ? VOICE_ITEMS : NEWS_ITEMS;
    const filtered = sourceList.filter(
      (item) => (activeCat === 'all' || item.category === activeCat)
        && (!isNewsMode || activeYear === 'all' || item.date.startsWith(activeYear))
    );

    if (countEl) {
      const unit = activeType === 'blog' ? 'ARTICLES' : activeType === 'voice' ? 'STORIES' : 'NEWS';
      countEl.textContent = `${String(filtered.length).padStart(2, '0')} ${unit}`;
    }

    const perPage = isBlogMode || isNewsMode ? 10 : 9; // blog: 1 large card + 9
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = 1;
    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    const NEWS_FALLBACK_IMGS = [
      '../assets/images/about-expo.jpg',
      '../assets/images/works-stage.jpg',
      '../assets/images/about-japan-pavilion.jpg',
      '../assets/images/service-group.jpg',
      '../assets/images/tokyo-skyline.jpg',
      '../assets/images/blog-1.jpg',
    ];

    // News uses 2-column editorial date-list; Blog & Voice use 3-column Works-style card grid
    gridEl.className = isNewsMode ? 'nc-news-editorial-grid' : 'nc-cards-grid-3';
    gridEl.innerHTML = '';

    if (!pageItems.length) {
      if (place) {
        gridEl.appendChild(place.emptyBox(() => {
          activeCat = 'all'; activeYear = 'all'; currentPage = 1;
          renderUI();
        }));
      } else gridEl.innerHTML = `<div class="nc-empty">${ui.empty}</div>`;
    } else if (isNewsMode) {
      pageItems.forEach((item, idx) => {
        const title = item[currentLang] || item.ja;
        const { day, ym } = splitDate(item.date);
        // year heading whenever the year changes
        const year = item.date.slice(0, 4);
        if (idx === 0 || pageItems[idx - 1].date.slice(0, 4) !== year) {
          const head = document.createElement('h2');
          head.className = 'nc-news-year';
          head.textContent = year;
          gridEl.appendChild(head);
        }
        const row = document.createElement('a');
        row.href = item.href;
        row.className = 'nc-news-row';
        row.style.animationDelay = `${idx * 80}ms`;
        row.innerHTML = `
          <div class="nc-news-date">
            <span class="nc-news-day">${day}</span>
            <span class="nc-news-ym">${ym}</span>
          </div>
          <div class="nc-news-cat-col">
            <span class="nc-news-cat">${(((TAB_FILTERS.news.find((f) => f.id === item.category)) || {})[currentLang]) || item.category}</span>
          </div>
          <h3 class="nc-news-title">${title}</h3>
        `;
        gridEl.appendChild(row);
      });
    } else if (activeType === 'voice') {
      pageItems.forEach((item, idx) => {
        const v = item[currentLang] || item.ja;
        const card = document.createElement('a');
        card.href = item.href;
        card.className = 'nc-wk-card';
        card.style.animationDelay = `${idx * 80}ms`;
        card.innerHTML = `
          <div class="nc-wk-thumb">
            <img src="${item.image}" alt="${v.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="nc-wk-body">
            <div class="nc-wk-meta">
              <span class="nc-wk-tag">${item.category}</span>
              <span class="nc-wk-sub">${item.company}</span>
            </div>
            <h3 class="nc-wk-title">${v.title}</h3>
            <div class="nc-wk-foot">
              <span class="nc-wk-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        `;
        gridEl.appendChild(card);
      });
    } else {
      const BLOG_TAG_MAP = {
        'DX & AI': { ja: 'コラム', en: 'Column', th: 'คอลัมน์' },
        'Co-Creation': { ja: '学会発表', en: 'Co-Creation', th: 'ความร่วมมือ' },
        Exhibition: { ja: 'コラム', en: 'Exhibition', th: 'นิทรรศการ' },
      };
      pageItems.forEach((item, idx) => {
        const title = item[currentLang] || item.ja;
        const imgSrc = item.image || NEWS_FALLBACK_IMGS[idx % NEWS_FALLBACK_IMGS.length];
        const tagObj = BLOG_TAG_MAP[item.category];
        const tagLabel = item.tagLabel
          ? (item.tagLabel[currentLang] || item.tagLabel.ja)
          : (tagObj ? (tagObj[currentLang] || tagObj.ja) : item.category);
        const card = document.createElement('a');
        card.href = item.href;
        const isLead = idx === 0 && currentPage === 1 && activeCat === 'all';
        card.className = `nc-blog-card${isLead ? ' is-lead' : ''}`;
        card.style.animationDelay = `${idx * 80}ms`;
        card.innerHTML = `
          <div class="nc-blog-thumb">
            <img src="${imgSrc}" alt="${title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          </div>
          <div class="nc-blog-body">
            <div class="nc-blog-meta">
              <time class="nc-blog-date" datetime="${item.date.replace(/\./g, '-')}">${item.date}</time>
              <span class="nc-blog-tag">${tagLabel}</span>
            </div>
            <h3 class="nc-blog-title">${title}</h3>
            <p class="nc-blog-lead"></p>
          </div>
        `;
        card.querySelector('.nc-blog-lead').textContent = item.lead ? (item.lead[currentLang] || item.lead.ja) : '';
        gridEl.appendChild(card);
      });
    }

    // Circular Pagination (Matches Works)
    paginationEl.innerHTML = '';
    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nc-page-btn${p === currentPage ? ' is-active' : ''}`;
      btn.textContent = String(p);
      btn.setAttribute('aria-label', `Page ${p}`);
      if (p === currentPage) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', () => {
        if (currentPage === p) return;
        currentPage = p;
        renderUI();
        const scrollTarget = isNewsMode
          ? document.querySelector('.nc-grid-section')
          : document.querySelector('.nc-filter-bar');
        scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      paginationEl.appendChild(btn);
    }

    if (totalPages > 1) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'nc-page-btn is-next';
      nextBtn.textContent = '→';
      nextBtn.setAttribute('aria-label', 'Next page');
      nextBtn.addEventListener('click', () => {
        currentPage = currentPage >= totalPages ? 1 : currentPage + 1;
        renderUI();
        const scrollTarget = isNewsMode
          ? document.querySelector('.nc-grid-section')
          : document.querySelector('.nc-filter-bar');
        scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      paginationEl.appendChild(nextBtn);
    }
  };

  // Type tab clicks (syncs URL ?tab=news|blog|voice)
  const switchTab = (nextType) => {
    activeType = ['news', 'blog', 'voice'].includes(nextType) ? nextType : 'news';
    activeCat = 'all';
    activeYear = 'all';
    currentPage = 1;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('tab', activeType);
      history.replaceState(null, '', u.toString());
    } catch (_) {}
    renderUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.nc-type-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.type || 'news'));
  });

  // Intercept Navbar News / Blog clicks while already on news.html for instant switching
  document.querySelectorAll('a[data-i18n="nav_news"], a[data-i18n="nav_blog"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute('data-i18n') === 'nav_blog' ? 'blog' : 'news';
      switchTab(targetTab);
    });
  });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (!UI[next]) return;
      currentLang = next;
      try {
        localStorage.setItem('alt_lang', currentLang);
      } catch (_) {}
      renderUI();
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

  // Contact Modal & Redirect
  const modal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeContactModal');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const resetModalBtn = document.getElementById('resetContactModal');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-contact').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'contact.html';
    });
  });
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (resetModalBtn) {
    resetModalBtn.addEventListener('click', () => {
      closeModal();
      if (contactForm) {
        contactForm.hidden = false;
        contactForm.reset();
      }
      if (formSuccess) formSuccess.hidden = true;
    });
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  renderUI();
  if (place) {
    place.track(() => ({ type: activeType, cat: activeCat, year: activeYear, page: currentPage }));
    if (back) place.scrollBack(back.y);
  }
})();
