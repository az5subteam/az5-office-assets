/* ==========================================================================
   AZ5 Office Mode — Skin: Google Docs (18 Discrete Pages + Live Outline Sync)
   ========================================================================== */
(function (global) {
  'use strict';

  var stateCleanup = [];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countWordsSafe(text) {
    var cleaned = String(text || '').replace(/\r/g, ' ').replace(/\n/g, ' ').replace(/\t/g, ' ');
    var parts = cleaned.split(' ');
    var count = 0;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].trim().length > 0) count++;
    }
    return count;
  }

  function buildDocChartSvg(pack, variant) {
    var doc = pack && pack.doc ? pack.doc : null;
    var cs = pack && pack.sheets && pack.sheets.chartSeries ? pack.sheets.chartSeries : null;
    var labels = (variant === 2 && doc && doc.chart2Labels)
      ? doc.chart2Labels
      : ((doc && doc.chartLabels) || (cs && cs.labels) || ['T7', 'T8', 'T9', 'T10', 'T11', 'T12']);
    var s1 = (variant === 2 && doc && doc.chart2Values)
      ? doc.chart2Values
      : ((doc && doc.chartValues) || (cs && cs.s1) || [42, 46, 51, 56, 62, 68]);
    var maxV = 1;
    for (var i = 0; i < s1.length; i++) if (s1[i] > maxV) maxV = s1[i];
    var n = Math.max(1, labels.length);
    var step = 380 / n;
    var bw = Math.min(34, Math.max(18, Math.round(step * 0.48)));
    var bars = '';
    for (var j = 0; j < n; j++) {
      var cx = 54 + step * j + step * 0.5;
      var val = s1[j] || 0;
      var h1 = Math.max(10, Math.round((val / maxV) * 110));
      bars += '<rect x="' + Math.round(cx - bw / 2) + '" y="' + (150 - h1) + '" width="' + bw + '" height="' + h1 + '" rx="2" fill="' + (variant === 2 ? '#0f766e' : '#1a73e8') + '"/>';
      bars += '<text x="' + Math.round(cx) + '" y="' + (145 - h1) + '" font-size="9.5" font-weight="600" fill="#202124" text-anchor="middle">' + escHtml(val) + '</text>';
      bars += '<text x="' + Math.round(cx) + '" y="166" font-size="10" fill="#5f6368" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
    }
    var cap = variant === 2
      ? ((doc && doc.chart2Title) || 'Đồ thị phân tích chỉ tiêu chuyên đề')
      : ((doc && doc.chartTitle) || 'Biểu đồ tổng hợp số liệu điều hành');
    return (
      '<svg viewBox="0 0 480 184" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
        '<rect x="0" y="0" width="480" height="184" fill="#ffffff"/>' +
        '<text x="240" y="18" font-size="11.5" font-weight="600" fill="#202124" text-anchor="middle">' + escHtml(cap) + '</text>' +
        '<line x1="42" y1="30" x2="42" y2="150" stroke="#dadce0" stroke-width="1"/>' +
        '<line x1="42" y1="150" x2="458" y2="150" stroke="#9aa0a6" stroke-width="1"/>' +
        bars +
      '</svg>'
    );
  }

  function buildDocsPagesAndOutline(pack) {
    var doc = (pack && pack.doc) ? pack.doc : {
      coverTitle: 'TÀI LIỆU BÁO CÁO & ĐỀ XUẤT KẾ HOẠCH TRIỂN KHAI 2027',
      coverSubtitle: 'Tài liệu soạn thảo trực tuyến — Chia sẻ nội bộ nhóm dự án',
      execSummary: ['Tài liệu tổng hợp dữ liệu thực tế năm 2026 và đề xuất giải pháp thực thi năm 2027.'],
      pages: []
    };
    var docTitle = doc.coverTitle || doc.title || 'TÀI LIỆU BÁO CÁO TỔNG HỢP';
    var docSub = doc.coverSubtitle || doc.subtitle || '';
    var orgName = (pack && pack.orgName) || 'CÔNG TY CỔ PHẦN MINH ANH';
    var deptName = (pack && pack.deptName) || 'Ban Điều hành Dự án';
    var docCode = (pack && pack.docCode) || 'GD-2026/04';
    var docDate = (pack && pack.docDate) || 'Ngày 17 tháng 12 năm 2026';
    var contentPages = Array.isArray(doc.pages) ? doc.pages : [];
    var totalPages = 2 + contentPages.length;
    if (totalPages < 3) totalPages = 18;

    var outlineItems = [
      { page: 1, label: '1. Tóm tắt điều hành (Hình 1)' },
      { page: 2, label: '2. Mục lục tài liệu' }
    ];
    var pagesHtml = [];

    // Page 1
    var execHtml = '';
    var execList = doc.execSummary || [];
    for (var e = 0; e < execList.length; e++) {
      execHtml += '<p style="margin:0 0 10px;line-height:1.65;">' + escHtml(execList[e]) + '</p>';
    }
    pagesHtml.push(
      '<div class="gd-page" data-page-num="1" data-sec-title="1. Tóm tắt điều hành (Hình 1)">' +
        '<div class="gd-page-header"><span>' + escHtml(doc.headerText || orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
        '<div class="gd-page-body" contenteditable="true">' +
          '<div class="wd-cover-meta" style="border-left-color:#1a73e8;">' +
            '<div><strong>Bộ phận soạn thảo:</strong> ' + escHtml(deptName) + '</div>' +
            '<div><strong>Cập nhật:</strong> ' + escHtml(docDate) + '</div>' +
          '</div>' +
          '<h1 style="font-size:17px;color:#202124;margin:4px 0 6px;line-height:1.35;">' + escHtml(docTitle).replace(/\n/g, '<br/>') + '</h1>' +
          '<p style="color:#5f6368;font-style:italic;margin-bottom:12px;">' + escHtml(docSub) + '</p>' +
          '<h2 style="font-size:14px;color:#1a73e8;border-bottom:1px solid #dadce0;padding-bottom:4px;margin-bottom:8px;">TÓM TẮT ĐIỀU HÀNH</h2>' +
          execHtml +
          '<div class="wd-boss-figure az5-slot" data-slot-id="gd-fig-1" data-slot-label="Hình minh họa Google Docs" data-video-slot="chart">' +
            '<div style="width:100%;background:#fff;padding:6px 4px;">' + buildDocChartSvg(pack, 1) + '</div>' +
            '<div style="font-size:11px;color:#5f6368;margin-top:4px;">Hình 1: Đồ thị phân tích dữ liệu đồng bộ từ bảng tính</div>' +
          '</div>' +
        '</div>' +
        '<div class="gd-page-footer"><span>' + escHtml(doc.footerLeft || deptName) + '</span><span>Trang 1 / ' + totalPages + '</span></div>' +
      '</div>'
    );

    // Page 2: TOC
    var tocRows = '<div class="wd-toc-row is-chap" data-jump-page="1"><span>Tóm tắt điều hành &amp; Biểu đồ số liệu</span><span>Trang 1</span></div>';
    tocRows += '<div class="wd-toc-row" data-jump-page="2"><span>Mục lục tài liệu</span><span>Trang 2</span></div>';
    for (var t = 0; t < contentPages.length; t++) {
      var pg = contentPages[t];
      var pNum = t + 3;
      if (pg.chapter) {
        tocRows += '<div class="wd-toc-row is-chap" data-jump-page="' + pNum + '"><span>' + escHtml(pg.chapter) + '</span><span>Trang ' + pNum + '</span></div>';
      }
      tocRows += '<div class="wd-toc-row" data-jump-page="' + pNum + '"><span>' + escHtml(pg.tocLabel || pg.heading) + '</span><span>Trang ' + pNum + '</span></div>';
      outlineItems.push({ page: pNum, label: pg.tocLabel || pg.heading });
    }
    pagesHtml.push(
      '<div class="gd-page" data-page-num="2" data-sec-title="2. Mục lục tài liệu">' +
        '<div class="gd-page-header"><span>' + escHtml(orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
        '<div class="gd-page-body" contenteditable="true">' +
          '<h2 style="font-size:16px;color:#1a73e8;border-bottom:1.5px solid #1a73e8;padding-bottom:6px;margin-bottom:10px;">MỤC LỤC TÀI LIỆU</h2>' +
          tocRows +
        '</div>' +
        '<div class="gd-page-footer"><span>' + escHtml(doc.title) + '</span><span>Trang 2 / ' + totalPages + '</span></div>' +
      '</div>'
    );

    // Pages 3..18
    for (var idx = 0; idx < contentPages.length; idx++) {
      var item = contentPages[idx];
      var pageNum = idx + 3;
      var secTitle = item.tocLabel || item.heading;
      var body = '';
      if (item.chapter) {
        body += '<div class="wd-chap-badge" style="color:#1a73e8;">' + escHtml(item.chapter) + '</div>';
      }
      body += '<h2 class="gd-sec-h2" style="font-size:15px;color:#202124;margin:2px 0 10px;border-bottom:1px solid #e8eaed;padding-bottom:4px;">' + escHtml(item.heading) + '</h2>';
      var paras = item.paragraphs || [];
      for (var p = 0; p < paras.length; p++) {
        body += '<p style="margin:0 0 10px;text-align:justify;line-height:1.65;">' + escHtml(paras[p]) + '</p>';
      }
      if (item.quote) {
        body += '<blockquote class="wd-doc-quote" style="border-left-color:#1a73e8;">' + escHtml(item.quote) + '</blockquote>';
      }
      if (item.bullets && item.bullets.length) {
        body += '<ul style="margin:6px 0 12px 20px;line-height:1.65;">';
        for (var b = 0; b < item.bullets.length; b++) {
          body += '<li style="margin-bottom:5px;">' + escHtml(item.bullets[b]) + '</li>';
        }
        body += '</ul>';
      }
      if (item.table && item.table.headers && item.table.rows) {
        body += '<table class="wd-doc-table"><thead><tr>';
        for (var h = 0; h < item.table.headers.length; h++) {
          body += '<th>' + escHtml(item.table.headers[h]) + '</th>';
        }
        body += '</tr></thead><tbody>';
        for (var r = 0; r < item.table.rows.length; r++) {
          body += '<tr>';
          for (var c = 0; c < item.table.rows[r].length; c++) {
            body += '<td>' + escHtml(item.table.rows[r][c]) + '</td>';
          }
          body += '</tr>';
        }
        body += '</tbody></table>';
      }
      if (item.hasSecondFigure) {
        body += (
          '<div class="wd-boss-figure az5-slot" data-slot-id="gd-fig-2" data-slot-label="Hình 2 — Biểu đồ đối chiếu" data-video-slot="chart">' +
            '<div style="width:100%;background:#fff;padding:6px 4px;">' + buildDocChartSvg(pack, 2) + '</div>' +
            '<div style="font-size:11px;color:#5f6368;margin-top:4px;">Hình 2: Biểu đồ đối chiếu dữ liệu chuyên sâu</div>' +
          '</div>'
        );
      }

      pagesHtml.push(
        '<div class="gd-page" data-page-num="' + pageNum + '" data-sec-title="' + escHtml(secTitle) + '">' +
          '<div class="gd-page-header"><span>' + escHtml(orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
          '<div class="gd-page-body" contenteditable="true">' + body + '</div>' +
          '<div class="gd-page-footer"><span>' + escHtml(deptName) + '</span><span>Trang ' + pageNum + ' / ' + totalPages + '</span></div>' +
        '</div>'
      );
    }

    return { pagesHtml: pagesHtml.join(''), outlineItems: outlineItems, totalPages: totalPages };
  }

  function mount(rootEl, api) {
    stateCleanup = [];
    var pack = api.getContentPack ? api.getContentPack() : null;
    var built = buildDocsPagesAndOutline(pack);
    var totalPages = built.totalPages;

    var outlineHtml = '';
    for (var o = 0; o < built.outlineItems.length; o++) {
      var oi = built.outlineItems[o];
      outlineHtml += '<div class="gd-outline-item' + (o === 0 ? ' active' : '') + '" data-jump-page="' + oi.page + '">' + escHtml(oi.label) + '</div>';
    }

    rootEl.innerHTML =
      '<div class="gd-header">' +
        '<div class="gd-head-left">' +
          '<div class="gd-doc-ico" id="gd-home-ico" title="Trang chủ Docs (Chạm đúp để ẩn nhanh)">' + api.getAppIconSvg('gdocs') + '</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span class="gd-doc-name" id="gd-doc-name">' + escHtml(api.getFilename()) + '</span>' +
              '<span style="font-size:11px;color:#5f6368;">Đã lưu vào Drive</span>' +
            '</div>' +
            '<div class="gd-menubar">' +
              '<span>Tệp</span><span>Chỉnh sửa</span><span>Xem</span><span>Chèn</span><span>Định dạng</span><span>Công cụ</span><span>Tiện ích mở rộng</span><span>Trợ giúp</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gd-head-right">' +
          '<span id="gd-active-sec-label" style="font-size:11px;color:#5f6368;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">1. Tóm tắt điều hành</span>' +
          '<button class="gd-top-ico" title="Lịch sử nhận xét">' + api.icon('comment', 16, '#5f6368') + '</button>' +
          '<button class="gd-share-pill">' + api.icon('lock', 13, '#001d35') + ' Chia sẻ</button>' +
          '<span class="xl-avatar" style="background:#1a73e8;">GD</span>' +
        '</div>' +
      '</div>' +
      '<div class="gd-toolbar">' +
        '<button class="wd-fmt-btn" title="Hoàn tác">' + api.icon('undo', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="Làm lại">' + api.icon('redo', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="In">' + api.icon('print', 14, '#444') + '</button>' +
        '<select class="xl-rselect" style="width:60px"><option>100%</option><option>90%</option><option>125%</option></select>' +
        '<div class="xl-sep"></div>' +
        '<select class="xl-rselect" style="width:110px"><option>Văn bản thường</option><option>Tiêu đề 1</option><option>Tiêu đề 2</option></select>' +
        '<select class="xl-rselect" style="width:80px"><option>Arial</option><option>Times New Roman</option><option>Roboto</option></select>' +
        '<select class="xl-rselect" style="width:44px"><option>12</option><option>11</option><option>14</option></select>' +
        '<div class="xl-sep"></div>' +
        '<button class="wd-fmt-btn" id="gd-btn-b" title="In đậm"><strong>B</strong></button>' +
        '<button class="wd-fmt-btn" id="gd-btn-i" title="In nghiêng"><em>I</em></button>' +
        '<button class="wd-fmt-btn" id="gd-btn-u" title="Gạch chân"><u>U</u></button>' +
        '<button class="wd-fmt-btn" title="Màu chữ">' + api.icon('palette', 14, '#1a73e8') + '</button>' +
        '<div class="xl-sep"></div>' +
        '<button class="wd-fmt-btn" id="gd-insert-img" title="Chèn khung hình mới">' + api.icon('imageInsert', 15, '#1a73e8') + '</button>' +
        '<button class="wd-fmt-btn" title="Canh lề trái">' + api.icon('alignLeft', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="Canh giữa">' + api.icon('alignCenter', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="Danh sách">' + api.icon('wrapText', 14, '#444') + '</button>' +
      '</div>' +
      '<div class="gd-body">' +
        '<div class="gd-outline">' +
          '<div style="font-size:11px;font-weight:700;color:#5f6368;padding:4px 8px 8px;text-transform:uppercase;">Đề mục tài liệu</div>' +
          '<div id="gd-outline-list">' + outlineHtml + '</div>' +
        '</div>' +
        '<div class="gd-doc-wrap" id="gd-doc-wrap">' +
          '<div class="gd-pages-stack" id="gd-pages-stack">' + built.pagesHtml + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gd-statusbar">' +
        '<div style="display:flex;align-items:center;gap:14px;">' +
          '<span id="gd-page-status" style="font-weight:600;color:#1a73e8;">Trang 1 / ' + totalPages + '</span>' +
          '<span id="gd-word-count">0 từ</span>' +
        '</div>' +
        '<div id="gd-status-right" style="display:flex;align-items:center;gap:10px;"><span>Sẵn sàng chỉnh sửa</span></div>' +
      '</div>';

    var docWrap = document.getElementById('gd-doc-wrap');
    var pageStatus = document.getElementById('gd-page-status');
    var wordCountEl = document.getElementById('gd-word-count');
    var secLabel = document.getElementById('gd-active-sec-label');
    var statusRight = document.getElementById('gd-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('gd-home-ico'));
    api.bindTouchBoss(document.getElementById('gd-doc-name'));

    function refreshWords() {
      var st = document.getElementById('gd-pages-stack');
      if (!st || !wordCountEl) return;
      wordCountEl.textContent = countWordsSafe(st.innerText || '').toLocaleString('vi-VN') + ' từ';
    }
    refreshWords();

    var stackEl = document.getElementById('gd-pages-stack');
    if (stackEl) stackEl.addEventListener('input', refreshWords);

    function bindFmt(id, cmd) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { document.execCommand(cmd, false, null); });
    }
    bindFmt('gd-btn-b', 'bold');
    bindFmt('gd-btn-i', 'italic');
    bindFmt('gd-btn-u', 'underline');

    var imgBtn = document.getElementById('gd-insert-img');
    if (imgBtn) imgBtn.addEventListener('click', function () { api.startDrawRegion(); });

    // Outline & TOC click jumping
    function jumpToPage(num, highlight) {
      var pg = rootEl.querySelector('.gd-page[data-page-num="' + num + '"]');
      if (!pg) return;
      pg.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (highlight) {
        var h2 = pg.querySelector('.gd-sec-h2') || pg.querySelector('h2');
        if (h2) {
          h2.classList.add('gd-section-highlight');
          setTimeout(function () { h2.classList.remove('gd-section-highlight'); }, 900);
        }
      }
    }

    var outlineBtns = rootEl.querySelectorAll('#gd-outline-list .gd-outline-item');
    for (var oi = 0; oi < outlineBtns.length; oi++) {
      outlineBtns[oi].addEventListener('click', function () {
        for (var k = 0; k < outlineBtns.length; k++) outlineBtns[k].classList.remove('active');
        this.classList.add('active');
        jumpToPage(this.getAttribute('data-jump-page'), true);
      });
    }

    var tocLinks = rootEl.querySelectorAll('.wd-toc-row[data-jump-page]');
    for (var tl = 0; tl < tocLinks.length; tl++) {
      tocLinks[tl].addEventListener('click', function () {
        jumpToPage(this.getAttribute('data-jump-page'), true);
      });
    }

    // Passive rAF scroll listener syncing page count & outline highlight
    var rafPending = false;
    function syncScrollPos() {
      rafPending = false;
      if (!docWrap || !pageStatus) return;
      var pages = docWrap.querySelectorAll('.gd-page[data-page-num]');
      if (!pages.length) return;
      var wrapTop = docWrap.getBoundingClientRect().top;
      var bestPage = 1;
      var bestTitle = '1. Tóm tắt điều hành';
      var bestDist = 1e9;
      for (var p = 0; p < pages.length; p++) {
        var rect = pages[p].getBoundingClientRect();
        var mid = rect.top - wrapTop + rect.height * 0.35;
        var dist = Math.abs(mid - 160);
        if (dist < bestDist) {
          bestDist = dist;
          bestPage = parseInt(pages[p].getAttribute('data-page-num'), 10) || (p + 1);
          bestTitle = pages[p].getAttribute('data-sec-title') || bestTitle;
        }
      }
      pageStatus.textContent = 'Trang ' + bestPage + ' / ' + totalPages;
      if (secLabel) secLabel.textContent = bestTitle;
      for (var k = 0; k < outlineBtns.length; k++) {
        var pAttr = parseInt(outlineBtns[k].getAttribute('data-jump-page'), 10);
        outlineBtns[k].classList.toggle('active', pAttr === bestPage);
      }
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        global.requestAnimationFrame(syncScrollPos);
      }
    }
    if (docWrap) {
      docWrap.addEventListener('scroll', onScroll, { passive: true });
      stateCleanup.push(function () { docWrap.removeEventListener('scroll', onScroll); });
    }

    api.syncSlots();

    return {
      customSlotHost: docWrap,
      dragBarTitle: 'Hình minh họa Google Docs',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var nEl = document.getElementById('gd-doc-name');
        if (nEl) nEl.textContent = api.getFilename();
      },
      unmount: function () {
        for (var i = 0; i < stateCleanup.length; i++) stateCleanup[i]();
        stateCleanup = [];
      }
    };
  }

  global.AZ5Office.registerSkin('gdocs', {
    id: 'gdocs',
    name: 'Google Docs',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
