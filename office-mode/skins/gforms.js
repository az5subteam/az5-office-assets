/* ==========================================================================
   AZ5 Office Mode — Skin: Google Forms (4 Sections / 18+ Questions / Responses)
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

  function buildFlowchartSvg(pack) {
    var title = (pack && pack.deptName) || 'Quy trình phối hợp & Đánh giá';
    return (
      '<svg viewBox="0 0 540 280" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<rect x="0" y="0" width="540" height="280" fill="#f8f9fa"/>' +
        '<text x="270" y="24" font-size="12" font-weight="600" fill="#202124" text-anchor="middle">' + escHtml(title) + ' — Sơ đồ tổng hợp</text>' +
        '<rect x="34" y="48" width="130" height="54" rx="8" fill="#ede7f6" stroke="#673ab7" stroke-width="1.5"/>' +
        '<text x="99" y="72" font-size="11" font-weight="600" fill="#4527a0" text-anchor="middle">1. Tiếp nhận thông tin</text>' +
        '<text x="99" y="88" font-size="9.5" fill="#5e35b1" text-anchor="middle">Đầu vào &amp; Phân loại</text>' +
        '<line x1="164" y1="75" x2="202" y2="75" stroke="#673ab7" stroke-width="1.5"/>' +
        '<rect x="204" y="48" width="132" height="54" rx="8" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>' +
        '<text x="270" y="72" font-size="11" font-weight="600" fill="#174ea6" text-anchor="middle">2. Xử lý &amp; Đối soát</text>' +
        '<text x="270" y="88" font-size="9.5" fill="#1a73e8" text-anchor="middle">Kiểm tra chéo chỉ tiêu</text>' +
        '<line x1="336" y1="75" x2="374" y2="75" stroke="#1a73e8" stroke-width="1.5"/>' +
        '<rect x="376" y="48" width="130" height="54" rx="8" fill="#e6f4ea" stroke="#1e8e3e" stroke-width="1.5"/>' +
        '<text x="441" y="72" font-size="11" font-weight="600" fill="#137333" text-anchor="middle">3. Phê duyệt &amp; Lưu</text>' +
        '<text x="441" y="88" font-size="9.5" fill="#1e8e3e" text-anchor="middle">Hoàn tất SLA 24h</text>' +
        '<rect x="34" y="128" width="472" height="126" rx="8" fill="#ffffff" stroke="#dadce0"/>' +
        '<text x="52" y="150" font-size="10.5" font-weight="600" fill="#3c4043">Chỉ số hoàn thành mẫu minh họa theo kỳ:</text>' +
        '<rect x="64" y="182" width="52" height="50" rx="3" fill="#673ab7"/><text x="90" y="246" font-size="9.5" fill="#5f6368" text-anchor="middle">T9</text>' +
        '<rect x="158" y="170" width="52" height="62" rx="3" fill="#7e57c2"/><text x="184" y="246" font-size="9.5" fill="#5f6368" text-anchor="middle">T10</text>' +
        '<rect x="252" y="158" width="52" height="74" rx="3" fill="#1a73e8"/><text x="278" y="246" font-size="9.5" fill="#5f6368" text-anchor="middle">T11</text>' +
        '<rect x="346" y="146" width="52" height="86" rx="3" fill="#1e8e3e"/><text x="372" y="246" font-size="9.5" fill="#5f6368" text-anchor="middle">T12</text>' +
        '<rect x="436" y="164" width="52" height="68" rx="3" fill="#f59e0b"/><text x="462" y="246" font-size="9.5" fill="#5f6368" text-anchor="middle">KH</text>' +
      '</svg>'
    );
  }

  function buildPieChartSvg(formsPack) {
    var items = (formsPack && formsPack.pieSummary) || [
      { label: 'Rất hài lòng / Đạt chuẩn', pct: 46, color: '#673ab7' },
      { label: 'Tốt / Đáp ứng yêu cầu', pct: 34, color: '#1a73e8' },
      { label: 'Bình thường / Cần tối ưu', pct: 14, color: '#f59e0b' },
      { label: 'Chưa đạt / Kiến nghị thêm', pct: 6, color: '#ea4335' }
    ];
    var legend = '';
    for (var i = 0; i < items.length; i++) {
      var y = 48 + i * 28;
      legend += '<rect x="195" y="' + (y - 9) + '" width="10" height="10" rx="2" fill="' + escHtml(items[i].color) + '"/>';
      legend += '<text x="212" y="' + y + '" font-size="10.5" fill="#202124">' + escHtml(items[i].label) + ' (' + items[i].pct + '%)</text>';
    }
    return (
      '<svg viewBox="0 0 420 185" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="16" y="22" font-size="11.5" font-weight="600" fill="#202124">Tổng hợp tỷ lệ đánh giá phản hồi</text>' +
        '<circle cx="96" cy="105" r="56" fill="none" stroke="#673ab7" stroke-width="26" stroke-dasharray="162 190" transform="rotate(-90 96 105)"/>' +
        '<circle cx="96" cy="105" r="56" fill="none" stroke="#1a73e8" stroke-width="26" stroke-dasharray="120 232" stroke-dashoffset="-162" transform="rotate(-90 96 105)"/>' +
        '<circle cx="96" cy="105" r="56" fill="none" stroke="#f59e0b" stroke-width="26" stroke-dasharray="49 303" stroke-dashoffset="-282" transform="rotate(-90 96 105)"/>' +
        '<circle cx="96" cy="105" r="56" fill="none" stroke="#ea4335" stroke-width="26" stroke-dasharray="22 330" stroke-dashoffset="-331" transform="rotate(-90 96 105)"/>' +
        '<circle cx="96" cy="105" r="34" fill="#ffffff"/>' +
        '<text x="96" y="109" font-size="12" font-weight="700" fill="#202124" text-anchor="middle">100%</text>' +
        legend +
      '</svg>'
    );
  }

  function buildBarChartSvg(formsPack) {
    var items = (formsPack && formsPack.barSummary) || [
      { label: 'Mục tiêu A', val: 118 },
      { label: 'Mục tiêu B', val: 94 },
      { label: 'Mục tiêu C', val: 76 },
      { label: 'Mục tiêu D', val: 58 }
    ];
    var maxV = 1;
    for (var i = 0; i < items.length; i++) if (items[i].val > maxV) maxV = items[i].val;
    var rows = '';
    for (var j = 0; j < items.length; j++) {
      var y = 44 + j * 34;
      var w = Math.max(24, Math.round((items[j].val / maxV) * 210));
      rows += '<text x="16" y="' + (y + 13) + '" font-size="10.5" fill="#3c4043">' + escHtml(items[j].label) + '</text>';
      rows += '<rect x="148" y="' + y + '" width="' + w + '" height="18" rx="3" fill="#673ab7"/>';
      rows += '<text x="' + (154 + w) + '" y="' + (y + 13) + '" font-size="10" font-weight="600" fill="#202124">' + items[j].val + '</text>';
    }
    return (
      '<svg viewBox="0 0 420 185" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="16" y="22" font-size="11.5" font-weight="600" fill="#202124">Phân bổ phản hồi theo nhóm nội dung</text>' +
        rows +
      '</svg>'
    );
  }

  function renderQuestionCard(q, qIdx, pack, api) {
    var typeLabels = {
      radio: 'Trắc nghiệm',
      media: 'Hình ảnh / Trắc nghiệm',
      checkbox: 'Hộp kiểm',
      scale: 'Thang đo tuyến tính',
      grid: 'Lưới trắc nghiệm',
      text: 'Đoạn trả lời dài'
    };
    var bodyHtml = '';
    var reqHtml = q.required ? '<span class="gf-req-label">Bắt buộc *</span>' : '';

    if (q.type === 'media') {
      var mOpts = '';
      var opts = q.options || [];
      for (var m = 0; m < opts.length; m++) {
        mOpts += '<div class="gf-option-row" data-opt-pick="radio"><span class="gf-radio-circle"></span><span>' + escHtml(opts[m]) + '</span></div>';
      }
      bodyHtml =
        '<div class="gf-media-wrap">' +
          '<div class="gf-media-caption">Tài liệu minh họa đính kèm câu hỏi #' + (qIdx + 1) + '</div>' +
          '<div class="gf-media-frame az5-slot" data-slot-id="gf-media-1" data-slot-label="Minh họa câu hỏi Forms" data-video-slot="media">' +
            buildFlowchartSvg(pack) +
            '<span class="gf-media-dots" title="Tùy chọn khung">' + api.icon('dotsVert', 14, '#5f6368') + '</span>' +
          '</div>' +
        '</div>' + mOpts;
    } else if (q.type === 'radio') {
      var rOpts = q.options || [];
      for (var r = 0; r < rOpts.length; r++) {
        bodyHtml += '<div class="gf-option-row" data-opt-pick="radio"><span class="gf-radio-circle"></span><span>' + escHtml(rOpts[r]) + '</span></div>';
      }
    } else if (q.type === 'checkbox') {
      var cOpts = q.options || [];
      for (var c = 0; c < cOpts.length; c++) {
        bodyHtml += '<div class="gf-option-row" data-opt-pick="check"><span style="width:15px;height:15px;border:2px solid #5f6368;border-radius:2px;display:inline-block;flex-shrink:0;"></span><span>' + escHtml(cOpts[c]) + '</span></div>';
      }
    } else if (q.type === 'scale') {
      var cols = '';
      for (var s = 1; s <= 5; s++) {
        cols += '<div class="gf-scale-col' + (s === 4 ? ' checked' : '') + '" data-scale-val="' + s + '"><span class="gf-scale-num">' + s + '</span><span class="gf-scale-circle"></span></div>';
      }
      bodyHtml =
        '<div class="gf-scale-row">' +
          '<span class="gf-scale-end">' + escHtml(q.lowLabel || '1 — Thấp') + '</span>' +
          cols +
          '<span class="gf-scale-end" style="text-align:right;">' + escHtml(q.highLabel || '5 — Cao') + '</span>' +
        '</div>';
    } else if (q.type === 'grid') {
      var gCols = q.cols || ['Chưa tốt', 'Trung bình', 'Tốt', 'Xuất sắc'];
      var gRows = q.rows || ['Tiêu chí đánh giá'];
      var thHtml = '<th></th>';
      for (var gc = 0; gc < gCols.length; gc++) thHtml += '<th>' + escHtml(gCols[gc]) + '</th>';
      var tbHtml = '';
      for (var gr = 0; gr < gRows.length; gr++) {
        tbHtml += '<tr data-grid-row="' + gr + '"><td>' + escHtml(gRows[gr]) + '</td>';
        for (var gc2 = 0; gc2 < gCols.length; gc2++) {
          tbHtml += '<td class="gf-grid-cell"><span class="gf-radio-circle"></span></td>';
        }
        tbHtml += '</tr>';
      }
      bodyHtml = '<table class="gf-grid-table"><thead><tr>' + thHtml + '</tr></thead><tbody>' + tbHtml + '</tbody></table>';
    } else {
      bodyHtml = '<textarea class="gf-long-answer" rows="2" placeholder="' + escHtml(q.placeholder || 'Câu trả lời dài...') + '" style="width:100%;border:none;border-bottom:1px dashed #dadce0;outline:none;resize:vertical;font-family:inherit;font-size:13px;padding:6px 0;"></textarea>';
    }

    return (
      '<div class="gf-card' + (qIdx === 1 ? ' gf-active-card' : '') + '">' +
        '<div class="gf-drag-dots">' + api.icon('dotsVert', 14, '#9aa0a6') + '</div>' +
        '<div class="gf-q-toprow">' +
          '<div class="gf-q-title-box" contenteditable="true">' + escHtml(q.title) + '</div>' +
          '<div class="gf-q-type-pill">' + escHtml(typeLabels[q.type] || 'Trắc nghiệm') + '</div>' +
        '</div>' +
        '<div>' + bodyHtml + '</div>' +
        '<div class="gf-card-footer">' +
          reqHtml +
          '<button class="gf-icon-btn" title="Sao chép">' + api.icon('copy', 15, '#5f6368') + '</button>' +
          '<button class="gf-icon-btn" title="Xóa">' + api.icon('trash', 15, '#5f6368') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var formsPack = (pack && pack.forms) ? pack.forms : {
      formTitle: 'PHIẾU KHẢO SÁT & ĐÁNH GIÁ CHẤT LƯỢNG CÔNG VIỆC NĂM 2026',
      formDesc: 'Biểu mẫu thu thập ý kiến phục vụ tổng kết và hoạch định kế hoạch Quý I/2027.',
      responseCount: 142,
      sections: [{
        title: 'Phần 1/4: Thông tin chung',
        desc: 'Thông tin cơ bản phục vụ phân nhóm.',
        questions: [
          { type: 'radio', title: 'Câu 1. Bộ phận công tác của Anh/Chị?', required: true, options: ['Khối Nghiệp vụ', 'Khối Kỹ thuật', 'Khối Văn phòng'] },
          { type: 'media', title: 'Câu 2. Đánh giá quy trình chuẩn mới triển khai', required: true, options: ['Rất thuận tiện', 'Tốt', 'Cần rút gọn thêm'] }
        ]
      }]
    };

    var sections = formsPack.sections || [];
    var respCount = formsPack.responseCount || 142;

    var sectionsHtml = '';
    var qGlobalIdx = 0;
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      sectionsHtml +=
        '<div class="gf-section-banner">' +
          '<div class="gf-section-pill">Phần ' + (s + 1) + '/' + sections.length + '</div>' +
          '<div class="gf-section-head-body">' +
            '<div class="gf-section-title" contenteditable="true">' + escHtml(sec.title) + '</div>' +
            '<div class="gf-section-desc" contenteditable="true">' + escHtml(sec.desc || '') + '</div>' +
          '</div>' +
        '</div>';
      var qs = sec.questions || [];
      for (var q = 0; q < qs.length; q++) {
        sectionsHtml += renderQuestionCard(qs[q], qGlobalIdx, pack, api);
        qGlobalIdx++;
      }
    }

    rootEl.innerHTML =
      '<div class="gf-header">' +
        '<div class="gf-header-top">' +
          '<div class="gf-head-left">' +
            '<button class="gf-logo-btn" id="gf-home-btn" title="Google Forms (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('gforms') + '</button>' +
            '<span class="gf-doc-title" id="gf-doc-title" contenteditable="true">' + escHtml(api.getFilename()) + '</span>' +
            '<span class="gf-saved-txt">Đã lưu mọi thay đổi vào Drive</span>' +
          '</div>' +
          '<div class="gf-head-right">' +
            '<button class="gf-icon-btn" title="Tùy chỉnh giao diện">' + api.icon('palette', 17, '#5f6368') + '</button>' +
            '<button class="gf-icon-btn" id="gf-preview-btn" title="Xem trước">' + api.icon('eye', 17, '#5f6368') + '</button>' +
            '<button class="gf-icon-btn" title="Hoàn tác">' + api.icon('undo', 17, '#5f6368') + '</button>' +
            '<button class="gf-publish-btn">Gửi</button>' +
            '<span class="gf-avatar">NV</span>' +
          '</div>' +
        '</div>' +
        '<div class="gf-tabs">' +
          '<button class="gf-tab active" data-gf-tab="questions">Câu hỏi (' + qGlobalIdx + ')</button>' +
          '<button class="gf-tab" data-gf-tab="responses">Câu trả lời <span class="gf-resp-pill">' + respCount + '</span></button>' +
          '<button class="gf-tab" data-gf-tab="settings">Cài đặt</button>' +
        '</div>' +
      '</div>' +
      '<div class="gf-main" id="gf-main">' +
        '<div class="gf-center-wrap">' +
          '<div class="gf-container" id="gf-questions-view">' +
            '<div class="gf-card gf-top-card">' +
              '<div class="gf-title-edit" contenteditable="true">' + escHtml(formsPack.formTitle) + '</div>' +
              '<div class="gf-desc-edit" contenteditable="true">' + escHtml(formsPack.formDesc) + '</div>' +
            '</div>' +
            '<div id="gf-questions-list">' + sectionsHtml + '</div>' +
          '</div>' +
          '<div class="gf-container" id="gf-responses-view" style="display:none;">' +
            '<div class="gf-resp-header-card">' +
              '<div class="gf-resp-top">' +
                '<strong style="font-size:20px;font-weight:400;">' + respCount + ' câu trả lời</strong>' +
                '<div style="display:flex;align-items:center;gap:12px;">' +
                  '<span class="gf-sheets-link">' + api.getAppIconSvg('gsheets') + ' Xem trong Trang tính</span>' +
                  '<span class="gf-resp-accept">Đang chấp nhận phản hồi</span>' +
                '</div>' +
              '</div>' +
              '<div class="gf-subtabs"><span class="gf-subtab active">Bản tóm tắt</span><span class="gf-subtab">Câu hỏi</span><span class="gf-subtab">Cá nhân</span></div>' +
            '</div>' +
            '<div class="gf-card">' +
              '<div style="font-size:14px;font-weight:500;margin-bottom:8px;">Tỷ lệ đánh giá tổng thể (' + respCount + ' phản hồi)</div>' +
              '<div class="gf-resp-chart-slot az5-slot" data-slot-id="gf-resp-pie" data-slot-label="Biểu đồ tròn câu trả lời" data-video-slot="chart">' + buildPieChartSvg(formsPack) + '</div>' +
            '</div>' +
            '<div class="gf-card">' +
              '<div style="font-size:14px;font-weight:500;margin-bottom:8px;">Phân bổ ý kiến theo nhóm câu hỏi</div>' +
              '<div class="gf-resp-chart-slot az5-slot" data-slot-id="gf-resp-bar" data-slot-label="Biểu đồ cột câu trả lời" data-video-slot="chart">' + buildBarChartSvg(formsPack) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="gf-container" id="gf-settings-view" style="display:none;">' +
            '<div class="gf-card">' +
              '<div class="gf-set-h">Cài đặt biểu mẫu</div>' +
              '<div class="gf-set-row"><div><div class="gf-set-t">Đặt làm bài kiểm tra</div><div class="gf-set-s">Chỉ định giá trị điểm, đặt câu trả lời và tự động cung cấp phản hồi</div></div><span class="gf-chev">v</span></div>' +
              '<div class="gf-set-row"><div><div class="gf-set-t">Câu trả lời</div><div class="gf-set-s">Quản lý cách thu thập và bảo vệ các câu trả lời</div></div><span class="gf-chev">v</span></div>' +
              '<div class="gf-set-row"><div><div class="gf-set-t">Bản trình bày</div><div class="gf-set-s">Hiển thị thanh tiến độ (' + sections.length + ' phần) và xáo trộn thứ tự câu hỏi</div></div><span class="gf-chev">v</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="gf-float-rail">' +
            '<button class="gf-rail-tool" id="gf-rail-add-q" title="Thêm câu hỏi">' + api.icon('addCircle', 17, '#5f6368') + '</button>' +
            '<button class="gf-rail-tool" id="gf-rail-add-img" title="Thêm hình ảnh / vùng nhúng">' + api.icon('imageInsert', 17, '#5f6368') + '</button>' +
            '<button class="gf-rail-tool" id="gf-rail-add-vid" title="Thêm video minh họa">' + api.icon('video', 17, '#5f6368') + '</button>' +
            '<button class="gf-rail-tool" title="Thêm phần mới">' + api.icon('section', 17, '#5f6368') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gf-statusbar">' +
        '<span>Google Forms • ' + sections.length + ' Phần • ' + qGlobalIdx + ' Câu hỏi</span>' +
        '<div id="gf-status-right" style="display:flex;align-items:center;gap:10px;"><span>Đã lưu</span></div>' +
      '</div>';

    var mainEl = document.getElementById('gf-main');
    var qView = document.getElementById('gf-questions-view');
    var rView = document.getElementById('gf-responses-view');
    var sView = document.getElementById('gf-settings-view');
    var qListEl = document.getElementById('gf-questions-list');
    var statusRight = document.getElementById('gf-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('gf-home-btn'));
    api.bindTouchBoss(document.getElementById('gf-doc-title'));

    // Interactive Tabs (Questions / Responses / Settings)
    var tabBtns = rootEl.querySelectorAll('.gf-tab[data-gf-tab]');
    for (var tb = 0; tb < tabBtns.length; tb++) {
      tabBtns[tb].addEventListener('click', function () {
        var t = this.getAttribute('data-gf-tab');
        for (var k = 0; k < tabBtns.length; k++) tabBtns[k].classList.remove('active');
        this.classList.add('active');
        qView.style.display = (t === 'questions') ? 'block' : 'none';
        rView.style.display = (t === 'responses') ? 'block' : 'none';
        sView.style.display = (t === 'settings') ? 'block' : 'none';
        api.syncSlots();
      });
    }

    // Interactive question choices (scale / grid / radio)
    if (qListEl) {
      qListEl.addEventListener('click', function (e) {
        var sc = e.target.closest('.gf-scale-col');
        if (sc) {
          var row = sc.parentElement;
          var cols = row.querySelectorAll('.gf-scale-col');
          for (var i = 0; i < cols.length; i++) cols[i].classList.remove('checked');
          sc.classList.add('checked');
          return;
        }
        var opt = e.target.closest('.gf-option-row[data-opt-pick="radio"]');
        if (opt) {
          var siblings = opt.parentElement.querySelectorAll('.gf-option-row');
          for (var j = 0; j < siblings.length; j++) {
            var circ = siblings[j].querySelector('.gf-radio-circle');
            if (circ) circ.style.borderColor = '#5f6368';
          }
          var cur = opt.querySelector('.gf-radio-circle');
          if (cur) cur.style.borderColor = '#673ab7';
        }
      });
    }

    document.getElementById('gf-rail-add-img').addEventListener('click', function () { api.startDrawRegion(); });
    document.getElementById('gf-rail-add-vid').addEventListener('click', function () { api.startDrawRegion(); });
    document.getElementById('gf-rail-add-q').addEventListener('click', function () {
      qGlobalIdx++;
      var div = document.createElement('div');
      div.innerHTML = renderQuestionCard({
        type: 'radio',
        title: 'Câu ' + qGlobalIdx + '. Câu hỏi khảo sát mới thêm',
        options: ['Lựa chọn 1', 'Lựa chọn 2', 'Ý kiến khác']
      }, qGlobalIdx - 1, pack, api);
      if (qListEl && div.firstChild) qListEl.appendChild(div.firstChild);
    });

    api.syncSlots();

    return {
      customSlotHost: mainEl,
      dragBarTitle: 'Khung nội dung Google Forms',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dt = document.getElementById('gf-doc-title');
        if (dt) dt.textContent = api.getFilename();
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('gforms', {
    id: 'gforms',
    name: 'Google Forms',
    themeTone: 'light',
    defaultBg: '#f0ebf8',
    mount: mount
  });
})(window);
