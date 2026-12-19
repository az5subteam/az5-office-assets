/* ==========================================================================
   AZ5 Office Mode — Skin: Microsoft PowerPoint (18 Slides + Live Visuals)
   ========================================================================== */
(function (global) {
  'use strict';

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildSlideChartSvg(slide, pack, idx) {
    var barsList = (slide && Array.isArray(slide.chartBars) && slide.chartBars.length) ? slide.chartBars : null;
    var labels = barsList ? barsList.map(function (b) { return b.label; }) : ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    var vals = barsList ? barsList.map(function (b) { return b.val; }) : [42, 48, 54, 62, 70, 78];
    var maxV = 1;
    for (var i = 0; i < vals.length; i++) if (vals[i] > maxV) maxV = vals[i];

    var n = Math.max(1, labels.length);
    var step = 320 / n;
    var bw = Math.min(38, Math.max(22, Math.round(step * 0.52)));
    var bars = '';
    for (var j = 0; j < n; j++) {
      var cx = 34 + step * j + step * 0.5;
      var h = Math.max(12, Math.round((vals[j] / maxV) * 110));
      var rx = Math.round(cx - bw / 2);
      bars += '<rect x="' + rx + '" y="' + (152 - h) + '" width="' + bw + '" height="' + h + '" rx="3" fill="' + (j % 2 === 0 ? '#b7472a' : '#d97706') + '"/>';
      bars += '<text x="' + Math.round(cx) + '" y="' + (146 - h) + '" font-size="9.5" font-weight="600" fill="#334155" text-anchor="middle">' + vals[j] + '</text>';
      bars += '<text x="' + Math.round(cx) + '" y="168" font-size="10" fill="#64748b" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
    }
    var cTitle = (slide && slide.chartTitle) || (slide && (slide.tag || slide.badge)) || ('Biểu đồ Slide ' + (idx + 1));
    return (
      '<svg viewBox="0 0 380 190" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="190" y="18" font-size="10.5" font-weight="700" fill="#1e293b" text-anchor="middle">' + escHtml(cTitle) + '</text>' +
        '<line x1="30" y1="30" x2="30" y2="152" stroke="#cbd5e1" stroke-width="1"/>' +
        '<line x1="30" y1="152" x2="365" y2="152" stroke="#94a3b8" stroke-width="1"/>' +
        bars +
      '</svg>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var slides = (pack && Array.isArray(pack.slides) && pack.slides.length) ? pack.slides.slice() : [
      { title: 'BÁO CÁO TỔNG HỢP ĐIỀU HÀNH Q4/2026', badge: 'Slide bìa', bullets: ['Tổng quan hoạt động trọng tâm Quý IV/2026', 'Định hướng kế hoạch hành động năm 2027'], note: 'Trình bày tóm tắt mục tiêu cuộc họp.' }
    ];
    while (slides.length < 18) {
      var n = slides.length + 1;
      slides.push({
        title: 'Chuyên đề trình bày số ' + n,
        badge: 'Phần ' + n,
        bullets: ['Tổng hợp kết quả thực hiện chỉ tiêu giai đoạn', 'Kiến nghị giải pháp tối ưu vận hành'],
        note: 'Ghi chú trình bày cho slide ' + n + '.'
      });
    }

    var activeIdx = 0;

    rootEl.innerHTML =
      '<div class="ppt-titlebar">' +
        '<div class="xl-tb-left">' +
          '<span class="xl-app-svg">' + api.getAppIconSvg('powerpoint') + '</span>' +
          '<div class="xl-autosave"><span>Tự động lưu</span><span class="xl-toggle-track" style="background:rgba(255,255,255,0.3)"><span style="display:block;width:11px;height:11px;border-radius:50%;background:#fff;margin-left:14px"></span></span></div>' +
          '<button class="xl-icon-btn" id="ppt-save-btn" title="Lưu bài thuyết trình (Chạm đúp ẩn nhanh)">' + api.icon('save', 14, '#ffffff') + '</button>' +
          '<button class="xl-icon-btn" title="Trình chiếu từ đầu">' + api.icon('playStart', 14, '#ffffff') + '</button>' +
        '</div>' +
        '<div class="ppt-doc-pill" id="ppt-doc-title">' + escHtml(api.getFilename()) + ' — PowerPoint</div>' +
        '<div class="xl-tb-right">' +
          '<div class="ppt-search-box">' + api.icon('search', 12, '#ffffff') + '<span>Tìm kiếm (Alt+Q)</span></div>' +
          '<button class="ppt-share-btn">Chia sẻ</button>' +
          '<span class="xl-avatar">PT</span>' +
        '</div>' +
      '</div>' +
      '<div class="ppt-ribbon-tabs">' +
        '<button class="ppt-rtab">Tệp</button>' +
        '<button class="ppt-rtab active">Trang đầu</button>' +
        '<button class="ppt-rtab">Chèn</button>' +
        '<button class="ppt-rtab">Vẽ</button>' +
        '<button class="ppt-rtab">Thiết kế</button>' +
        '<button class="ppt-rtab">Chuyển tiếp</button>' +
        '<button class="ppt-rtab">Hoạt hình</button>' +
        '<button class="ppt-rtab">Trình chiếu</button>' +
        '<button class="ppt-rtab">Xem lại</button>' +
        '<button class="ppt-rtab">Xem</button>' +
      '</div>' +
      '<div class="ppt-ribbon-bar">' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg">' + api.icon('paste', 20, '#b7472a') + '<span>Dán</span></button><div class="xl-rgroup-col"><button class="xl-rbtn">' + api.icon('cut', 13, '#444') + ' Cắt</button><button class="xl-rbtn">' + api.icon('copy', 13, '#444') + ' Chép</button></div></div><div class="xl-rgroup-label">Bảng tạm</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg" id="ppt-new-slide-btn">' + api.icon('newSlide', 20, '#b7472a') + '<span>Slide mới</span></button><div class="xl-rgroup-col"><button class="xl-rbtn">Bố cục</button><button class="xl-rbtn">Đặt lại</button></div></div><div class="xl-rgroup-label">Trang chiếu</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><div class="xl-rgroup-row"><select class="xl-rselect" style="width:98px"><option>Segoe UI</option><option>Calibri Light</option></select><select class="xl-rselect" style="width:42px"><option>24</option><option>28</option><option>18</option></select></div><div class="xl-rgroup-row"><button class="xl-rbtn"><strong>B</strong></button><button class="xl-rbtn"><em>I</em></button><button class="xl-rbtn"><u>U</u></button></div></div></div><div class="xl-rgroup-label">Phông chữ</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg">' + api.icon('alignLeft', 18, '#b7472a') + '<span>Canh lề</span></button><button class="xl-rbtn-lg">' + api.icon('wrapText', 18, '#b7472a') + '<span>Danh sách</span></button></div><div class="xl-rgroup-label">Đoạn văn</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg" id="ppt-insert-visual-btn" title="Vẽ khung minh họa mới trên slide">' + api.icon('chartInsert', 20, '#b7472a') + '<span>Chèn biểu đồ</span></button><button class="xl-rbtn-lg">' + api.icon('shapes', 20, '#b7472a') + '<span>Hình khối</span></button></div><div class="xl-rgroup-label">Vẽ &amp; Minh họa</div></div>' +
      '</div>' +
      '<div class="ppt-qat-bar"><span>Trình chiếu nhanh</span><span style="color:#64748b">|</span><span>Khung hình 16:9</span></div>' +
      '<div class="ppt-body">' +
        '<div class="ppt-sidebar" id="ppt-sidebar"></div>' +
        '<div class="ppt-canvas-col">' +
          '<div class="ppt-ruler-h"><span>5 • 4 • 3 • 2 • 1 • 0 • 1 • 2 • 3 • 4 • 5</span></div>' +
          '<div class="ppt-stage" id="ppt-stage">' +
            '<div class="ppt-slide" id="ppt-slide">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                '<span id="ppt-slide-badge" style="font-size:10px;font-weight:700;color:#b7472a;text-transform:uppercase;letter-spacing:0.5px;"></span>' +
                '<span style="font-size:10px;color:#64748b;">' + escHtml((pack && pack.orgName) || 'Tài liệu trình bày nội bộ') + '</span>' +
              '</div>' +
              '<div class="ppt-slide-title" id="ppt-slide-title" contenteditable="true"></div>' +
              '<div class="ppt-slide-grid">' +
                '<div class="ppt-slide-bullets" id="ppt-slide-bullets" contenteditable="true"></div>' +
                '<div class="ppt-slide-visual az5-slot" id="ppt-slide-visual" data-slot-id="ppt-slide-media" data-slot-label="Khung biểu đồ Slide" data-video-slot="chart"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ppt-notes-bar" id="ppt-notes-bar" contenteditable="true"></div>' +
        '</div>' +
      '</div>' +
      '<div class="ppt-statusbar">' +
        '<span id="ppt-status-left">Slide 1 of ' + slides.length + ' • Tiếng Việt</span>' +
        '<div id="ppt-status-right" style="display:flex;align-items:center;gap:10px;"><span>74%</span></div>' +
      '</div>';

    var sidebar = document.getElementById('ppt-sidebar');
    var stageEl = document.getElementById('ppt-stage');
    var badgeEl = document.getElementById('ppt-slide-badge');
    var titleEl = document.getElementById('ppt-slide-title');
    var bulletsEl = document.getElementById('ppt-slide-bullets');
    var visualEl = document.getElementById('ppt-slide-visual');
    var notesEl = document.getElementById('ppt-notes-bar');
    var statusLeft = document.getElementById('ppt-status-left');
    var statusRight = document.getElementById('ppt-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('ppt-save-btn'));
    api.bindTouchBoss(document.getElementById('ppt-doc-title'));

    function renderThumbnails() {
      var html = '';
      for (var i = 0; i < slides.length; i++) {
        var sl = slides[i];
        html +=
          '<div class="ppt-thumb-item' + (i === activeIdx ? ' active' : '') + '" data-slide-idx="' + i + '">' +
            '<span class="ppt-thumb-num">' + (i + 1) + '</span>' +
            '<div class="ppt-thumb-card">' +
              '<div class="ppt-thumb-title">' + escHtml(sl.title) + '</div>' +
              '<div style="display:flex;gap:4px;margin-top:4px;align-items:flex-end;">' +
                '<div style="flex:1;height:14px;background:#f1f5f9;border-radius:1px;"></div>' +
                '<div style="width:20px;height:14px;background:#fee2e2;border:1px solid #fca5a5;border-radius:1px;"></div>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
      sidebar.innerHTML = html;
      var items = sidebar.querySelectorAll('.ppt-thumb-item');
      for (var j = 0; j < items.length; j++) {
        items[j].addEventListener('click', function () {
          activeIdx = parseInt(this.getAttribute('data-slide-idx'), 10) || 0;
          renderActiveSlide();
        });
      }
    }

    function renderActiveSlide() {
      var sl = slides[activeIdx];
      if (badgeEl) badgeEl.textContent = sl.tag || sl.badge || ('Slide ' + (activeIdx + 1));
      if (titleEl) titleEl.textContent = sl.title || '';
      if (bulletsEl) {
        var bHtml = '';
        if (sl.subtitle) {
          bHtml += '<div style="font-size:12px;color:#475569;font-style:italic;margin-bottom:8px;">' + escHtml(sl.subtitle) + '</div>';
        }
        bHtml += '<ul>';
        var bList = sl.bullets || [];
        for (var i = 0; i < bList.length; i++) {
          bHtml += '<li>' + escHtml(bList[i]) + '</li>';
        }
        bHtml += '</ul>';
        bulletsEl.innerHTML = bHtml;
      }
      if (visualEl) visualEl.innerHTML = buildSlideChartSvg(sl, pack, activeIdx);
      if (notesEl) notesEl.textContent = 'Ghi chú diễn giả (Slide ' + (activeIdx + 1) + '): ' + (sl.notes || sl.note || '');
      if (statusLeft) statusLeft.textContent = 'Slide ' + (activeIdx + 1) + ' of ' + slides.length + ' • Tiếng Việt';

      var items = sidebar.querySelectorAll('.ppt-thumb-item');
      for (var j = 0; j < items.length; j++) {
        items[j].classList.toggle('active', j === activeIdx);
      }
    }

    if (titleEl) {
      titleEl.addEventListener('input', function () {
        slides[activeIdx].title = titleEl.textContent;
        var cardTitle = sidebar.querySelector('.ppt-thumb-item[data-slide-idx="' + activeIdx + '"] .ppt-thumb-title');
        if (cardTitle) cardTitle.textContent = slides[activeIdx].title;
      });
    }

    document.getElementById('ppt-insert-visual-btn').addEventListener('click', function () {
      api.startDrawRegion();
    });
    document.getElementById('ppt-new-slide-btn').addEventListener('click', function () {
      slides.push({
        title: 'Slide bổ sung #' + (slides.length + 1),
        badge: 'Mới tạo',
        bullets: ['Nhập nội dung tóm tắt ý chính...', 'Cập nhật biểu đồ minh họa liên quan'],
        note: 'Slide mới thêm trong phiên trình bày.'
      });
      activeIdx = slides.length - 1;
      renderThumbnails();
      renderActiveSlide();
    });

    var rtabs = rootEl.querySelectorAll('.ppt-rtab');
    for (var rt = 0; rt < rtabs.length; rt++) {
      rtabs[rt].addEventListener('click', function () {
        for (var k = 0; k < rtabs.length; k++) rtabs[k].classList.remove('active');
        this.classList.add('active');
      });
    }

    renderThumbnails();
    renderActiveSlide();
    api.syncSlots();

    return {
      customSlotHost: stageEl,
      dragBarTitle: 'Khung nội dung PowerPoint',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dt = document.getElementById('ppt-doc-title');
        if (dt) dt.textContent = api.getFilename() + ' — PowerPoint';
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('powerpoint', {
    id: 'powerpoint',
    name: 'Microsoft PowerPoint',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
