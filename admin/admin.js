(() => {
  'use strict';

  const SECTION_CONFIG = {
    news: {
      label: 'ニュース',
      useDate: true,
      showSubtitle: false,
      titleLabel: 'タイトル（日本語）',
      bodyLabel: '本文・概要（日本語）',
      categories: [
        { value: 'NEWS', label: 'ニュース' },
        { value: 'SEMINAR', label: 'セミナー' },
        { value: 'MEDIA', label: 'メディア' },
      ],
    },
    blog: {
      label: 'ブログ',
      useDate: true,
      showSubtitle: false,
      titleLabel: '記事タイトル（日本語）',
      bodyLabel: 'リード文・本文（日本語）',
      categories: [
        { value: 'COLUMN', label: 'コラム' },
        { value: 'CONFERENCE', label: '学会発表' },
        { value: 'Co-Creation', label: '共創' },
        { value: 'DX & AI', label: 'DX・AI' },
        { value: 'Exhibition', label: '展示会' },
      ],
    },
    work: {
      label: '制作実績',
      useDate: false,
      showSubtitle: true,
      titleLabel: '実績タイトル（日本語）',
      subtitleLabel: 'クライアント・組織名',
      bodyLabel: 'プロジェクト概要（日本語）',
      categories: [
        { value: 'website', label: 'ウェブサイト' },
        { value: 'event', label: 'イベント' },
        { value: 'startup', label: 'スタートアップ支援' },
        { value: 'tour', label: 'ビジネスツアー' },
        { value: 'exhibition', label: '展示会' },
        { value: 'interpretation', label: '通訳' },
      ],
    },
    voice: {
      label: 'お客様の声',
      useDate: false,
      showSubtitle: true,
      titleLabel: 'カード表示用コメント（日本語）',
      subtitleLabel: '企業・組織名',
      bodyLabel: 'コメント本文（日本語）',
      categories: [
        { value: 'web', label: 'Web・デジタル' },
        { value: 'market', label: 'タイ進出支援' },
        { value: 'exhibitions', label: '展示会・イベント' },
      ],
    },
    member: {
      label: 'メンバー',
      useDate: false,
      showSubtitle: true,
      titleLabel: '氏名（日本語）',
      subtitleLabel: '役職・担当（日本語）',
      bodyLabel: 'プロフィール詳細（日本語）',
      categories: [
        { value: 'bangkok', label: 'バンコクオフィス' },
        { value: 'partners', label: '東京オフィス・パートナー' },
        { value: 'advisors', label: 'アドバイザー' },
        { value: 'strategic', label: '戦略パートナー' },
      ],
    },
    service: {
      label: 'サービス',
      useDate: false,
      showSubtitle: true,
      titleLabel: 'サービス名（日本語）',
      subtitleLabel: 'リード文・サブタイトル（日本語）',
      bodyLabel: 'サービス詳細・サポート内容（日本語）',
      categories: [
        { value: 'consulting', label: '01 ビジネスコンサルティング' },
        { value: 'bd', label: '02 事業開発・販路開拓' },
        { value: 'design', label: '03 デザイン・マーケティング' },
        { value: 'tech', label: '04 テクノロジー・AI活用' },
        { value: 'events', label: '05 展示会・イベント企画運営' },
        { value: 'research', label: '06 リサーチ・産官学連携' },
      ],
    },
  };

  let activeType = 'dashboard';
  let allItems = [];
  let cachedAnalytics = null;
  let adminLang = 'ja';
  try {
    const savedLang = localStorage.getItem('alt_admin_lang');
    if (savedLang === 'en' || savedLang === 'ja') adminLang = savedLang;
  } catch (_) {}

  const EN_MAP = {
    sections: { dashboard: 'Dashboard', news: 'News', blog: 'Blog', work: 'Works', voice: 'Voices', member: 'Members', service: 'Services' },
    dash: {
      total_views: ['累計アクセス数', 'Total Website Views'],
      all_time: ['全期間合計', 'All-time page views'],
      today_views: ['本日のアクセス', "Today's Views"],
      today_sub: ['今日 (UTC)', 'Today (UTC)'],
      total_content: ['公開コンテンツ総数', 'Total Published Content'],
      ai_quota: ['AIチャット本日枠', 'AI Chat Quota Today'],
      all_sections: ['全5カテゴリー合計', 'Across all 5 sections'],
      content_summary: ['コンテンツ別件数', 'Content Breakdown'],
      views_7d: ['アクセス推移', 'Traffic Overview'],
      top_pages: ['よく見られているページ', 'Top Visited Pages'],
    },
    titleLabel: { news: 'Title (Japanese)', blog: 'Article Title (Japanese)', work: 'Project Title (Japanese)', voice: 'Card Summary Comment (Japanese)', member: 'Name (Japanese)', service: 'Service Title (Japanese)' },
    subtitleLabel: { work: 'Client / Organization', voice: 'Company / Organization', member: 'Role / Position (Japanese)', service: 'Lead / Subtitle (Japanese)' },
    bodyLabel: { news: 'Body / Summary (Japanese)', blog: 'Lead & Body (Japanese)', work: 'Project Overview (Japanese)', voice: 'Testimonial Body (Japanese)', member: 'Profile Bio (Japanese)', service: 'Service Details (Japanese)' },
    catLabels: {
      NEWS: 'News', EVENT: 'Event', SEMINAR: 'Seminar', 'CO-CREATION': 'Co-Creation', WORKS: 'Works', MEDIA: 'Media',
      COLUMN: 'Column', CONFERENCE: 'Conference', 'Co-Creation': 'Co-Creation', 'DX & AI': 'DX & AI', Exhibition: 'Exhibition',
      website: 'Website', event: 'Event', startup: 'Startup Support', tour: 'Business Tour', sustainability: 'Sustainability', exhibition: 'Exhibition', interpretation: 'Interpretation', print: 'Print / Editorial',
      web: 'Web & Digital', market: 'Market Entry', exhibitions: 'Exhibitions & Events',
      bangkok: 'Bangkok Office', partners: 'Tokyo Office & Partners', advisors: 'Advisors', strategic: 'Strategic Partners',
      consulting: '01 Business Consulting', bd: '02 Business Development', design: '03 Design & Marketing', tech: '04 Technology & AI', events: '05 Events & Exhibitions', research: '06 Research & Partnerships',
    },
  };

  function applyAdminLang(lang) {
    adminLang = lang === 'en' ? 'en' : 'ja';
    try { localStorage.setItem('alt_admin_lang', adminLang); } catch (_) {}
    document.querySelectorAll('.admin-lang-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === adminLang);
    });
    const isEn = adminLang === 'en';
    const navHeadings = document.querySelectorAll('.cms-nav-heading');
    if (navHeadings[0]) navHeadings[0].textContent = isEn ? 'CONTENT' : 'コンテンツ';
    if (navHeadings[1]) navHeadings[1].textContent = isEn ? 'OTHER' : 'その他';
    document.querySelectorAll('.side-link[data-type]').forEach((btn) => {
      const t = btn.dataset.type;
      const sp = btn.querySelector('span:first-child');
      if (sp) sp.textContent = isEn ? EN_MAP.sections[t] : (t === 'dashboard' ? 'ダッシュボード' : SECTION_CONFIG[t].label);
    });
    document.querySelectorAll('[data-dash-i18n]').forEach((el) => {
      const k = el.getAttribute('data-dash-i18n');
      if (EN_MAP.dash[k]) el.textContent = EN_MAP.dash[k][isEn ? 1 : 0];
    });
    const viewSiteLink = document.querySelector('.cms-nav a.side-link');
    if (viewSiteLink) viewSiteLink.textContent = isEn ? 'View Site ↗' : 'サイトを見る ↗';
    if (logoutBtn) logoutBtn.textContent = isEn ? 'Log out' : 'ログアウト';
    const pageDesc = document.querySelector('.cms-page-desc');
    if (pageDesc) {
      pageDesc.textContent = isEn
        ? 'Enter in Japanese and click Publish to auto-sync JP / EN / TH on the website.'
        : '日本語で入力して「公開」を押すと、Webサイトの日・英・タイ語へ自動反映されます。';
    }
    if (cancelEditBtn) cancelEditBtn.textContent = isEn ? 'Back to New' : '新規作成に戻る';
    const previewBtnEl = document.getElementById('previewBtn');
    const resetViewsBtn = document.getElementById('dashResetViewsBtn');
    if (resetViewsBtn) resetViewsBtn.textContent = isEn ? 'Reset View Counter' : 'アクセス数をリセット';
    if (previewBtnEl) previewBtnEl.textContent = isEn ? 'Preview' : 'プレビュー';
    if (saveBtn) saveBtn.textContent = itemId.value ? (isEn ? 'Update' : '更新') : (isEn ? 'Publish' : '公開');
    if (addCustomTagBtn) addCustomTagBtn.textContent = isEn ? '+ Add Tag' : '＋ タグ追加';
    if (deleteCustomTagBtn) deleteCustomTagBtn.textContent = isEn ? 'Delete Tag' : 'タグ削除';
    if (listSearchInput) {
      listSearchInput.placeholder = isEn ? 'Search title, tag, or name...' : 'タイトル・タグ・名前で検索...';
      listSearchInput.setAttribute('aria-label', isEn ? 'Search items' : '項目を検索');
    }
    const titleHintEl = document.getElementById('titleHint');
    if (titleHintEl) {
      titleHintEl.textContent = isEn
        ? 'Displayed as the heading on the website list and detail pages.'
        : 'Webサイトの一覧および詳細ページの見出しとして表示されます。';
    }
    if (bodyHint) {
      bodyHint.textContent = isEn
        ? 'Enter in Japanese to auto-translate into English and Thai.'
        : '日本語で入力すると、英語・タイ語へ自動翻訳されます。';
    }
    if (rteBlockSelect) {
      const blockLabels = isEn
        ? { P: 'Paragraph', H1: 'Heading 1', H2: 'Heading 2', H3: 'Heading 3', BLOCKQUOTE: 'Quote' }
        : { P: '段落', H1: '見出し 1', H2: '見出し 2', H3: '見出し 3', BLOCKQUOTE: '引用' };
      Array.from(rteBlockSelect.options).forEach((opt) => {
        if (blockLabels[opt.value]) opt.textContent = blockLabels[opt.value];
      });
    }
    if (rteEditor) {
      rteEditor.setAttribute(
        'data-placeholder',
        isEn ? 'Enter article body or overview...' : '記事本文や概要を入力してください'
      );
    }
    if (listSortFilter) {
      const optNew = listSortFilter.querySelector('option[value="newest"]');
      const optOld = listSortFilter.querySelector('option[value="oldest"]');
      if (optNew) optNew.textContent = isEn ? 'Newest first' : '最新順';
      if (optOld) optOld.textContent = isEn ? 'Oldest first' : '古い順';
    }
    const importLbl = document.getElementById('rteImportFileLabel');
    if (importLbl) importLbl.textContent = isEn ? 'Import File' : 'ファイル読込';
    const importNote = document.getElementById('rteImportNote');
    if (importNote) {
      importNote.textContent = isEn
        ? 'Note: Please upload files focused on text and images (HTML / Markdown / TXT). You can freely edit the content after importing.'
        : '※ファイル読込は、テキストと画像を中心としたファイル（HTML / Markdown / TXT）をご使用ください。読み込み後も自由に編集できます。';
    }
    const catLbl = document.querySelector('label[for="itemCategory"]');
    if (catLbl) catLbl.innerHTML = `${isEn ? 'Category / Tag' : 'カテゴリー・タグ'} <span class="req">*</span>`;
    const dateLbl = document.querySelector('label[for="itemDate"]');
    if (dateLbl) dateLbl.innerHTML = `${isEn ? 'Published Date' : '公開日'} <span class="req">*</span>`;
    const lblWorkFeatured = document.getElementById('lblWorkFeatured');
    if (lblWorkFeatured) lblWorkFeatured.textContent = isEn ? 'Show on Home Page (Featured Work)' : 'トップページに表示（ピックアップ実績）';
    const lblWorkFeaturedOrder = document.getElementById('lblWorkFeaturedOrder');
    if (lblWorkFeaturedOrder) lblWorkFeaturedOrder.textContent = isEn ? 'Order' : '表示順';
    const nameEnLbl = document.querySelector('label[for="itemNameEn"]');
    if (nameEnLbl) nameEnLbl.textContent = isEn ? 'Name (English, Optional)' : '氏名（英語・任意）';
    const nameEnHint = document.getElementById('nameEnHint');
    if (nameEnHint) {
      nameEnHint.textContent = isEn
        ? 'Optional. If entered, this will be prioritized for English and Thai display.'
        : '空欄のままでも保存できます（入力すると英語・タイ語表記に優先使用されます）。';
    }
    const lblWorkWebsite = document.getElementById('lblWorkWebsite');
    if (lblWorkWebsite) lblWorkWebsite.textContent = isEn ? 'Website' : 'Webサイト';
    const lblWorkLocation = document.getElementById('lblWorkLocation');
    if (lblWorkLocation) lblWorkLocation.textContent = isEn ? 'Location' : '所在地';
    const lblWorkServices = document.getElementById('lblWorkServices');
    if (lblWorkServices) lblWorkServices.textContent = isEn ? 'Business / Our Services' : '事業内容 / 提供サービス';
    if (listSortFilter) listSortFilter.setAttribute('aria-label', isEn ? 'Sort order' : '並び替え');
    if (listTagFilter) listTagFilter.setAttribute('aria-label', isEn ? 'Filter by tag' : 'タグで絞り込み');
    if (deleteCustomTagBtn) deleteCustomTagBtn.title = isEn ? 'Delete selected tag' : '選択中のタグを削除';
    const rteTitles = {
      bold: ['太字', 'Bold'],
      italic: ['斜体', 'Italic'],
      underline: ['下線', 'Underline'],
      strikeThrough: ['打ち消し線', 'Strikethrough'],
      justifyLeft: ['左揃え', 'Align Left'],
      justifyCenter: ['中央揃え', 'Align Center'],
      justifyRight: ['右揃え', 'Align Right'],
      insertOrderedList: ['番号付きリスト', 'Numbered List'],
      insertUnorderedList: ['箇条書き', 'Bullet List'],
      outdent: ['インデント解除', 'Decrease Indent'],
      indent: ['インデント', 'Increase Indent'],
      insertHorizontalRule: ['区切り線', 'Horizontal Rule'],
      removeFormat: ['書式クリア', 'Clear Formatting'],
    };
    document.querySelectorAll('#rteToolbar .rte-btn[data-cmd]').forEach((b) => {
      const pair = rteTitles[b.dataset.cmd];
      if (pair) b.title = isEn ? pair[1] : pair[0];
    });
    const idTitles = {
      rteBgPaletteBtn: ['背景色（マーカー）', 'Highlight Color'],
      rteFgPaletteBtn: ['文字色', 'Text Color'],
      rteQuoteBtn: ['引用', 'Quote'],
      rteLinkBtn: ['リンク挿入', 'Insert Link'],
      rteImgBtn: ['本文に画像を挿入', 'Insert Image'],
      rteImportFileBtn: ['HTML / Markdown / テキストから本文を読み込む', 'Import from HTML / Markdown / TXT'],
    };
    Object.entries(idTitles).forEach(([id, pair]) => {
      const el = document.getElementById(id);
      if (el) el.title = isEn ? pair[1] : pair[0];
    });
    const dashRangeEl = document.getElementById('dashRangeSelect');
    if (dashRangeEl) {
      const rMap = isEn
        ? { '7d': '7 Days', month: 'Month', year: 'Year' }
        : { '7d': '直近7日間', month: '1ヶ月', year: '1年間' };
      Array.from(dashRangeEl.options).forEach((o) => { if (rMap[o.value]) o.textContent = rMap[o.value]; });
    }
    const phSpan = document.querySelector('#uploadPlaceholder span');
    if (phSpan) phSpan.textContent = isEn ? 'Choose Image' : '画像を選択';
    if (removeImgBtn) removeImgBtn.textContent = isEn ? 'Remove Image' : '画像を削除';
    const crumbEl = document.getElementById('crumbCurrent');
    if (crumbEl) {
      crumbEl.textContent = isEn
        ? EN_MAP.sections[activeType]
        : (activeType === 'dashboard' ? 'ダッシュボード' : SECTION_CONFIG[activeType].label);
    }
    if (activeType === 'dashboard') {
      renderDashboard();
      return;
    }
    lblTitle.innerHTML = `${isEn ? EN_MAP.titleLabel[activeType] : SECTION_CONFIG[activeType].titleLabel} <span class="req">*</span>`;
    if (SECTION_CONFIG[activeType].showSubtitle) {
      lblSubtitle.textContent = isEn ? EN_MAP.subtitleLabel[activeType] : SECTION_CONFIG[activeType].subtitleLabel;
    }
    lblBody.textContent = isEn ? EN_MAP.bodyLabel[activeType] : SECTION_CONFIG[activeType].bodyLabel;
    if (lblImage) {
      lblImage.textContent = isEn
        ? (activeType === 'member' ? 'Profile Image (1 only)' : 'Image')
        : (activeType === 'member' ? 'プロフィール画像（1枚のみ）' : '画像');
    }
    if (imageHint) {
      imageHint.textContent = isEn
        ? (activeType === 'member'
            ? 'Recommended: Portrait 4:5 (e.g. 800×1000px) · JPG / PNG / WebP (auto-optimized ≤ 500KB · 1 image)'
            : 'Recommended: Landscape 16:10 (e.g. 1200×750px) · JPG / PNG / WebP (auto-optimized ≤ 500KB)')
        : (activeType === 'member'
            ? '推奨: 縦長 4:5（例: 800×1000px）・JPG / PNG / WebP（500KB以下に自動最適化・1枚のみ）'
            : '推奨: 横長 16:10（例: 1200×750px）・JPG / PNG / WebP（500KB以下に自動最適化）');
    }
    listHeading.textContent = isEn
      ? `Published ${activeType === 'blog' ? 'Blog Posts' : EN_MAP.sections[activeType]}`
      : `公開中の${SECTION_CONFIG[activeType].label}一覧`;
    renderCategoryOptions(itemCategory?.value);
    renderList();
  }

  document.querySelectorAll('.admin-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyAdminLang(btn.dataset.lang));
  });

  const loginScreen = document.getElementById('loginScreen');
  const adminApp = document.getElementById('adminApp');

  // Static golden-yellow 3D mesh ribbon wave behind the frosted Login card (0% CPU, no lag)
  (function initLoginWave() {
    const canvas = document.getElementById('loginWaveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      if (loginScreen && loginScreen.hidden) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, h, w, 0);
      grad.addColorStop(0, 'rgba(245, 158, 11, 0.85)');
      grad.addColorStop(0.38, 'rgba(255, 214, 10, 0.65)');
      grad.addColorStop(0.72, 'rgba(254, 240, 138, 0.55)');
      grad.addColorStop(1, 'rgba(255, 214, 10, 0.9)');

      const lines = 56;
      const steps = 72;
      ctx.lineWidth = 0.9;

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const spread = (ratio - 0.5) * Math.max(360, h * 0.56);
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = -w * 0.1 + u * w * 1.2;
          const baseDiag = h * (0.98 - u * 0.92);
          const wave1 = Math.sin(u * 4.1 + 0.7 + ratio * 1.85) * (95 + ratio * 75);
          const wave2 = Math.cos(u * 2.4 - 0.6 + ratio * 2.5) * 58;
          const twist = Math.sin(u * 2.8 + 0.45) * spread + (ratio - 0.5) * 120 * Math.cos(u * 1.9);
          const y = baseDiag + wave1 + wave2 + twist;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 0.14 + Math.sin(ratio * Math.PI) * 0.44;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    window.addEventListener('resize', draw);
    const observer = new MutationObserver(() => {
      if (!loginScreen.hidden) draw();
    });
    observer.observe(loginScreen, { attributes: true, attributeFilter: ['hidden'] });
    draw();
  })();
  const loginForm = document.getElementById('loginForm');
  const loginPassword = document.getElementById('loginPassword');
  const loginError = document.getElementById('loginError');
  const logoutBtn = document.getElementById('logoutBtn');

  const itemForm = document.getElementById('itemForm');
  const itemId = document.getElementById('itemId');
  const itemCategory = document.getElementById('itemCategory');
  const addCustomTagBtn = document.getElementById('addCustomTagBtn');
  const deleteCustomTagBtn = document.getElementById('deleteCustomTagBtn');

  function getHiddenTagsMap() {
    try {
      return JSON.parse(localStorage.getItem('alt_hidden_tags') || '{}') || {};
    } catch (_) {
      return {};
    }
  }
  function getHiddenTags(type) {
    const map = getHiddenTagsMap();
    return new Set(Array.isArray(map[type]) ? map[type] : []);
  }
  function setTagHidden(type, tagVal, hidden) {
    try {
      const map = getHiddenTagsMap();
      const set = new Set(Array.isArray(map[type]) ? map[type] : []);
      if (hidden) set.add(tagVal);
      else set.delete(tagVal);
      map[type] = Array.from(set);
      localStorage.setItem('alt_hidden_tags', JSON.stringify(map));
    } catch (_) {}
  }
  const itemDate = document.getElementById('itemDate');
  const itemTitle = document.getElementById('itemTitle');
  const itemNameEn = document.getElementById('itemNameEn');
  const nameEnFieldWrap = document.getElementById('nameEnFieldWrap');
  const workMetaFieldsWrap = document.getElementById('workMetaFieldsWrap');
  const workWebsiteFieldWrap = document.getElementById('workWebsiteFieldWrap');
  const itemWorkWebsite = document.getElementById('itemWorkWebsite');
  const itemWorkLocation = document.getElementById('itemWorkLocation');
  const itemWorkServices = document.getElementById('itemWorkServices');
  const workFeaturedWrap = document.getElementById('workFeaturedWrap');
  const itemWorkFeatured = document.getElementById('itemWorkFeatured');
  const workFeaturedOrderWrap = document.getElementById('workFeaturedOrderWrap');
  const itemWorkFeaturedOrder = document.getElementById('itemWorkFeaturedOrder');
  if (itemWorkFeatured && workFeaturedOrderWrap) {
    itemWorkFeatured.addEventListener('change', () => {
      workFeaturedOrderWrap.hidden = !itemWorkFeatured.checked;
    });
  }
  const itemSubtitle = document.getElementById('itemSubtitle');
  const itemBody = document.getElementById('itemBody');
  const rteEditor = document.getElementById('rteEditor');
  const rteBlockSelect = document.getElementById('rteBlockSelect');
  const rteLinkBtn = document.getElementById('rteLinkBtn');
  const itemImageUrl = document.getElementById('itemImageUrl');
  const itemImagePosY = document.getElementById('itemImagePosY');
  const itemImagePosX = document.getElementById('itemImagePosX');
  const imgPosVal = document.getElementById('imgPosVal');
  const uploadPreviewFrame = document.getElementById('uploadPreviewFrame');
  const itemsPagination = document.getElementById('itemsPagination');
  const listSearchInput = document.getElementById('listSearchInput');
  const listTagFilter = document.getElementById('listTagFilter');
  const listSortFilter = document.getElementById('listSortFilter');
  const lblImage = document.getElementById('lblImage');
  const imageHint = document.getElementById('imageHint');
  const bodyHint = document.getElementById('bodyHint');
  const rteImgBtnEl = document.getElementById('rteImgBtn');
  const PAGE_SIZE = 20;
  let currentPage = 1;
  let currentImageSizeKb = 0;

  const syncRteToInput = () => {
    if (rteEditor && itemBody) itemBody.value = rteEditor.innerHTML.trim();
  };

  if (rteEditor) {
    rteEditor.addEventListener('input', syncRteToInput);
    rteEditor.addEventListener('blur', syncRteToInput);
    rteEditor.addEventListener('keyup', syncRteToInput);
  }

  document.querySelectorAll('#rteToolbar .rte-btn[data-cmd]').forEach((btn) => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      document.execCommand(btn.dataset.cmd, false, null);
      syncRteToInput();
    });
  });

  if (rteBlockSelect) {
    rteBlockSelect.addEventListener('change', () => {
      rteEditor?.focus();
      document.execCommand('formatBlock', false, rteBlockSelect.value);
      syncRteToInput();
    });
  }

  if (rteLinkBtn) {
    rteLinkBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const url = prompt(
        adminLang === 'en'
          ? 'Enter link URL (e.g. https://alt-design.tech)'
          : 'リンク先URLを入力してください（例: https://alt-design.tech）'
      );
      const clean = (url || '').trim();
      if (!clean) return;
      if (!/^(https?:\/\/|mailto:|\/)/i.test(clean)) {
        showStatus(
          adminLang === 'en'
            ? 'Invalid URL. Only http(s), mailto, or relative paths are allowed.'
            : '無効なURLです。http(s):// または mailto: 形式のみ使用できます。',
          true
        );
        return;
      }
      document.execCommand('createLink', false, clean);
      syncRteToInput();
    });
  }

  const rteBgPalette = document.getElementById('rteBgPalette');
  const rteFgPalette = document.getElementById('rteFgPalette');
  const closeColorPalettes = () => {
    if (rteBgPalette) rteBgPalette.hidden = true;
    if (rteFgPalette) rteFgPalette.hidden = true;
  };
  document.getElementById('rteBgPaletteBtn')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const willOpen = rteBgPalette?.hidden;
    closeColorPalettes();
    if (rteBgPalette && willOpen) rteBgPalette.hidden = false;
  });
  document.getElementById('rteFgPaletteBtn')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const willOpen = rteFgPalette?.hidden;
    closeColorPalettes();
    if (rteFgPalette && willOpen) rteFgPalette.hidden = false;
  });
  document.querySelectorAll('#rteToolbar .rte-swatch').forEach((sw) => {
    sw.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const cmd = sw.dataset.cmd;
      const val = sw.dataset.val;
      if (cmd && val) {
        rteEditor?.focus();
        document.execCommand(cmd, false, val);
        syncRteToInput();
      }
      closeColorPalettes();
    });
  });
  document.addEventListener('mousedown', (e) => {
    if (!e.target.closest('.rte-palette-wrap')) closeColorPalettes();
  });

  document.getElementById('rteQuoteBtn')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    rteEditor?.focus();
    document.execCommand('formatBlock', false, 'BLOCKQUOTE');
    syncRteToInput();
  });

  const rteImgFileInput = document.getElementById('rteImgFileInput');
  document.getElementById('rteImgBtn')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
    rteImgFileInput?.click();
  });
  rteImgFileInput?.addEventListener('change', async () => {
    const file = rteImgFileInput.files?.[0];
    if (!file) return;
    try {
      const { mimeType, dataBase64 } = await compressImage(file);
      let imgSrc = `data:${mimeType};base64,${dataBase64}`;
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mimeType, dataBase64 }),
        });
        const data = await res.json();
        if (res.ok && data?.url) imgSrc = data.url;
      } catch (_) { }
      rteEditor?.focus();
      document.execCommand('insertHTML', false, `<img src="${imgSrc}" alt="" />`);
      syncRteToInput();
    } catch (_) { }
    rteImgFileInput.value = '';
  });

  const rteImportFileInput = document.getElementById('rteImportFileInput');

  function sanitizeImportedHtml(rawHtml) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    doc
      .querySelectorAll('script, style, iframe, object, embed, link, meta, base, form, input, button, textarea, select, svg, math')
      .forEach((el) => el.remove());
    const isSafeUrl = (val, allowDataImg) => {
      const normalized = String(val || '').replace(/[\u0000-\u0020]+/g, '');
      if (/^(https?:\/\/|mailto:|\/|#)/i.test(normalized)) return true;
      if (allowDataImg && /^data:image\/(jpeg|png|webp|gif);base64,/i.test(normalized)) return true;
      return false;
    };
    doc.body.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase();
        if (name.startsWith('on') || name === 'action' || name === 'formaction' || name === 'xlink:href' || name === 'srcdoc') {
          el.removeAttribute(attr.name);
        } else if (name === 'href' || name === 'src') {
          if (!isSafeUrl(attr.value, name === 'src')) el.removeAttribute(attr.name);
        }
      });
    });
    return doc.body.innerHTML.trim();
  }

  function convertMarkdownToHtml(md) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inline = (s) =>
      esc(s)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const lines = md.replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;
    const closeLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { closeLists(); continue; }
      if (/^###\s+/.test(line)) { closeLists(); out.push(`<h3>${inline(line.replace(/^###\s+/, ''))}</h3>`); }
      else if (/^##\s+/.test(line)) { closeLists(); out.push(`<h2>${inline(line.replace(/^##\s+/, ''))}</h2>`); }
      else if (/^#\s+/.test(line)) { closeLists(); out.push(`<h1>${inline(line.replace(/^#\s+/, ''))}</h1>`); }
      else if (/^[-*]\s+/.test(line)) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul>'); inUl = true; }
        out.push(`<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`);
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol>'); inOl = true; }
        out.push(`<li>${inline(line.replace(/^\d+\.\s+/, ''))}</li>`);
      } else if (/^>\s+/.test(line)) {
        closeLists();
        out.push(`<blockquote>${inline(line.replace(/^>\s+/, ''))}</blockquote>`);
      } else {
        closeLists();
        out.push(`<p>${inline(line)}</p>`);
      }
    }
    closeLists();
    return out.join('\n');
  }

  function convertTextToHtml(txt) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return txt
      .replace(/\r\n?/g, '\n')
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${esc(p).replace(/\n/g, '<br />')}</p>`)
      .join('\n');
  }

  rteImportFileInput?.addEventListener('change', async () => {
    const file = rteImportFileInput.files?.[0];
    if (!file || !rteEditor) return;
    try {
      const text = await file.text();
      const name = file.name.toLowerCase();
      let html = '';
      if (name.endsWith('.html') || name.endsWith('.htm') || /<(article|section|h[1-6]|p|table|ul|ol|div)\b/i.test(text)) {
        html = sanitizeImportedHtml(text);
      } else if (name.endsWith('.md') || name.endsWith('.markdown')) {
        html = convertMarkdownToHtml(text);
      } else {
        html = convertTextToHtml(text);
      }
      if (!html) {
        showStatus(adminLang === 'en' ? 'The selected file is empty.' : 'ファイルの内容が空です。', true);
        rteImportFileInput.value = '';
        return;
      }
      const hasExisting = rteEditor.innerText.trim().length > 0;
      if (hasExisting) {
        const msg =
          adminLang === 'en'
            ? 'Replace current body content with the imported file?\n(Click Cancel to append at the end instead)'
            : '現在の本文を上書きしてファイルを読み込みますか？\n（キャンセルを押すと末尾に追加します）';
        if (confirm(msg)) {
          rteEditor.innerHTML = html;
        } else {
          rteEditor.innerHTML = `${rteEditor.innerHTML.trim()}\n${html}`;
        }
      } else {
        rteEditor.innerHTML = html;
      }
      syncRteToInput();
      showStatus(
        adminLang === 'en' ? `Imported "${file.name}" into editor.` : `「${file.name}」を本文に読み込みました。`
      );
    } catch (_) {
      showStatus(adminLang === 'en' ? 'Failed to read the file.' : 'ファイルの読み込みに失敗しました。', true);
    }
    rteImportFileInput.value = '';
  });

  const dateFieldWrap = document.getElementById('dateFieldWrap');
  const subtitleFieldWrap = document.getElementById('subtitleFieldWrap');
  const lblTitle = document.getElementById('lblTitle');
  const lblSubtitle = document.getElementById('lblSubtitle');
  const lblBody = document.getElementById('lblBody');
  const listHeading = document.getElementById('listHeading');
  const listCountBadge = document.getElementById('listCountBadge');
  const itemsList = document.getElementById('itemsList');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const saveBtn = document.getElementById('saveBtn');
  const formStatus = document.getElementById('formStatus');

  const uploadZone = document.getElementById('uploadZone');
  const imageFileInput = document.getElementById('imageFileInput');
  const uploadPreviewWrap = document.getElementById('uploadPreviewWrap');
  const uploadPreviewImg = document.getElementById('uploadPreviewImg');
  const uploadPlaceholder = document.getElementById('uploadPlaceholder');
  const removeImgBtn = document.getElementById('removeImgBtn');

  function showStatus(msg, isError = false) {
    formStatus.textContent = msg;
    formStatus.classList.toggle('is-error', isError);
    formStatus.hidden = false;
    if (!isError) {
      setTimeout(() => { formStatus.hidden = true; }, 3500);
    }
  }

  function setPreviewImage(url) {
    itemImageUrl.value = url || '';
    uploadZone?.classList.toggle('has-image', Boolean(url));
    if (url) {
      uploadPreviewImg.src = url;
      uploadPreviewWrap.hidden = false;
      uploadPlaceholder.hidden = true;
    } else {
      uploadPreviewImg.removeAttribute('src');
      uploadPreviewWrap.hidden = true;
      uploadPlaceholder.hidden = false;
    }
  }

  function applyImagePos(xVal, yVal) {
    const cx = Math.max(0, Math.min(100, Math.round(Number(xVal ?? itemImagePosX?.value ?? 50))));
    const cy = Math.max(0, Math.min(100, Math.round(Number(yVal ?? itemImagePosY?.value ?? 50))));
    if (itemImagePosX) itemImagePosX.value = String(cx);
    if (itemImagePosY) itemImagePosY.value = String(cy);
    if (imgPosVal) imgPosVal.textContent = `${cx}% / ${cy}%`;
    if (uploadPreviewImg) uploadPreviewImg.style.objectPosition = `${cx}% ${cy}%`;
  }

  if (itemImagePosY) {
    itemImagePosY.addEventListener('input', () => applyImagePos(itemImagePosX?.value ?? 50, itemImagePosY.value));
  }
  if (itemImagePosX) {
    itemImagePosX.addEventListener('input', () => applyImagePos(itemImagePosX.value, itemImagePosY?.value ?? 50));
  }

  if (uploadPreviewFrame) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startPosX = 50;
    let startPosY = 50;
    uploadPreviewFrame.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startPosX = Number(itemImagePosX?.value ?? 50);
      startPosY = Number(itemImagePosY?.value ?? 50);
      uploadPreviewFrame.setPointerCapture?.(e.pointerId);
    });
    uploadPreviewFrame.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      applyImagePos(startPosX - dx * 0.45, startPosY - dy * 0.45);
    });
    const endDrag = () => { dragging = false; };
    uploadPreviewFrame.addEventListener('pointerup', endDrag);
    uploadPreviewFrame.addEventListener('pointercancel', endDrag);
  }

  function resetForm() {
    itemId.value = '';
    itemTitle.value = '';
    if (itemNameEn) itemNameEn.value = '';
    if (itemWorkWebsite) itemWorkWebsite.value = '';
    if (itemWorkLocation) itemWorkLocation.value = '';
    if (itemWorkServices) itemWorkServices.value = '';
    if (itemWorkFeatured) itemWorkFeatured.checked = false;
    if (workFeaturedOrderWrap) workFeaturedOrderWrap.hidden = true;
    if (itemWorkFeaturedOrder) itemWorkFeaturedOrder.value = '1';
    itemSubtitle.value = '';
    itemBody.value = '';
    if (rteEditor) rteEditor.innerHTML = '';
    itemDate.value = new Date().toISOString().slice(0, 10);
    currentImageSizeKb = 0;
    applyImagePos(50, 50);
    setPreviewImage('');
    cancelEditBtn.hidden = true;
    const isEn = adminLang === 'en';
    saveBtn.textContent = isEn ? 'Publish' : '公開';
  }

  function renderCategoryOptions(selectedVal) {
    const cfg = SECTION_CONFIG[activeType];
    const typeItems = allItems.filter((i) => i.type === activeType);
    const tagCounts = {};
    typeItems.forEach((i) => {
      if (i.category) tagCounts[i.category] = (tagCounts[i.category] || 0) + 1;
    });
    const hiddenSet = getHiddenTags(activeType);
    const customFromItems = Object.keys(tagCounts).filter((c) => !cfg.categories.some((d) => d.value === c));
    const allOpts = [
      ...cfg.categories,
      ...customFromItems.map((c) => ({ value: c, label: c })),
    ].filter((c) => !hiddenSet.has(c.value) || c.value === selectedVal);
    itemCategory.innerHTML = allOpts
      .map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(getCategoryLabel(activeType, c.value))}</option>`)
      .join('');
    if (selectedVal) itemCategory.value = selectedVal;
    if (listTagFilter) {
      const prev = listTagFilter.value;
      const allLabel = adminLang === 'en' ? 'All Tags' : 'すべてのタグ';
      const usedOpts = allOpts.filter((c) => (tagCounts[c.value] || 0) > 0);
      listTagFilter.innerHTML =
        `<option value="">${allLabel}</option>` +
        usedOpts
          .map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(getCategoryLabel(activeType, c.value))} (${tagCounts[c.value]})</option>`)
          .join('');
      if (usedOpts.some((c) => c.value === prev)) listTagFilter.value = prev;
      else listTagFilter.value = '';
    }
  }

  function getCategoryLabel(type, value) {
    if (adminLang === 'en' && EN_MAP.catLabels[value]) return EN_MAP.catLabels[value];
    const cfg = SECTION_CONFIG[type];
    const hit = cfg?.categories?.find((c) => c.value === value);
    return hit ? hit.label : (value || type);
  }

  function fmtListDate(str) {
    if (!str) return '';
    return String(str).replace(/-/g, '/');
  }

  function renderDashboard() {
    const isEn = adminLang === 'en';
    const totalEl = document.getElementById('dashTotalContent');
    if (totalEl) totalEl.textContent = String(allItems.length);

    // SVG Donut Chart + Clickable Legend for Content Breakdown
    const grid = document.getElementById('dashContentGrid');
    if (grid) {
      const palette = {
        news: '#111111',
        work: '#ffd60a',
        member: '#f59e0b',
        voice: '#6b6a63',
        blog: '#c7c5bc',
      };
      const types = ['news', 'work', 'member', 'voice', 'blog'];
      const counts = types.map((t) => ({
        type: t,
        label: isEn ? EN_MAP.sections[t] : SECTION_CONFIG[t].label,
        count: allItems.filter((i) => i.type === t).length,
        color: palette[t],
      }));
      const total = Math.max(1, counts.reduce((s, c) => s + c.count, 0));
      const r = 54;
      const circ = 2 * Math.PI * r;
      let offset = 0;
      const rings = counts
        .filter((c) => c.count > 0)
        .map((c) => {
          const seg = (c.count / total) * circ;
          const dash = `${seg} ${circ - seg}`;
          const el = `<circle cx="74" cy="74" r="${r}" fill="none" stroke="${c.color}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 74 74)"/>`;
          offset += seg;
          return el;
        })
        .join('');

      grid.innerHTML = `
        <svg class="dash-donut-svg" viewBox="0 0 148 148" aria-label="Content Distribution">
          <circle cx="74" cy="74" r="${r}" fill="none" stroke="#f0efe9" stroke-width="18"/>
          ${rings}
          <text x="74" y="71" text-anchor="middle" font-size="22" font-weight="800" fill="#111111" font-family="Plus Jakarta Sans, sans-serif">${allItems.length}</text>
          <text x="74" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#7a7972">${isEn ? 'TOTAL' : '合計'}</text>
        </svg>
        <div class="dash-donut-legend">
          ${counts
            .map(
              (c) => `
            <div class="dash-legend-item">
              <span class="dash-legend-left"><span class="dash-legend-dot" style="background:${c.color}"></span>${escapeHtml(c.label)}</span>
              <span class="dash-legend-val">${c.count}</span>
            </div>`
            )
            .join('')}
        </div>`;
    }

    const totalViewsEl = document.getElementById('dashTotalViews');
    const todayViewsEl = document.getElementById('dashTodayViews');
    const aiQuotaEl = document.getElementById('dashAiQuota');
    const chartEl = document.getElementById('dashBarChart');
    const topEl = document.getElementById('dashTopPages');

    const paintAnalytics = (a) => {
      if (!a) return;
      const totV = Number(a.totalViews || 0);
      if (totalViewsEl) totalViewsEl.textContent = totV.toLocaleString();
      if (todayViewsEl) todayViewsEl.textContent = Number(a.todayViews || 0).toLocaleString();
      if (aiQuotaEl && a.aiQuota) {
        const used = Number(a.aiQuota.todayUsed || 0);
        const limit = Number(a.aiQuota.dailyLimit || 500);
        aiQuotaEl.textContent = `${used.toLocaleString()} / ${limit}`;
      }

      // Smooth Cubic Bezier Wave Area Chart (No Circle Dots)
      const pts = Array.isArray(a.series) ? a.series : (Array.isArray(a.last7Days) ? a.last7Days.map((d) => ({ label: d.day.slice(5).replace('-', '/'), views: d.views })) : []);
      if (chartEl && pts.length) {
        const W = 520;
        const H = 200;
        const padL = 34;
        const padR = 16;
        const padT = 18;
        const padB = 30;
        const innerW = W - padL - padR;
        const innerH = H - padT - padB;
        const maxV = Math.max(4, ...pts.map((d) => d.views));

        const coords = pts.map((d, i) => {
          const x = padL + (pts.length > 1 ? (i / (pts.length - 1)) * innerW : innerW / 2);
          const y = padT + innerH - (d.views / maxV) * innerH;
          return { x, y, v: d.views, label: d.label };
        });

        // Build smooth cubic Bezier path
        let linePath = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
        for (let i = 0; i < coords.length - 1; i++) {
          const p0 = coords[Math.max(0, i - 1)];
          const p1 = coords[i];
          const p2 = coords[i + 1];
          const p3 = coords[Math.min(coords.length - 1, i + 2)];
          const cp1x = p1.x + (p2.x - p0.x) / 6;
          const cp1y = Math.max(padT, Math.min(padT + innerH, p1.y + (p2.y - p0.y) / 6));
          const cp2x = p2.x - (p3.x - p1.x) / 6;
          const cp2y = Math.max(padT, Math.min(padT + innerH, p2.y - (p3.y - p1.y) / 6));
          linePath += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        }
        const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

        const gridLines = [0, 0.5, 1]
          .map((t) => {
            const y = padT + innerH * (1 - t);
            const val = Math.round(maxV * t);
            return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#f0efe9" stroke-dasharray="3 3"/><text x="${padL - 8}" y="${y + 3}" text-anchor="end" font-size="10" fill="#9a9990" font-family="Plus Jakarta Sans, sans-serif">${val}</text>`;
          })
          .join('');

        const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const fmtChartLabel = (lbl) => {
          if (adminLang === 'en') {
            const m = String(lbl || '').match(/^(\d{1,2})月$/);
            if (m) return EN_MONTHS[Number(m[1]) - 1] || lbl;
          }
          return lbl;
        };
        const labelStep = coords.length > 12 ? 5 : 1;
        const xLabels = coords
          .filter((_, idx) => idx % labelStep === 0 || idx === coords.length - 1)
          .map(
            (p) =>
              `<text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#8b8a82" font-family="Plus Jakarta Sans, sans-serif">${fmtChartLabel(p.label)}</text>`
          )
          .join('');

        chartEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
            <defs>
              <linearGradient id="altAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f2cc38" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#f2cc38" stop-opacity="0.01"/>
              </linearGradient>
            </defs>
            ${gridLines}
            <path d="${areaPath}" fill="url(#altAreaGrad)"/>
            <path d="${linePath}" fill="none" stroke="#e5b800" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
            <line id="dashHoverLine" x1="0" y1="${padT}" x2="0" y2="${padT + innerH}" stroke="#111111" stroke-opacity="0.22" stroke-dasharray="3 3" visibility="hidden"/>
            <circle id="dashHoverDot" cx="0" cy="0" r="4.5" fill="#111111" stroke="#ffd60a" stroke-width="2.5" visibility="hidden"/>
            ${xLabels}
          </svg>
          <div class="dash-chart-tooltip" id="dashChartTooltip" hidden></div>`;

        const svgEl = chartEl.querySelector('svg');
        const hoverLine = chartEl.querySelector('#dashHoverLine');
        const hoverDot = chartEl.querySelector('#dashHoverDot');
        const tooltipEl = chartEl.querySelector('#dashChartTooltip');
        if (svgEl && hoverLine && hoverDot && tooltipEl) {
          const hideHover = () => {
            hoverLine.setAttribute('visibility', 'hidden');
            hoverDot.setAttribute('visibility', 'hidden');
            tooltipEl.hidden = true;
          };
          svgEl.addEventListener('pointermove', (e) => {
            const rect = svgEl.getBoundingClientRect();
            if (!rect.width) return;
            const relX = ((e.clientX - rect.left) / rect.width) * W;
            let nearest = coords[0];
            let minDist = Infinity;
            for (const c of coords) {
              const dist = Math.abs(c.x - relX);
              if (dist < minDist) {
                minDist = dist;
                nearest = c;
              }
            }
            hoverLine.setAttribute('x1', nearest.x.toFixed(1));
            hoverLine.setAttribute('x2', nearest.x.toFixed(1));
            hoverLine.setAttribute('visibility', 'visible');
            hoverDot.setAttribute('cx', nearest.x.toFixed(1));
            hoverDot.setAttribute('cy', nearest.y.toFixed(1));
            hoverDot.setAttribute('visibility', 'visible');

            const unit = isEn ? 'views' : 'アクセス';
            tooltipEl.innerHTML = `<span>${escapeHtml(fmtChartLabel(nearest.label))}</span>${nearest.v.toLocaleString()} ${unit}`;
            const leftPct = Math.max(10, Math.min(90, (nearest.x / W) * 100));
            const topPx = Math.max(26, (nearest.y / H) * rect.height);
            tooltipEl.style.left = `${leftPct}%`;
            tooltipEl.style.top = `${topPx}px`;
            tooltipEl.hidden = false;
          });
          svgEl.addEventListener('pointerleave', hideHover);
        }
      }

      // Full-Width Dark-Header Data Table (Human-Friendly Page Names)
      if (topEl) {
        const formatPageName = (rawPath) => {
          const clean = String(rawPath || '/').replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
          const map = {
            '/': isEn ? 'Home' : 'ホーム',
            '/index': isEn ? 'Home' : 'ホーム',
            '/pages/about': isEn ? 'About Us' : '私たちについて',
            '/pages/message': isEn ? 'CEO Message' : '代表ご挨拶',
            '/pages/service': isEn ? 'Services' : 'サービス',
            '/pages/service-detail': isEn ? 'Service Detail' : 'サービス詳細',
            '/pages/process': isEn ? 'Process' : '作業の流れ',
            '/pages/works': isEn ? 'Our Works' : '制作実績',
            '/pages/work-detail': isEn ? 'Work Detail' : '制作実績詳細',
            '/pages/voice': isEn ? 'Client Voices' : 'お客様の声',
            '/pages/voice-detail': isEn ? 'Voice Detail' : 'お客様の声詳細',
            '/pages/news': isEn ? 'News & Blog' : 'ニュース・ブログ',
            '/pages/news-detail': isEn ? 'News Detail' : 'ニュース詳細',
            '/pages/blog': isEn ? 'Blog Article' : 'ブログ記事',
            '/pages/members': isEn ? 'Core Members' : 'メンバー',
            '/pages/contact': isEn ? 'Contact' : 'お問い合わせ',
          };
          if (map[clean]) return map[clean];
          const seg = clean.split('/').filter(Boolean).pop() || 'Home';
          return seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        };
        const pages = Array.isArray(a.topPages) ? a.topPages : [];
        if (!pages.length) {
          topEl.innerHTML = `<p class="empty-state" style="padding:18px 0;">${isEn ? 'No page views recorded yet.' : 'まだアクセスデータがありません。'}</p>`;
        } else {
          topEl.innerHTML = `
            <table class="dash-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${isEn ? 'Page' : 'ページ名'}</th>
                  <th>${isEn ? 'Views' : 'アクセス数'}</th>
                  <th>${isEn ? 'Share' : '割合'}</th>
                  <th>${isEn ? 'Status' : 'ステータス'}</th>
                </tr>
              </thead>
              <tbody>
                ${pages
                  .map((p, idx) => {
                    const share = totV > 0 ? Math.round((p.views / totV) * 100) : 0;
                    return `
                      <tr>
                        <td><strong>${String(idx + 1).padStart(2, '0')}</strong></td>
                        <td style="font-weight:700;">${escapeHtml(formatPageName(p.path))}</td>
                        <td><strong>${p.views.toLocaleString()}</strong></td>
                        <td>${share}%</td>
                        <td><span class="dash-status-pill">${isEn ? 'Active' : '公開中'}</span></td>
                      </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>`;
        }
      }
    };

    const rangeSelect = document.getElementById('dashRangeSelect');
    const selectedRange = rangeSelect ? rangeSelect.value : '7d';
    if (rangeSelect && !rangeSelect.dataset.bound) {
      rangeSelect.dataset.bound = '1';
      rangeSelect.addEventListener('change', () => renderDashboard());
    }
    const resetBtn = document.getElementById('dashResetViewsBtn');
    if (resetBtn && !resetBtn.dataset.bound) {
      resetBtn.dataset.bound = '1';
      resetBtn.addEventListener('click', async () => {
        const isEn = adminLang === 'en';
        const ok = await openConfirmModal({
          title: isEn ? 'Reset View Counter' : 'アクセス数のリセット',
          message: isEn ? 'Reset all website view statistics to 0?' : 'アクセス統計をすべて0にリセットしますか？',
        });
        if (!ok) return;
        try {
          const res = await fetch('/api/analytics', { method: 'DELETE' });
          if (res.ok) {
            cachedAnalytics = null;
            renderDashboard();
            showStatus(isEn ? 'View statistics reset to 0.' : 'アクセス数を0にリセットしました。');
          } else {
            showStatus(isEn ? 'Failed to reset views.' : 'リセットに失敗しました。', true);
          }
        } catch (_) {
          showStatus(isEn ? 'Network error while resetting.' : '通信エラーが発生しました。', true);
        }
      });
    }

    if (cachedAnalytics && cachedAnalytics.range === selectedRange) paintAnalytics(cachedAnalytics);
    fetch(`/api/analytics?range=${encodeURIComponent(selectedRange)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          cachedAnalytics = data;
          paintAnalytics(data);
        }
      })
      .catch(() => {});
  }

  function applySectionUI() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.cms-main')?.scrollTo?.({ top: 0, behavior: 'instant' });
    const dashboardView = document.getElementById('dashboardView');
    const listSection = document.querySelector('.cms-list-section');
    document.querySelectorAll('.side-link[data-type]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.type === activeType);
    });
    const isDash = activeType === 'dashboard';
    if (dashboardView) dashboardView.hidden = !isDash;
    if (itemForm) itemForm.hidden = isDash;
    if (listSection) listSection.hidden = isDash;
    if (cancelEditBtn && isDash) cancelEditBtn.hidden = true;
    if (isDash) {
      const crumbEl = document.getElementById('crumbCurrent');
      if (crumbEl) crumbEl.textContent = adminLang === 'en' ? 'Dashboard' : 'ダッシュボード';
      renderDashboard();
      return;
    }
    const cfg = SECTION_CONFIG[activeType];
    const crumbEl = document.getElementById('crumbCurrent');
    if (crumbEl) crumbEl.textContent = cfg.label;
    renderCategoryOptions();
    dateFieldWrap.hidden = !cfg.useDate;
    const categoryFieldWrap = document.getElementById('categoryFieldWrap');
    if (categoryFieldWrap) categoryFieldWrap.hidden = activeType === 'voice';
    if (listTagFilter) listTagFilter.hidden = activeType === 'voice';
    subtitleFieldWrap.hidden = !cfg.showSubtitle;
    if (nameEnFieldWrap) nameEnFieldWrap.hidden = activeType !== 'member';
    if (workMetaFieldsWrap) workMetaFieldsWrap.hidden = activeType !== 'work' && activeType !== 'voice';
    if (workWebsiteFieldWrap) workWebsiteFieldWrap.hidden = activeType !== 'work';
    if (workFeaturedWrap) workFeaturedWrap.hidden = activeType !== 'work';
    if (uploadPreviewFrame) uploadPreviewFrame.classList.toggle('is-portrait', activeType === 'member');
    if (rteImgBtnEl) rteImgBtnEl.hidden = activeType === 'member';
    const hideUpload = activeType === 'news';
    if (lblImage) lblImage.hidden = hideUpload;
    if (imageHint) imageHint.hidden = hideUpload;
    if (uploadZone) uploadZone.hidden = hideUpload;
    if (lblImage) lblImage.textContent = activeType === 'member' ? 'プロフィール画像（1枚のみ）' : '画像';
    if (imageHint) {
      imageHint.textContent =
        activeType === 'member'
          ? '推奨: 縦長 4:5（例: 800×1000px）・JPG / PNG / WebP（500KB以下に自動最適化・1枚のみ）'
          : '推奨: 横長 16:10（例: 1200×750px）・JPG / PNG / WebP（500KB以下に自動最適化）';
    }
    lblTitle.innerHTML = `${cfg.titleLabel} <span class="req">*</span>`;
    if (cfg.subtitleLabel) lblSubtitle.textContent = cfg.subtitleLabel;
    lblBody.textContent = cfg.bodyLabel;
    if (bodyHint) {
      bodyHint.textContent =
        activeType === 'blog'
          ? '日本語で入力すると英語・タイ語へ自動翻訳されます。「見出し 2 (H2)」または「見出し 3 (H3)」に設定した行が、記事右側の「目次 (01, 02...)」へ自動生成されます。'
          : '日本語で入力すると、英語・タイ語へ自動翻訳されます。';
    }
    listHeading.textContent = `公開中の${cfg.label}一覧`;
    if (listSearchInput) listSearchInput.value = '';
    if (listTagFilter) listTagFilter.value = '';
    currentPage = 1;
    resetForm();
    if (adminLang === 'en') {
      applyAdminLang('en');
    } else {
      renderList();
    }
  }

  if (listSearchInput) {
    listSearchInput.addEventListener('input', () => {
      currentPage = 1;
      renderList();
    });
  }

  if (listTagFilter) {
    listTagFilter.addEventListener('change', () => {
      currentPage = 1;
      renderList();
    });
  }
  if (listSortFilter) {
    listSortFilter.addEventListener('change', () => {
      currentPage = 1;
      renderList();
    });
  }

  const addTagModal = document.getElementById('addTagModal');
  const addTagModalTitle = document.getElementById('addTagModalTitle');
  const addTagModalSub = document.getElementById('addTagModalSub');
  const addTagInput = document.getElementById('addTagInput');
  const addTagCancel = document.getElementById('addTagCancel');
  const addTagOk = document.getElementById('addTagOk');

  function openAddTagModal() {
    if (!addTagModal || !addTagInput) {
      const isEn = adminLang === 'en';
      return Promise.resolve(prompt(isEn ? 'Enter a new tag name' : '追加する新しいタグ名を入力してください'));
    }
    const isEn = adminLang === 'en';
    if (addTagModalTitle) addTagModalTitle.textContent = isEn ? 'Add New Tag' : '新しいタグを追加';
    if (addTagModalSub) addTagModalSub.textContent = isEn ? 'e.g. AI, Event 2027, Press' : '例: AI, Event 2027, Press';
    addTagInput.placeholder = isEn ? 'Enter tag name...' : 'タグ名を入力...';
    if (addTagCancel) addTagCancel.textContent = isEn ? 'Cancel' : 'キャンセル';
    if (addTagOk) addTagOk.textContent = isEn ? 'Add Tag' : '追加する';
    addTagInput.value = '';
    addTagModal.hidden = false;
    setTimeout(() => addTagInput.focus(), 20);

    return new Promise((resolve) => {
      const cleanup = (val) => {
        addTagModal.hidden = true;
        addTagOk?.removeEventListener('click', onOk);
        addTagCancel?.removeEventListener('click', onCancel);
        addTagModal.removeEventListener('click', onBackdrop);
        addTagInput.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onOk = () => cleanup(addTagInput.value);
      const onCancel = () => cleanup(null);
      const onBackdrop = (e) => { if (e.target === addTagModal) cleanup(null); };
      const onKey = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); cleanup(addTagInput.value); }
        else if (e.key === 'Escape') cleanup(null);
      };
      addTagOk?.addEventListener('click', onOk);
      addTagCancel?.addEventListener('click', onCancel);
      addTagModal.addEventListener('click', onBackdrop);
      addTagInput.addEventListener('keydown', onKey);
    });
  }

  if (addCustomTagBtn) {
    addCustomTagBtn.addEventListener('click', async () => {
      const isEn = adminLang === 'en';
      const tag = await openAddTagModal();
      const clean = (tag || '').trim();
      if (!clean) return;
      setTagHidden(activeType, clean, false);
      const exists = Array.from(itemCategory.options).some((o) => o.value === clean);
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = clean;
        opt.textContent = clean;
        itemCategory.appendChild(opt);
      }
      itemCategory.value = clean;
      showStatus(isEn ? `Tag "${clean}" added.` : `タグ「${clean}」を追加しました。`);
    });
  }

  const confirmModal = document.getElementById('confirmDeleteModal');
  const confirmModalTitle = document.getElementById('confirmModalTitle');
  const confirmModalMessage = document.getElementById('confirmModalMessage');
  const confirmModalSub = document.getElementById('confirmModalSub');
  const confirmModalCancel = document.getElementById('confirmModalCancel');
  const confirmModalOk = document.getElementById('confirmModalOk');

  function openConfirmModal({ title, message, sub, confirmText, cancelText } = {}) {
    if (!confirmModal) return Promise.resolve(confirm(message || ''));
    const isEn = adminLang === 'en';
    if (confirmModalTitle) confirmModalTitle.textContent = title || (isEn ? 'Confirm Delete' : '削除の確認');
    if (confirmModalMessage) confirmModalMessage.textContent = message || (isEn ? 'Are you sure you want to delete this item?' : 'この項目を削除してもよろしいですか？');
    if (confirmModalSub) {
      confirmModalSub.textContent = sub !== undefined ? sub : (isEn ? 'This action cannot be undone.' : 'この操作は取り消せません。');
      confirmModalSub.hidden = !confirmModalSub.textContent;
    }
    if (confirmModalOk) confirmModalOk.textContent = confirmText || (isEn ? 'Delete' : '削除する');
    if (confirmModalCancel) confirmModalCancel.textContent = cancelText || (isEn ? 'Cancel' : 'キャンセル');
    confirmModal.hidden = false;

    return new Promise((resolve) => {
      const cleanup = (result) => {
        confirmModal.hidden = true;
        confirmModalOk?.removeEventListener('click', onOk);
        confirmModalCancel?.removeEventListener('click', onCancel);
        confirmModal.removeEventListener('click', onBackdrop);
        document.removeEventListener('keydown', onKey);
        resolve(result);
      };
      const onOk = () => cleanup(true);
      const onCancel = () => cleanup(false);
      const onBackdrop = (e) => {
        if (e.target === confirmModal) cleanup(false);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') cleanup(false);
      };
      confirmModalOk?.addEventListener('click', onOk);
      confirmModalCancel?.addEventListener('click', onCancel);
      confirmModal.addEventListener('click', onBackdrop);
      document.addEventListener('keydown', onKey);
    });
  }

  if (deleteCustomTagBtn) {
    deleteCustomTagBtn.addEventListener('click', async () => {
      const isEn = adminLang === 'en';
      const val = itemCategory?.value;
      if (!val) return;
      if (itemCategory.options.length <= 1) {
        showStatus(isEn ? 'At least one tag must remain.' : '最低1つのタグを残す必要があります。', true);
        return;
      }
      const label = getCategoryLabel(activeType, val);
      const usedCount = allItems.filter((i) => i.type === activeType && i.category === val).length;
      const msg = usedCount > 0
        ? (isEn
            ? `Delete tag "${label}" from the selector?\n(${usedCount} existing item(s) still use this tag — they will remain intact.)`
            : `タグ「${label}」を選択肢から削除しますか？\n（現在 ${usedCount} 件の記事で使用されていますが、既存記事は削除されません）`)
        : (isEn
            ? `Delete tag "${label}" from the selector?`
            : `タグ「${label}」を削除しますか？`);
      const ok = await openConfirmModal({
        title: isEn ? 'Delete Tag' : 'タグの削除',
        message: msg,
        sub: '',
      });
      if (!ok) return;
      setTagHidden(activeType, val, true);
      renderCategoryOptions();
      showStatus(isEn ? `Tag "${label}" removed.` : `タグ「${label}」を削除しました。`);
    });
  }

  function renderCounts() {
    Object.keys(SECTION_CONFIG).forEach((t) => {
      const count = allItems.filter((i) => i.type === t).length;
      const el = document.querySelector(`[data-count="${t}"]`);
      if (el) el.textContent = String(count);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderList() {
    const q = (listSearchInput?.value || '').trim().toLowerCase();
    const tagVal = (listTagFilter?.value || '').trim();
    const sortDir = listSortFilter?.value || 'newest';
    if (listSortFilter) listSortFilter.hidden = activeType === 'member';
    const list = allItems.filter((i) => {
      if (i.type !== activeType) return false;
      if (tagVal && i.category !== tagVal) return false;
      if (!q) return true;
      const hay = `${i.title || ''} ${i.subtitle || ''} ${i.category || ''} ${getCategoryLabel(activeType, i.category)} ${i.published_date || ''} ${i.extra_json || ''}`.toLowerCase();
      return hay.includes(q);
    });
    if (activeType === 'member') {
      list.sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || String(a.created_at || '').localeCompare(String(b.created_at || '')));
    } else {
      const getKey = (item) => String(item.published_date || item.created_at || '');
      const indexed = list.map((item, idx) => ({ item, idx }));
      indexed.sort((a, b) => {
        const keyCmp =
          getKey(a.item).localeCompare(getKey(b.item)) ||
          String(a.item.created_at || '').localeCompare(String(b.item.created_at || ''));
        if (keyCmp !== 0) return sortDir === 'oldest' ? keyCmp : -keyCmp;
        return sortDir === 'oldest' ? b.idx - a.idx : a.idx - b.idx;
      });
      list.splice(0, list.length, ...indexed.map((x) => x.item));
    }
    listCountBadge.textContent = adminLang === 'en' ? `${list.length} items` : `${list.length} 件`;
    if (!list.length) {
      const isEn = adminLang === 'en';
      const secLabel = isEn ? (EN_MAP.sections[activeType] || SECTION_CONFIG[activeType].label) : SECTION_CONFIG[activeType].label;
      if (q || tagVal) {
        const filterText = q ? q : getCategoryLabel(activeType, tagVal);
        itemsList.innerHTML = isEn
          ? `<p class="empty-state">No matching ${escapeHtml(secLabel)} found for "${escapeHtml(filterText)}".</p>`
          : `<p class="empty-state">「${escapeHtml(filterText)}」に一致する${secLabel}が見つかりませんでした。</p>`;
      } else {
        itemsList.innerHTML = isEn
          ? `<p class="empty-state">No ${escapeHtml(secLabel)} registered yet.<br/>You can add one from the form above.</p>`
          : `<p class="empty-state">まだ登録された${secLabel}はありません。<br/>上のフォームから追加できます。</p>`;
      }
      if (itemsPagination) {
        itemsPagination.innerHTML = '';
        itemsPagination.hidden = true;
      }
      return;
    }

    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pageItems = list.slice(startIdx, startIdx + PAGE_SIZE);

    const canReorder = activeType === 'member' && !q && !tagVal;

    itemsList.innerHTML = pageItems
      .map((item, idx) => {
        const globalIdx = startIdx + idx;
        const thumb = activeType === 'news'
          ? ''
          : item.image_url
            ? `<img class="item-thumb" src="${escapeHtml(item.image_url)}" alt="" />`
            : `<div class="item-thumb"></div>`;
        const metaRight = item.published_date ? escapeHtml(fmtListDate(item.published_date)) : '';
        const dragHandle = canReorder
          ? `<span class="drag-handle" title="ドラッグして並び替え" aria-hidden="true"><svg viewBox="0 0 12 20" width="12" height="20" fill="currentColor"><circle cx="3" cy="4" r="1.5"/><circle cx="9" cy="4" r="1.5"/><circle cx="3" cy="10" r="1.5"/><circle cx="9" cy="10" r="1.5"/><circle cx="3" cy="16" r="1.5"/><circle cx="9" cy="16" r="1.5"/></svg></span>`
          : '';
        let extraMeta = {};
        try { extraMeta = JSON.parse(item.extra_json || '{}'); } catch (_) {}
        const featuredBadge = activeType === 'work' && extraMeta.featured
          ? `<span class="item-badge is-featured">★ TOP #${Number(extraMeta.featuredOrder || 1)}</span>`
          : '';
        return `
          <div class="item-row${canReorder ? ' is-draggable' : ''}" data-id="${escapeHtml(item.id)}" data-idx="${globalIdx}" ${canReorder ? 'draggable="true"' : ''}>
            ${dragHandle}
            ${thumb}
            <div class="item-info">
              <div class="item-meta">
                <span class="item-badge">${escapeHtml(getCategoryLabel(activeType, item.category))}</span>
                ${featuredBadge}
                <span>${metaRight}</span>
              </div>
              <p class="item-title">${escapeHtml(item.title)}</p>
              ${item.subtitle ? `<p class="item-sub">${escapeHtml(item.subtitle)}</p>` : ''}
            </div>
            <div class="item-actions">
              <button type="button" class="btn-sm js-edit" data-id="${escapeHtml(item.id)}">編集</button>
              <button type="button" class="btn-sm is-danger js-delete" data-id="${escapeHtml(item.id)}" title="削除" aria-label="削除"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>
            </div>
          </div>`;
      })
      .join('');

    if (canReorder) {
      const commitReorder = async (fromIdx, toIdx) => {
        if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= list.length || toIdx >= list.length) return;
        const reordered = list.slice();
        const [moved] = reordered.splice(fromIdx, 1);
        reordered.splice(toIdx, 0, moved);
        reordered.forEach((m, i) => { m.sort_order = i + 1; });
        const others = allItems.filter((i) => i.type !== 'member');
        allItems = [...others, ...reordered];
        renderList();
        try {
          const res = await fetch('/api/items/reorder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ids: reordered.map((m) => m.id) }),
          });
          if (res.ok) {
            showStatus(adminLang === 'en' ? 'Member order updated!' : 'メンバーの並び順を更新しました！');
          } else {
            showStatus(adminLang === 'en' ? 'Failed to save member order.' : '並び順の保存に失敗しました。', true);
          }
        } catch (_) {
          showStatus(adminLang === 'en' ? 'Network error while saving order.' : '並び順の保存中に通信エラーが発生しました。', true);
        }
      };

      let dragFromIdx = null;
      itemsList.querySelectorAll('.item-row.is-draggable').forEach((row) => {
        row.addEventListener('dragstart', (e) => {
          dragFromIdx = Number(row.dataset.idx);
          row.classList.add('is-dragging');
          if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        });
        row.addEventListener('dragend', () => {
          row.classList.remove('is-dragging');
          itemsList.querySelectorAll('.is-drag-over').forEach((el) => el.classList.remove('is-drag-over'));
          dragFromIdx = null;
        });
        row.addEventListener('dragover', (e) => {
          e.preventDefault();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          if (dragFromIdx !== null && Number(row.dataset.idx) !== dragFromIdx) {
            row.classList.add('is-drag-over');
          }
        });
        row.addEventListener('dragleave', () => {
          row.classList.remove('is-drag-over');
        });
        row.addEventListener('drop', (e) => {
          e.preventDefault();
          row.classList.remove('is-drag-over');
          const toIdx = Number(row.dataset.idx);
          if (dragFromIdx !== null && dragFromIdx !== toIdx) {
            commitReorder(dragFromIdx, toIdx);
          }
        });
      });
    }

    itemsList.querySelectorAll('.js-edit').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = allItems.find((x) => x.id === btn.dataset.id);
        if (!found) return;
        itemId.value = found.id;
        renderCategoryOptions(found.category || itemCategory.options[0]?.value || '');
        itemDate.value = found.published_date || new Date().toISOString().slice(0, 10);
        itemTitle.value = found.title || '';
        let extra = {};
        try { extra = JSON.parse(found.extra_json || '{}'); } catch (_) { }
        if (itemNameEn) itemNameEn.value = extra.nameEn || '';
        if (itemWorkWebsite) itemWorkWebsite.value = extra.website || '';
        if (itemWorkLocation) itemWorkLocation.value = extra.location || '';
        if (itemWorkServices) itemWorkServices.value = extra.services || '';
        if (itemWorkFeatured) {
          itemWorkFeatured.checked = Boolean(extra.featured);
          if (workFeaturedOrderWrap) workFeaturedOrderWrap.hidden = !itemWorkFeatured.checked;
        }
        if (itemWorkFeaturedOrder) itemWorkFeaturedOrder.value = String(extra.featuredOrder || 1);
        applyImagePos(
          extra.imagePosX !== undefined ? extra.imagePosX : 50,
          extra.imagePosY !== undefined ? extra.imagePosY : 50
        );
        itemSubtitle.value = found.subtitle || '';
        itemBody.value = found.body || '';
        if (rteEditor) rteEditor.innerHTML = found.body || '';
        currentImageSizeKb = Number(found.image_size_kb) || 0;
        setPreviewImage(found.image_url || '');
        const isEn = adminLang === 'en';
        saveBtn.textContent = isEn ? 'Update' : '更新';
        cancelEditBtn.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    itemsList.querySelectorAll('.js-delete').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const isEn = adminLang === 'en';
        const targetItem = allItems.find((i) => String(i.id) === String(btn.dataset.id));
        const itemTitle = targetItem?.title ? `「${targetItem.title}」` : '';
        const ok = await openConfirmModal({
          title: isEn ? 'Confirm Delete' : '削除の確認',
          message: isEn
            ? `Are you sure you want to delete${targetItem?.title ? ` "${targetItem.title}"` : ' this item'}?`
            : `${itemTitle ? `${itemTitle}\n` : ''}この項目を削除してもよろしいですか？`,
        });
        if (!ok) return;
        try {
          const res = await fetch(`/api/items/${encodeURIComponent(btn.dataset.id)}`, {
            method: 'DELETE',
          });
          if (res.ok) {
            await loadItems();
            showStatus(isEn ? 'Deleted successfully.' : '削除しました。');
          } else {
            showStatus(isEn ? 'Failed to delete item.' : '削除に失敗しました。', true);
          }
        } catch (_) {
          showStatus(isEn ? 'Network error while deleting.' : '削除中に通信エラーが発生しました。', true);
        }
      });
    });

    if (itemsPagination) {
      if (totalPages <= 1) {
        itemsPagination.innerHTML = '';
        itemsPagination.hidden = true;
      } else {
        itemsPagination.hidden = false;
        let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>‹</button>`;
        for (let p = 1; p <= totalPages; p += 1) {
          html += `<button type="button" class="page-btn${p === currentPage ? ' is-active' : ''}" data-page="${p}">${p}</button>`;
        }
        html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>›</button>`;
        itemsPagination.innerHTML = html;
        itemsPagination.querySelectorAll('.page-btn[data-page]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = Number(btn.dataset.page);
            if (!Number.isFinite(target) || target < 1 || target > totalPages || target === currentPage) return;
            currentPage = target;
            renderList();
            document.querySelector('.cms-list-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
      }
    }
  }

  async function loadItems() {
    try {
      const res = await fetch('/api/items');
      const data = await res.json();
      allItems = Array.isArray(data?.items) ? data.items : [];
      renderCounts();
      if (activeType === 'dashboard') renderDashboard();
      else renderList();
    } catch (_) {
      itemsList.innerHTML = '<p class="empty-state">データの読み込みに失敗しました。</p>';
    }
  }

  // Smart adaptive client-side image compression: strictly <= 500 KB while preserving sharp quality
  function compressImage(file) {
    const MAX_BYTES = 500 * 1024;
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('File read failed'));
      reader.onload = () => {
        const dataUrlOrig = String(reader.result || '');
        if (file.size <= MAX_BYTES && /^image\/(jpeg|png|webp|gif)$/.test(file.type)) {
          return resolve({
            mimeType: file.type,
            dataBase64: dataUrlOrig.split(',')[1] || '',
          });
        }
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const tryEncode = (maxDim, quality, mime) => {
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              if (width >= height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, width, height);
            const url = canvas.toDataURL(mime, quality);
            const actualMime = (url.match(/^data:([^;]+);/) || [])[1] || mime;
            const b64 = url.split(',')[1] || '';
            const bytes = Math.floor((b64.length * 3) / 4);
            return { mimeType: actualMime, dataBase64: b64, bytes };
          };

          const attempts = [
            [1600, 0.88, 'image/webp'],
            [1600, 0.82, 'image/webp'],
            [1400, 0.80, 'image/webp'],
            [1280, 0.78, 'image/webp'],
            [1200, 0.74, 'image/webp'],
            [1080, 0.72, 'image/jpeg'],
          ];
          let best = null;
          for (const [dim, q, mime] of attempts) {
            const res = tryEncode(dim, q, mime);
            best = res;
            if (res.bytes <= MAX_BYTES) break;
          }
          resolve({ mimeType: best.mimeType, dataBase64: best.dataBase64 });
        };
        img.src = dataUrlOrig;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleFileUpload(file) {
    const isEn = adminLang === 'en';
    if (!file || !file.type.startsWith('image/')) {
      showStatus(isEn ? 'Please select an image file.' : '画像ファイルを選択してください。', true);
      return;
    }
    showStatus(isEn ? 'Optimizing and uploading image...' : '画像を最適化してアップロード中...');
    try {
      const { mimeType, dataBase64 } = await compressImage(file);
      const sizeKb = Math.max(1, Math.round(((dataBase64.length * 3) / 4) / 1024));
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mimeType, dataBase64 }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        showStatus(data?.error || (isEn ? 'Image upload failed.' : '画像のアップロードに失敗しました。'), true);
        return;
      }
      currentImageSizeKb = sizeKb;
      setPreviewImage(data.url);
      showStatus(isEn ? `Image uploaded! (${sizeKb} KB)` : `画像をアップロードしました！（${sizeKb} KB）`);
    } catch (_) {
      showStatus(isEn ? 'Failed to process image.' : '画像の処理に失敗しました。', true);
    }
  }

  uploadZone.addEventListener('click', (e) => {
    if (e.target.closest('#uploadPreviewWrap')) return;
    imageFileInput.click();
  });
  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('is-drag');
  });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('is-drag'));
  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('is-drag');
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFileUpload(file);
  });
  imageFileInput.addEventListener('change', () => {
    const file = imageFileInput.files?.[0];
    if (file) handleFileUpload(file);
    imageFileInput.value = '';
  });
  removeImgBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentImageSizeKb = 0;
    setPreviewImage('');
  });

  document.querySelectorAll('.side-link[data-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeType = btn.dataset.type;
      document.getElementById('adminSidebar')?.classList.remove('is-open');
      applySectionUI();
    });
  });

  document.getElementById('sidebarToggleBtn')?.addEventListener('click', () => {
    document.getElementById('adminSidebar')?.classList.toggle('is-open');
  });

  cancelEditBtn.addEventListener('click', resetForm);

  const previewBtn = document.getElementById('previewBtn');
  const livePreviewModal = document.getElementById('livePreviewModal');
  const livePreviewBody = document.getElementById('livePreviewBody');
  const closePreviewBtn = document.getElementById('closePreviewBtn');

  const closePreview = () => {
    if (livePreviewModal) livePreviewModal.hidden = true;
  };
  if (closePreviewBtn) closePreviewBtn.addEventListener('click', closePreview);
  if (livePreviewModal) {
    livePreviewModal.addEventListener('click', (e) => {
      if (e.target === livePreviewModal) closePreview();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && livePreviewModal && !livePreviewModal.hidden) closePreview();
  });

  if (previewBtn && livePreviewModal && livePreviewBody) {
    previewBtn.addEventListener('click', () => {
      syncRteToInput();
      const title = itemTitle.value.trim() || '（タイトル未入力）';
      const sub = itemSubtitle.value.trim();
      const catLabel = getCategoryLabel(activeType, itemCategory.value || activeType);
      const dateStr = SECTION_CONFIG[activeType].useDate ? fmtListDate(itemDate.value) : '';
      const imgUrl = itemImageUrl.value.trim();
      const posX = Number(itemImagePosX?.value ?? 50);
      const posY = Number(itemImagePosY?.value ?? 50);
      const bodyHtml = itemBody.value.trim() || '<p style="color:#888">（本文未入力）</p>';

      if (activeType === 'member') {
        const loc = itemCategory.value === 'partners' ? 'Tokyo' : 'Bangkok';
        const nameEn = itemNameEn ? itemNameEn.value.trim() : '';
        livePreviewBody.innerHTML = `
          <div class="pv-section-label">メンバー詳細カード（Webサイト表示プレビュー）</div>
          <div class="pv-member-card">
            <div class="pv-member-photo">
              ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="" style="object-position: ${posX}% ${posY}%" />` : '<div class="pv-no-img">No Image</div>'}
              <span class="pv-member-badge">プロフィール</span>
            </div>
            <div class="pv-member-detail">
              <span class="pv-member-role">${escapeHtml(sub || '役職未入力')} · ${loc}</span>
              <h2 class="pv-member-name">${escapeHtml(title)}${nameEn ? ` <small class="pv-member-en">${escapeHtml(nameEn)}</small>` : ''}</h2>
              <div class="pv-content">${bodyHtml}</div>
            </div>
          </div>`;
      } else if (activeType === 'news') {
        livePreviewBody.innerHTML = `
          <div class="pv-section-label">ニュース一覧での表示</div>
          <div class="pv-news-row">
            <span class="pv-news-date">${escapeHtml(dateStr || '2026/12/18')}</span>
            <span class="pv-news-pill">${escapeHtml(catLabel)}</span>
            <span class="pv-news-row-title">${escapeHtml(title)}</span>
          </div>
          <div class="pv-section-label" style="margin-top:8px;">ニュース詳細ページでの表示</div>
          <div class="pv-article-box">
            <div class="pv-meta">
              <span class="pv-news-pill">${escapeHtml(catLabel)}</span>
              <span>${escapeHtml(dateStr)}</span>
            </div>
            <h2 class="pv-title">${escapeHtml(title)}</h2>
            <div class="pv-content">${bodyHtml}</div>
          </div>`;
      } else if (activeType === 'blog') {
        const tmp = document.createElement('div');
        tmp.innerHTML = bodyHtml;
        const heads = Array.from(tmp.querySelectorAll('h2, h3, h4')).map((h) => h.textContent.trim()).filter(Boolean);
        const tocHtml = heads.length
          ? `<aside class="pv-sidebar-card">
               <div class="pv-sidebar-title">目次</div>
               <ol class="pv-toc-list">${heads.map((h, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${escapeHtml(h)}</li>`).join('')}</ol>
             </aside>`
          : '';
        livePreviewBody.innerHTML = `
          <div class="pv-meta">
            <span class="pv-badge">${escapeHtml(catLabel)}</span>
            <span>${escapeHtml(dateStr)}</span>
          </div>
          <h2 class="pv-title">${escapeHtml(title)}</h2>
          ${imgUrl ? `<div class="pv-hero"><img src="${escapeHtml(imgUrl)}" alt="" style="object-position: ${posX}% ${posY}%" /></div>` : ''}
          <div class="pv-two-col${tocHtml ? '' : ' is-single'}">
            <div class="pv-content">${bodyHtml}</div>
            ${tocHtml}
          </div>`;
      } else {
        const website = itemWorkWebsite ? itemWorkWebsite.value.trim() : '';
        const loc = itemWorkLocation ? itemWorkLocation.value.trim() : '';
        const services = itemWorkServices ? itemWorkServices.value.trim() : '';
        const showHero = activeType === 'work' && imgUrl;
        livePreviewBody.innerHTML = `
          <div class="pv-meta">
            <span class="pv-badge">${escapeHtml(catLabel)}</span>
          </div>
          <h2 class="pv-title">${escapeHtml(title)}</h2>
          ${showHero ? `<div class="pv-hero"><img src="${escapeHtml(imgUrl)}" alt="" style="object-position: ${posX}% ${posY}%" /></div>` : ''}
          <div class="pv-two-col">
            <div class="pv-content">${bodyHtml}</div>
            <aside class="pv-sidebar-card">
              <div class="pv-info-item"><small>会社名</small><p>${escapeHtml(sub || '—')}</p></div>
              ${activeType === 'work' && website ? `<div class="pv-info-item"><small>Webサイト</small><p>${escapeHtml(website)}</p></div>` : ''}
              ${loc ? `<div class="pv-info-item"><small>所在地</small><p>${escapeHtml(loc)}</p></div>` : ''}
              ${services ? `<div class="pv-info-item"><small>事業内容</small><p>${escapeHtml(services)}</p></div>` : ''}
            </aside>
          </div>`;
      }
      livePreviewModal.hidden = false;
    });
  }

  itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    syncRteToInput();
    saveBtn.disabled = true;
    const payload = {
      type: activeType,
      category: itemCategory.value,
      title: itemTitle.value.trim(),
      subtitle: itemSubtitle.value.trim(),
      body: itemBody.value.trim(),
      published_date: SECTION_CONFIG[activeType].useDate ? itemDate.value : '',
      image_url: itemImageUrl.value.trim(),
      image_size_kb: currentImageSizeKb,
      extra: (() => {
        const base = {
          imagePosX: Number(itemImagePosX?.value ?? 50),
          imagePosY: Number(itemImagePosY?.value ?? 50),
        };
        if (activeType === 'member' && itemNameEn && itemNameEn.value.trim()) {
          base.nameEn = itemNameEn.value.trim();
        }
        if (activeType === 'work' || activeType === 'voice') {
          base.website = itemWorkWebsite ? itemWorkWebsite.value.trim() : '';
          base.location = itemWorkLocation ? itemWorkLocation.value.trim() : '';
          base.services = itemWorkServices ? itemWorkServices.value.trim() : '';
        }
        if (activeType === 'work') {
          base.featured = Boolean(itemWorkFeatured?.checked);
          base.featuredOrder = base.featured ? Number(itemWorkFeaturedOrder?.value || 1) : 0;
        }
        return base;
      })(),
    };

    try {
      const isEdit = Boolean(itemId.value);
      const url = isEdit ? `/api/items/${encodeURIComponent(itemId.value)}` : '/api/items';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showStatus(data?.error || (adminLang === 'en' ? 'Failed to save.' : '保存に失敗しました。'), true);
      } else {
        resetForm();
        await loadItems();
        showStatus(
          adminLang === 'en'
            ? (isEdit ? 'Changes saved!' : 'Published! Live on the website.')
            : (isEdit ? '変更を保存しました！' : '公開しました！Webサイトに反映されます。')
        );
      }
    } catch (_) {
      showStatus(adminLang === 'en' ? 'Network error occurred.' : '通信エラーが発生しました。', true);
    } finally {
      saveBtn.disabled = false;
    }
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const loginUserEl = document.getElementById('loginUser');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUserEl ? loginUserEl.value.trim() : '',
          password: loginPassword.value,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        loginPassword.value = '';
        loginScreen.hidden = true;
        adminApp.hidden = false;
        applyAdminLang();
        applySectionUI();
        await loadItems();
      } else {
        loginError.textContent = data?.error || (adminLang === 'en' ? 'Login failed.' : 'ログインに失敗しました。');
        loginError.hidden = false;
      }
    } catch (_) {
      loginError.textContent = adminLang === 'en' ? 'Network error. Please check your connection and try again.' : '通信エラーが発生しました。接続を確認して再度お試しください。';
      loginError.hidden = false;
    }
  });

  logoutBtn.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    adminApp.hidden = true;
    loginScreen.hidden = false;
  });

  // Initial auth check
  (async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data?.authenticated) {
        loginScreen.hidden = true;
        adminApp.hidden = false;
        applyAdminLang();
        applySectionUI();
        await loadItems();
      } else {
        loginScreen.hidden = false;
        adminApp.hidden = true;
      }
    } catch (_) {
      loginScreen.hidden = false;
      adminApp.hidden = true;
    }
  })();
})();
