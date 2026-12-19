/* ==========================================================================
   AZ5 Office Mode — Skin: Canva Design Studio (18 Pages + Scroll Filmstrip)
   ========================================================================== */
(function (global) {
  'use strict';

  var RAIL_TABS = [
    { id: 'design', label: 'Thiết kế', icon: 'cvTemplates' },
    { id: 'elements', label: 'Thành phần', icon: 'cvElements' },
    { id: 'text', label: 'Văn bản', icon: 'psType' },
    { id: 'brand', label: 'Thương hiệu', icon: 'cvBrand' },
    { id: 'uploads', label: 'Tải lên', icon: 'cvUploads' },
    { id: 'tools', label: 'Công cụ', icon: 'psBrush' },
    { id: 'projects', label: 'Dự án', icon: 'cvProjects' },
    { id: 'apps', label: 'Ứng dụng', icon: 'cvApps' }
  ];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildCanvaArtworkSvg(slide, pack, idx) {
    var accent = (pack && pack.ps && pack.ps.accentColor) || '#8b3dff';
    var badge = (slide && (slide.tag || slide.badge)) || ('Trang ' + (idx + 1));
    var stat = (slide && (slide.chartTitle || slide.stats)) || 'Chỉ số trọng tâm 2026';
    var bars = (slide && Array.isArray(slide.chartBars) && slide.chartBars.length) ? slide.chartBars : [{ val: 45 }, { val: 68 }, { val: 84 }, { val: 96 }];
    var maxV = 1;
    for (var m = 0; m < bars.length; m++) if (bars[m].val > maxV) maxV = bars[m].val;
    var barColors = ['#8b3dff', '#00c4cc', '#6366f1', '#10b981', '#f59e0b'];
    var barSvg = '';
    var step = 240 / Math.max(1, bars.length);
    for (var k = 0; k < bars.length; k++) {
      var bh = Math.max(14, Math.round((bars[k].val / maxV) * 76));
      var bx = Math.round(38 + step * k + step * 0.25);
      barSvg += '<rect x="' + bx + '" y="' + (154 - bh) + '" width="30" height="' + bh + '" rx="3" fill="' + barColors[k % barColors.length] + '"/>';
    }
    return (
      '<svg viewBox="0 0 320 220" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<rect x="0" y="0" width="320" height="220" rx="8" fill="#f8fafc"/>' +
        '<circle cx="265" cy="45" r="56" fill="' + escHtml(accent) + '" opacity="0.16"/>' +
        '<circle cx="62" cy="180" r="46" fill="#00c4cc" opacity="0.14"/>' +
        '<rect x="24" y="24" width="120" height="20" rx="10" fill="' + escHtml(accent) + '" opacity="0.14"/>' +
        '<text x="84" y="37" font-size="10" font-weight="700" fill="' + escHtml(accent) + '" text-anchor="middle">' + escHtml(badge) + '</text>' +
        '<rect x="24" y="64" width="272" height="104" rx="6" fill="#ffffff" stroke="#e2e8f0"/>' +
        barSvg +
        '<text x="160" y="196" font-size="10.5" font-weight="600" fill="#334155" text-anchor="middle">' + escHtml(stat) + '</text>' +
      '</svg>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var pages = (pack && Array.isArray(pack.slides) && pack.slides.length) ? pack.slides.slice() : [
      { title: 'Ấn phẩm Truyền thông & Báo cáo Trực quan', badge: 'Trang 1', bullets: ['Tổng hợp số liệu & Thiết kế chiến dịch 2027'], stats: 'Chính thức 2026' }
    ];
    while (pages.length < 18) {
      var n = pages.length + 1;
      pages.push({
        title: 'Trang thiết kế #' + n + ' — Bố cục trình bày',
        badge: 'Layout ' + n,
        bullets: ['Nội dung đồ họa trực quan cho đề mục ' + n],
        stats: 'Phiên bản chuẩn'
      });
    }

    var activeIdx = 0;
    var zoomPct = 62;

    var railHtml = '';
    for (var r = 0; r < RAIL_TABS.length; r++) {
      var t = RAIL_TABS[r];
      railHtml += '<button class="cv-rail-btn' + (r === 0 ? ' active' : '') + '" data-rail="' + t.id + '">' + api.icon(t.icon, 18, r === 0 ? '#8b3dff' : '#475569') + '<span>' + t.label + '</span></button>';
    }

    rootEl.innerHTML =
      '<div class="cv-topbar">' +
        '<div class="cv-top-left">' +
          '<div id="cv-home-btn" style="display:flex;align-items:center;gap:6px;cursor:pointer;" title="Canva Studio (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('canva') + '<strong style="font-size:14px;">Canva</strong></div>' +
          '<span class="cv-top-item">Tệp</span>' +
          '<span class="cv-top-item">Đổi kích thước</span>' +
          '<span class="cv-edit-pill">Đang chỉnh sửa</span>' +
          '<span class="cv-title-txt" id="cv-doc-title">' + escHtml(api.getFilename()) + '</span>' +
        '</div>' +
        '<div class="cv-top-right">' +
          '<button class="cv-top-btn" id="cv-add-frame-btn" title="Vẽ thêm khung hình trên canvas">' + api.icon('imageInsert', 14, '#ffffff') + ' Thêm khung</button>' +
          '<button class="cv-top-btn">Xem trước</button>' +
          '<button class="cv-share-white">Chia sẻ</button>' +
        '</div>' +
      '</div>' +
      '<div class="cv-body">' +
        '<div class="cv-rail" id="cv-rail">' + railHtml + '</div>' +
        '<div class="cv-center-col">' +
          '<div class="cv-canvas-stage" id="cv-canvas-stage">' +
            '<div class="cv-artboard" id="cv-artboard">' +
              '<div style="flex:1;padding-right:16px;display:flex;flex-direction:column;justify-content:center;">' +
                '<div id="cv-art-badge" style="display:inline-block;align-self:flex-start;background:#f3e8ff;color:#7e22ce;font-size:10px;font-weight:700;padding:3px 10px;border-radius:99px;margin-bottom:8px;"></div>' +
                '<div class="cv-art-h1" id="cv-art-title" contenteditable="true"></div>' +
                '<div class="cv-art-sub" id="cv-art-sub" contenteditable="true"></div>' +
                '<div class="cv-art-cta" id="cv-art-cta">Xem chi tiết báo cáo →</div>' +
              '</div>' +
              '<div class="cv-art-media az5-slot" id="cv-art-media" data-slot-id="cv-main-media" data-slot-label="Khung đồ họa Canva" data-video-slot="canvas"></div>' +
            '</div>' +
            '<button class="cv-add-sec-btn" id="cv-add-page-btn">+ Thêm trang thiết kế mới</button>' +
            '<div class="cv-filmstrip" id="cv-filmstrip"></div>' +
          '</div>' +
        '</div>' +
        '<div class="cv-preview-pane">' +
          '<div class="cv-prev-head"><span>Xem trước bố cục</span><span style="font-size:11px;color:#64748b;">16:9 / Di động</span></div>' +
          '<div class="cv-mobile-mockup">' +
            '<div style="font-size:11px;font-weight:700;color:#1e293b;margin-bottom:4px;" id="cv-prev-title"></div>' +
            '<div style="font-size:10px;color:#64748b;margin-bottom:8px;" id="cv-prev-sub"></div>' +
            '<div class="az5-slot" id="cv-preview-slot" data-slot-id="cv-preview-slot" data-slot-label="Xem trước di động Canva" data-video-slot="preview" style="height:140px;border-radius:6px;overflow:hidden;border:1px solid #e2e8f0;background:#fff;"></div>' +
          '</div>' +
          '<button class="cv-publish-purple">Xuất bản thiết kế</button>' +
        '</div>' +
      '</div>' +
      '<div class="cv-statusbar">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          '<span>Ghi chú</span>' +
          '<span>Bộ đếm giờ</span>' +
        '</div>' +
        '<div id="cv-status-right" style="display:flex;align-items:center;gap:10px;">' +
          '<input type="range" id="cv-zoom-slider" min="35" max="120" value="62" style="width:76px"/>' +
          '<span id="cv-zoom-label">62%</span>' +
          '<span class="cv-page-nav" id="cv-page-text">Pages 1 / ' + pages.length + '</span>' +
        '</div>' +
      '</div>';

    var stageEl = document.getElementById('cv-canvas-stage');
    var artboard = document.getElementById('cv-artboard');
    var badgeEl = document.getElementById('cv-art-badge');
    var titleEl = document.getElementById('cv-art-title');
    var subEl = document.getElementById('cv-art-sub');
    var mediaEl = document.getElementById('cv-art-media');
    var prevTitle = document.getElementById('cv-prev-title');
    var prevSub = document.getElementById('cv-prev-sub');
    var prevSlot = document.getElementById('cv-preview-slot');
    var filmstrip = document.getElementById('cv-filmstrip');
    var pageText = document.getElementById('cv-page-text');
    var zoomSlider = document.getElementById('cv-zoom-slider');
    var zoomLabel = document.getElementById('cv-zoom-label');
    var statusRight = document.getElementById('cv-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('cv-home-btn'));
    api.bindTouchBoss(document.getElementById('cv-doc-title'));

    function renderFilmstrip() {
      var html = '';
      for (var i = 0; i < pages.length; i++) {
        var p = pages[i];
        html +=
          '<div class="cv-thumb' + (i === activeIdx ? ' active' : '') + '" data-pg-idx="' + i + '" style="flex-shrink:0;">' +
            '<div class="cv-thumb-box" style="padding:4px;font-size:8.5px;overflow:hidden;">' + escHtml((i + 1) + ' — ' + p.title) + '</div>' +
          '</div>';
      }
      filmstrip.innerHTML = html;
      var thumbs = filmstrip.querySelectorAll('.cv-thumb');
      for (var j = 0; j < thumbs.length; j++) {
        thumbs[j].addEventListener('click', function () {
          activeIdx = parseInt(this.getAttribute('data-pg-idx'), 10) || 0;
          renderActivePage();
        });
      }
    }

    function renderActivePage() {
      var p = pages[activeIdx];
      var subText = p.subtitle || ((p.bullets && p.bullets.length) ? p.bullets.slice(0, 2).join(' • ') : (p.notes || ''));
      if (badgeEl) badgeEl.textContent = p.tag || p.badge || ('Trang ' + (activeIdx + 1));
      if (titleEl) titleEl.textContent = p.title || '';
      if (subEl) subEl.textContent = subText;
      if (prevTitle) prevTitle.textContent = p.title || '';
      if (prevSub) prevSub.textContent = subText;
      var svgMarkup = buildCanvaArtworkSvg(p, pack, activeIdx);
      if (mediaEl) mediaEl.innerHTML = svgMarkup;
      if (prevSlot) prevSlot.innerHTML = svgMarkup;
      if (pageText) pageText.textContent = 'Pages ' + (activeIdx + 1) + ' / ' + pages.length;

      var thumbs = filmstrip.querySelectorAll('.cv-thumb');
      for (var j = 0; j < thumbs.length; j++) {
        thumbs[j].classList.toggle('active', j === activeIdx);
      }
    }

    if (titleEl) {
      titleEl.addEventListener('input', function () {
        pages[activeIdx].title = titleEl.textContent;
        if (prevTitle) prevTitle.textContent = titleEl.textContent;
      });
    }
    if (zoomSlider) {
      zoomSlider.addEventListener('input', function () {
        zoomPct = parseInt(zoomSlider.value, 10) || 62;
        if (zoomLabel) zoomLabel.textContent = zoomPct + '%';
        if (artboard) {
          var scale = Math.max(0.55, Math.min(1.25, zoomPct / 62));
          artboard.style.transform = 'scale(' + scale.toFixed(2) + ')';
        }
      });
    }

    document.getElementById('cv-add-frame-btn').addEventListener('click', function () {
      api.startDrawRegion();
    });
    document.getElementById('cv-add-page-btn').addEventListener('click', function () {
      pages.push({
        title: 'Trang thiết kế mới #' + (pages.length + 1),
        badge: 'Mới tạo',
        bullets: ['Bố cục trình bày bổ sung'],
        stats: 'Bản nháp'
      });
      activeIdx = pages.length - 1;
      renderFilmstrip();
      renderActivePage();
    });

    var railBtns = rootEl.querySelectorAll('#cv-rail .cv-rail-btn');
    for (var rb = 0; rb < railBtns.length; rb++) {
      railBtns[rb].addEventListener('click', function () {
        for (var k = 0; k < railBtns.length; k++) railBtns[k].classList.remove('active');
        this.classList.add('active');
      });
    }

    renderFilmstrip();
    renderActivePage();
    api.syncSlots();

    return {
      customSlotHost: stageEl,
      dragBarTitle: 'Khung Canvas Canva',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dt = document.getElementById('cv-doc-title');
        if (dt) dt.textContent = api.getFilename();
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('canva', {
    id: 'canva',
    name: 'Canva',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
