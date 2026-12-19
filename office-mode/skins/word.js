/* ==========================================================================
   AZ5 Office Mode — Skin: Microsoft Word (18 Discrete A4 Pages + Live Scroll)
   ========================================================================== */
(function (global) {
  'use strict';

  var root = null;
  var stateCleanup = [];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countWordsNoBracketRegex(text) {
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
    for (var i = 0; i < s1.length; i++) {
      if (s1[i] > maxV) maxV = s1[i];
    }
    var n = Math.max(1, labels.length);
    var span = 380;
    var step = span / n;
    var bw = Math.min(34, Math.max(18, Math.round(step * 0.48)));
    var bars = '';
    for (var j = 0; j < n; j++) {
      var cx = 54 + step * j + step * 0.5;
      var val = s1[j] || 0;
      var h1 = Math.max(10, Math.round((val / maxV) * 112));
      bars += '<rect x="' + Math.round(cx - bw / 2) + '" y="' + (152 - h1) + '" width="' + bw + '" height="' + h1 + '" rx="2" fill="' + (variant === 2 ? '#0f766e' : '#2b579a') + '"/>';
      bars += '<text x="' + Math.round(cx) + '" y="' + (147 - h1) + '" font-size="9.5" font-weight="600" fill="#1e293b" text-anchor="middle">' + escHtml(val) + '</text>';
      bars += '<text x="' + Math.round(cx) + '" y="168" font-size="10" fill="#475569" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
    }
    var cap = variant === 2
      ? ((doc && doc.chart2Title) || 'Phụ lục đồ thị đối chiếu chỉ số hiệu suất')
      : ((doc && doc.chartTitle) || (pack && pack.sheets && pack.sheets.chartTitle) || 'Biểu đồ tổng hợp chỉ số điều hành');
    return (
      '<svg viewBox="0 0 480 186" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
        '<rect x="0" y="0" width="480" height="186" fill="#ffffff"/>' +
        '<text x="240" y="18" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">' + escHtml(cap) + '</text>' +
        '<line x1="42" y1="32" x2="42" y2="152" stroke="#cbd5e1" stroke-width="1"/>' +
        '<line x1="42" y1="152" x2="458" y2="152" stroke="#94a3b8" stroke-width="1"/>' +
        '<line x1="42" y1="112" x2="458" y2="112" stroke="#f1f5f9" stroke-width="1"/>' +
        '<line x1="42" y1="72" x2="458" y2="72" stroke="#f1f5f9" stroke-width="1"/>' +
        bars +
      '</svg>'
    );
  }

  function buildPagesHtml(pack, api) {
    var doc = (pack && pack.doc) ? pack.doc : {
      coverTitle: 'BÁO CÁO TỔNG HỢP TÌNH HÌNH HOẠT ĐỘNG & KẾ HOẠCH NĂM 2027',
      coverSubtitle: 'Tài liệu lưu hành nội bộ — Phục vụ rà soát điều hành',
      execSummary: [
        'Tài liệu tổng hợp kết quả thực hiện các chỉ tiêu trọng yếu trong năm tài chính 2026 và đề xuất kế hoạch triển khai Quý I/2027.'
      ],
      pages: []
    };
    var docTitle = doc.coverTitle || doc.title || 'BÁO CÁO TỔNG HỢP TÌNH HÌNH HOẠT ĐỘNG';
    var docSub = doc.coverSubtitle || doc.subtitle || '';
    var orgName = (pack && pack.orgName) || 'CÔNG TY CỔ PHẦN MINH ANH';
    var deptName = (pack && pack.deptName) || 'Phòng Kế hoạch Tổng hợp';
    var docCode = (pack && pack.docCode) || 'BC-2026/Q4';
    var docDate = (pack && pack.docDate) || 'Hà Nội, ngày 17 tháng 12 năm 2026';
    var contentPages = Array.isArray(doc.pages) ? doc.pages : [];
    var totalPages = 2 + contentPages.length;
    if (totalPages < 3) totalPages = 18;

    var out = [];

    // Page 1: Cover Metadata + Executive Summary + Hinh 1 Default Video Slot
    var execHtml = '';
    var execList = doc.execSummary || [];
    for (var e = 0; e < execList.length; e++) {
      execHtml += '<p>' + escHtml(execList[e]) + '</p>';
    }
    var metaRowsHtml = '';
    if (Array.isArray(doc.coverMeta) && doc.coverMeta.length) {
      metaRowsHtml = '<div style="margin-bottom:10px;border:1px solid #e2e8f0;background:#f8fafc;padding:6px 10px;font-size:11px;line-height:1.55;">';
      for (var cm = 0; cm < Math.min(3, doc.coverMeta.length); cm++) {
        metaRowsHtml += '<div><strong>' + escHtml(doc.coverMeta[cm][0]) + '</strong> ' + escHtml(doc.coverMeta[cm][1]) + '</div>';
      }
      metaRowsHtml += '</div>';
    }
    out.push(
      '<div class="wd-page" data-page-num="1">' +
        '<div class="wd-page-header"><span>' + escHtml(doc.headerText || orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
        '<div class="wd-page-body" contenteditable="true">' +
          '<div class="wd-cover-meta">' +
            '<div><strong>Đơn vị chủ trì:</strong> ' + escHtml(deptName) + '</div>' +
            '<div><strong>Ngày phát hành:</strong> ' + escHtml(docDate) + '</div>' +
          '</div>' +
          '<h1 style="font-size:17px;color:#1e3a8a;margin:4px 0 6px;line-height:1.35;">' + escHtml(docTitle).replace(/\n/g, '<br/>') + '</h1>' +
          '<p style="color:#475569;font-style:italic;margin-bottom:10px;">' + escHtml(docSub) + '</p>' +
          metaRowsHtml +
          '<h2 style="font-size:14px;color:#2b579a;border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin-bottom:8px;">TÓM TẮT ĐIỀU HÀNH (EXECUTIVE SUMMARY)</h2>' +
          execHtml +
          '<div class="wd-boss-figure az5-slot" data-slot-id="wd-fig-1" data-slot-label="Hình 1 — Biểu đồ tổng hợp" data-video-slot="chart">' +
            '<div style="width:100%;background:#fff;padding:6px 4px;">' + buildDocChartSvg(pack, 1) + '</div>' +
            '<div style="font-size:11px;color:#475569;margin-top:4px;font-style:italic;">Hình 1: Đồ thị phân tích chỉ số điều hành cập nhật đến Quý IV/2026</div>' +
          '</div>' +
          '<p style="color:#64748b;font-size:11.5px;">Ghi chú soạn thảo: Cần rà soát lại phần đối chiếu phụ lục trang 17 trước khi gửi trình Ban Giám đốc vào sáng thứ Hai.</p>' +
        '</div>' +
        '<div class="wd-page-footer"><span>' + escHtml(doc.footerLeft || (deptName + ' • Tài liệu lưu hành nội bộ')) + '</span><span>Trang 1 / ' + totalPages + '</span></div>' +
      '</div>'
    );

    // Page 2: Interactive Table of Contents
    var tocRows = '';
    tocRows += '<div class="wd-toc-row is-chap" data-jump-page="1"><span>Tóm tắt điều hành &amp; Đồ thị tổng hợp (Hình 1)</span><span>Trang 1</span></div>';
    tocRows += '<div class="wd-toc-row" data-jump-page="2"><span>Mục lục chi tiết tài liệu</span><span>Trang 2</span></div>';
    for (var t = 0; t < contentPages.length; t++) {
      var pg = contentPages[t];
      var pNum = t + 3;
      if (pg.chapter) {
        tocRows += '<div class="wd-toc-row is-chap" data-jump-page="' + pNum + '"><span>' + escHtml(pg.chapter) + '</span><span>Trang ' + pNum + '</span></div>';
      }
      tocRows += '<div class="wd-toc-row" data-jump-page="' + pNum + '"><span>' + escHtml(pg.tocLabel || pg.heading) + '</span><span>Trang ' + pNum + '</span></div>';
    }
    out.push(
      '<div class="wd-page" data-page-num="2">' +
        '<div class="wd-page-header"><span>' + escHtml(orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
        '<div class="wd-page-body" contenteditable="true">' +
          '<div class="wd-chap-badge">DANH MỤC NỘI DUNG</div>' +
          '<h2 style="font-size:16px;color:#1e3a8a;border-bottom:1.5px solid #2b579a;padding-bottom:6px;margin-bottom:10px;">MỤC LỤC CHI TIẾT</h2>' +
          '<div style="font-size:11px;color:#64748b;margin-bottom:8px;">Bấm trực tiếp vào từng đề mục bên dưới để chuyển nhanh tới trang tương ứng.</div>' +
          '<div id="wd-toc-container">' + tocRows + '</div>' +
        '</div>' +
        '<div class="wd-page-footer"><span>' + escHtml(doc.title) + '</span><span>Trang 2 / ' + totalPages + '</span></div>' +
      '</div>'
    );

    // Pages 3..18
    for (var idx = 0; idx < contentPages.length; idx++) {
      var item = contentPages[idx];
      var pageNum = idx + 3;
      var body = '';
      if (item.chapter) {
        body += '<div class="wd-chap-badge">' + escHtml(item.chapter) + '</div>';
      }
      body += '<h2 style="font-size:15px;color:#1e3a8a;margin:2px 0 10px;border-bottom:1px solid #e2e8f0;padding-bottom:4px;">' + escHtml(item.heading) + '</h2>';
      var paras = item.paragraphs || [];
      for (var p = 0; p < paras.length; p++) {
        body += '<p style="margin:0 0 10px;text-align:justify;line-height:1.65;">' + escHtml(paras[p]) + '</p>';
      }
      if (item.quote) {
        body += '<blockquote class="wd-doc-quote">' + escHtml(item.quote) + '</blockquote>';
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
          '<div class="wd-boss-figure az5-slot" data-slot-id="wd-fig-2" data-slot-label="Hình 2 — Biểu đồ đối chiếu" data-video-slot="chart">' +
            '<div style="width:100%;background:#fff;padding:6px 4px;">' + buildDocChartSvg(pack, 2) + '</div>' +
            '<div style="font-size:11px;color:#475569;margin-top:4px;font-style:italic;">Hình 2: Biểu đồ phân tích chuyên sâu &amp; dự báo chỉ tiêu kỳ tiếp theo</div>' +
          '</div>'
        );
      }
      if (pageNum === totalPages) {
        body += '<p style="margin-top:16px;font-style:italic;color:#475569;font-size:11.5px;">' + escHtml(docDate) + ' — Hoàn tất rà soát bản dự thảo cuối.|</p>';
      }

      out.push(
        '<div class="wd-page" data-page-num="' + pageNum + '">' +
          '<div class="wd-page-header"><span>' + escHtml(orgName) + '</span><span>' + escHtml(docCode) + '</span></div>' +
          '<div class="wd-page-body" contenteditable="true">' + body + '</div>' +
          '<div class="wd-page-footer"><span>' + escHtml(deptName) + '</span><span>Trang ' + pageNum + ' / ' + totalPages + '</span></div>' +
        '</div>'
      );
    }

    return { html: out.join(''), totalPages: totalPages };
  }

  function mount(rootEl, api) {
    root = rootEl;
    stateCleanup = [];

    var pack = api.getContentPack ? api.getContentPack() : null;
    var pagesBuilt = buildPagesHtml(pack, api);
    var totalPages = pagesBuilt.totalPages;

    var rulerTicks = '';
    for (var i = 1; i <= 16; i++) {
      rulerTicks += '<span style="flex:1;text-align:center;border-left:1px solid #cbd5e1;font-size:9px;color:#64748b;">' + i + '</span>';
    }

    root.innerHTML =
      '<div class="wd-titlebar">' +
        '<div class="xl-tb-left">' +
          '<span class="xl-app-svg">' + api.getAppIconSvg('word') + '</span>' +
          '<div class="xl-autosave"><span>Tự động lưu</span><span class="xl-toggle-track" style="background:rgba(255,255,255,0.3)"><span style="display:block;width:11px;height:11px;border-radius:50%;background:#fff;margin-left:14px"></span></span></div>' +
          '<button class="xl-icon-btn" id="wd-save-btn" title="Lưu tài liệu (Chạm đúp để ẩn nhanh)">' + api.icon('save', 14, '#ffffff') + '</button>' +
          '<button class="xl-icon-btn" title="Hoàn tác">' + api.icon('undo', 14, '#ffffff') + '</button>' +
          '<button class="xl-icon-btn" title="Làm lại">' + api.icon('redo', 14, '#ffffff') + '</button>' +
        '</div>' +
        '<div class="xl-doc-title" id="wd-doc-title">' + escHtml(api.getFilename()) + ' — Word</div>' +
        '<div class="xl-tb-right">' +
          '<div class="xl-search-pill">' + api.icon('search', 12, '#ffffff') + '<span>Tìm kiếm (Alt+Q)</span></div>' +
          '<button class="xl-share-top">Chia sẻ</button>' +
          '<span class="xl-avatar">MA</span>' +
        '</div>' +
      '</div>' +
      '<div class="wd-ribbon-tabs">' +
        '<button class="wd-rtab">Tệp</button>' +
        '<button class="wd-rtab active">Trang đầu</button>' +
        '<button class="wd-rtab">Chèn</button>' +
        '<button class="wd-rtab">Thiết kế</button>' +
        '<button class="wd-rtab">Bố trí</button>' +
        '<button class="wd-rtab">Tham khảo</button>' +
        '<button class="wd-rtab">Xem lại</button>' +
        '<button class="wd-rtab">Xem</button>' +
      '</div>' +
      '<div class="wd-ribbon-bar">' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg">' + api.icon('paste', 20, '#2b579a') + '<span>Dán</span></button><div class="xl-rgroup-col"><button class="xl-rbtn">' + api.icon('cut', 13, '#444') + ' Cắt</button><button class="xl-rbtn">' + api.icon('copy', 13, '#444') + ' Chép</button></div></div><div class="xl-rgroup-label">Bảng tạm</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><div class="xl-rgroup-row"><select class="xl-rselect" style="width:118px"><option>Times New Roman</option><option>Calibri</option><option>Arial</option></select><select class="xl-rselect" style="width:44px"><option>13</option><option>12</option><option>14</option></select></div><div class="xl-rgroup-row"><button class="wd-fmt-btn" id="wd-btn-b" title="In đậm"><strong>B</strong></button><button class="wd-fmt-btn" id="wd-btn-i" title="In nghiêng"><em>I</em></button><button class="wd-fmt-btn" id="wd-btn-u" title="Gạch chân"><u>U</u></button><button class="wd-fmt-btn" title="Màu chữ">' + api.icon('palette', 13, '#2b579a') + '</button></div></div></div><div class="xl-rgroup-label">Phông chữ</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><div class="xl-rgroup-row"><button class="wd-fmt-btn" title="Danh sách">' + api.icon('wrapText', 13, '#444') + '</button><button class="wd-fmt-btn" title="Canh trái">' + api.icon('alignLeft', 13, '#444') + '</button><button class="wd-fmt-btn" title="Canh giữa">' + api.icon('alignCenter', 13, '#444') + '</button><button class="wd-fmt-btn" title="Canh phải">' + api.icon('alignRight', 13, '#444') + '</button></div><div class="xl-rgroup-row"><span style="font-size:10px;color:#64748b;padding:0 4px;">Giãn dòng: 1.5</span></div></div></div><div class="xl-rgroup-label">Đoạn văn</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg" id="wd-insert-fig-btn" title="Vẽ khung chèn hình/biểu đồ mới">' + api.icon('imageInsert', 20, '#2b579a') + '<span>Chèn hình</span></button><button class="xl-rbtn-lg" title="Chèn bảng biểu">' + api.icon('tableIcon', 20, '#2b579a') + '<span>Bảng</span></button></div><div class="xl-rgroup-label">Minh họa</div></div>' +
      '</div>' +
      '<div class="wd-ruler-h"><div class="wd-ruler-inner" style="display:flex;align-items:center;">' + rulerTicks + '</div></div>' +
      '<div class="wd-workspace" id="wd-workspace">' +
        '<div class="wd-pages-stack" id="wd-pages-stack">' + pagesBuilt.html + '</div>' +
      '</div>' +
      '<div class="wd-statusbar">' +
        '<div style="display:flex;align-items:center;gap:14px;">' +
          '<span id="wd-page-count" style="font-weight:600;">Trang 1 / ' + totalPages + '</span>' +
          '<span id="wd-word-count">0 từ</span>' +
          '<span>Tiếng Việt (Việt Nam)</span>' +
        '</div>' +
        '<div id="wd-status-right" style="display:flex;align-items:center;gap:10px;"><span>100%</span></div>' +
      '</div>';

    var workspace = document.getElementById('wd-workspace');
    var pageCountEl = document.getElementById('wd-page-count');
    var wordCountEl = document.getElementById('wd-word-count');
    var statusRight = document.getElementById('wd-status-right');

    // Stealth controls
    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('wd-save-btn'));
    api.bindTouchBoss(document.getElementById('wd-doc-title'));

    function refreshWordCount() {
      var stack = document.getElementById('wd-pages-stack');
      if (!stack || !wordCountEl) return;
      var c = countWordsNoBracketRegex(stack.innerText || '');
      wordCountEl.textContent = c.toLocaleString('vi-VN') + ' từ';
    }
    refreshWordCount();

    var stackEl = document.getElementById('wd-pages-stack');
    if (stackEl) {
      stackEl.addEventListener('input', refreshWordCount);
    }

    // Formatting commands
    function bindFmt(id, cmd) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('click', function () {
        document.execCommand(cmd, false, null);
      });
    }
    bindFmt('wd-btn-b', 'bold');
    bindFmt('wd-btn-i', 'italic');
    bindFmt('wd-btn-u', 'underline');

    // Insert custom slot
    var insBtn = document.getElementById('wd-insert-fig-btn');
    if (insBtn) {
      insBtn.addEventListener('click', function () {
        api.startDrawRegion();
      });
    }

    // Interactive TOC clicks
    var tocRows = root.querySelectorAll('.wd-toc-row[data-jump-page]');
    for (var tr = 0; tr < tocRows.length; tr++) {
      tocRows[tr].addEventListener('click', function () {
        var targetPage = this.getAttribute('data-jump-page');
        var pgEl = root.querySelector('.wd-page[data-page-num="' + targetPage + '"]');
        if (pgEl && workspace) {
          pgEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // Ribbon tab visual switching
    var rtabs = root.querySelectorAll('.wd-rtab');
    for (var rt = 0; rt < rtabs.length; rt++) {
      rtabs[rt].addEventListener('click', function () {
        for (var k = 0; k < rtabs.length; k++) rtabs[k].classList.remove('active');
        this.classList.add('active');
      });
    }

    // Passive rAF-throttled live scroll page counter
    var rafPending = false;
    function updatePageCounter() {
      rafPending = false;
      if (!workspace || !pageCountEl) return;
      var pages = workspace.querySelectorAll('.wd-page[data-page-num]');
      if (!pages.length) return;
      var wsTop = workspace.getBoundingClientRect().top;
      var bestPage = 1;
      var bestDist = 1e9;
      for (var p = 0; p < pages.length; p++) {
        var rect = pages[p].getBoundingClientRect();
        var mid = rect.top - wsTop + rect.height * 0.35;
        var dist = Math.abs(mid - 160);
        if (dist < bestDist) {
          bestDist = dist;
          bestPage = parseInt(pages[p].getAttribute('data-page-num'), 10) || (p + 1);
        }
      }
      pageCountEl.textContent = 'Trang ' + bestPage + ' / ' + totalPages;
    }

    function onWorkspaceScroll() {
      if (!rafPending) {
        rafPending = true;
        global.requestAnimationFrame(updatePageCounter);
      }
    }
    if (workspace) {
      workspace.addEventListener('scroll', onWorkspaceScroll, { passive: true });
      stateCleanup.push(function () { workspace.removeEventListener('scroll', onWorkspaceScroll); });
    }

    api.syncSlots();

    return {
      customSlotHost: workspace,
      dragBarTitle: 'Hình minh họa tài liệu Word',
      createCustomSlot: function () { return null; },
      onStateChange: function (s) {
        var titleEl = document.getElementById('wd-doc-title');
        if (titleEl) titleEl.textContent = api.getFilename() + ' — Word';
      },
      unmount: function () {
        for (var i = 0; i < stateCleanup.length; i++) stateCleanup[i]();
        stateCleanup = [];
      }
    };
  }

  global.AZ5Office.registerSkin('word', {
    id: 'word',
    name: 'Microsoft Word',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
