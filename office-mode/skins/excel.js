/* ==========================================================================
   AZ5 Office Mode — Skin: Microsoft Excel (320+ Rows / 60fps Incremental DOM)
   ========================================================================== */
(function (global) {
  'use strict';

  var COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseNumberClean(str) {
    if (typeof str === 'number') return isFinite(str) ? str : 0;
    var s = String(str || '').trim();
    if (!s) return 0;
    var neg = s.charAt(0) === '-';
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch >= '0' && ch <= '9') out += ch;
    }
    if (!out) return 0;
    var n = parseInt(out, 10);
    return neg ? -n : n;
  }

  function fmtNum(n) {
    if (n == null || isNaN(n)) return '0';
    return Math.round(n).toLocaleString('vi-VN');
  }

  function padNum(n, width) {
    var s = String(n);
    while (s.length < width) s = '0' + s;
    return s;
  }

  function makeDateStr(index) {
    // Spread across Jul 2026 -> Dec 2026 sequentially
    var dayOffset = index % 175;
    var d = new Date(2026, 6, 1 + dayOffset);
    return padNum(d.getDate(), 2) + '/' + padNum(d.getMonth() + 1, 2) + '/2026';
  }

  function generateSheetRows(tab) {
    var count = tab.rowCount || 320;
    var entities = tab.entities || ['Đơn vị đối tác'];
    var items = tab.items || [{ name: 'Hạng mục nghiệp vụ chuẩn', unit: 'Lô', basePrice: 1500000, costRate: 0.72 }];
    var statuses = tab.statuses || ['Đã ghi nhận'];
    var prefix = tab.codePrefix || 'CT-';

    var rows = [];
    // Row 0 -> Excel row 1
    rows.push({ type: 'banner', text: tab.title || 'BẢNG DỮ LIỆU TỔNG HỢP', raw: [], num: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
    // Row 1 -> Excel row 2
    rows.push({ type: 'subtitle', text: tab.subtitle || 'Dữ liệu đối soát kỳ 2026', raw: [], num: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });
    // Row 2 -> Excel row 3
    rows.push({ type: 'colhead', raw: (tab.headers || COLS).slice(0, 10), num: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] });

    var groupBlockIndices = [];
    var subtotalRowIndices = [];
    var allDataIndices = [];

    for (var i = 0; i < count; i++) {
      var ent = entities[(i * 7 + (i % 5)) % entities.length];
      var itm = items[(i * 3 + (i % 4)) % items.length];
      var st = statuses[(i + Math.floor(i / 7)) % statuses.length];
      var code = prefix + padNum(1001 + i, 4);
      var dateStr = makeDateStr(i);
      var qty = 2 + ((i * 5 + 3) % 24);
      var unitPrice = Math.round(itm.basePrice * (0.92 + ((i % 7) * 0.03)));
      var gross = qty * unitPrice;
      var cost = Math.round(gross * (itm.costRate || 0.7));
      var diff = gross - cost;

      var rowIdx = rows.length;
      var excelR = rowIdx + 1;
      rows.push({
        type: 'data',
        raw: [
          dateStr,
          code,
          ent,
          itm.name + ' (' + (itm.unit || 'ĐV') + ')',
          String(qty),
          fmtNum(unitPrice),
          '=E' + excelR + '*F' + excelR,
          fmtNum(cost),
          '=G' + excelR + '-H' + excelR,
          st
        ],
        num: [0, 0, 0, 0, qty, unitPrice, gross, cost, diff, 0]
      });
      groupBlockIndices.push(rowIdx);
      allDataIndices.push(rowIdx);

      if (count >= 80 && groupBlockIndices.length === 40 && i < count - 1) {
        var startR = groupBlockIndices[0] + 1;
        var endR = groupBlockIndices[groupBlockIndices.length - 1] + 1;
        var gSum = 0, hSum = 0, iSum = 0;
        for (var b = 0; b < groupBlockIndices.length; b++) {
          var dr = rows[groupBlockIndices[b]];
          gSum += dr.num[6];
          hSum += dr.num[7];
          iSum += dr.num[8];
        }
        var subIdx = rows.length;
        rows.push({
          type: 'subtotal',
          blockIndices: groupBlockIndices.slice(),
          raw: [
            '', '', 'Cộng nhóm kỳ (' + startR + '–' + endR + ')',
            '40 dòng phát sinh liên tục', '', '',
            '=SUM(G' + startR + ':G' + endR + ')',
            '=SUM(H' + startR + ':H' + endR + ')',
            '=SUM(I' + startR + ':I' + endR + ')',
            'Đã kiểm tra'
          ],
          num: [0, 0, 0, 0, 0, 0, gSum, hSum, iSum, 0]
        });
        subtotalRowIndices.push(subIdx);
        groupBlockIndices = [];
      }
    }

    // Final subtotal if partial group left & large sheet
    if (count >= 80 && groupBlockIndices.length > 0 && subtotalRowIndices.length > 0) {
      var stR = groupBlockIndices[0] + 1;
      var enR = groupBlockIndices[groupBlockIndices.length - 1] + 1;
      var gS2 = 0, hS2 = 0, iS2 = 0;
      for (var b2 = 0; b2 < groupBlockIndices.length; b2++) {
        var dr2 = rows[groupBlockIndices[b2]];
        gS2 += dr2.num[6];
        hS2 += dr2.num[7];
        iS2 += dr2.num[8];
      }
      var subIdx2 = rows.length;
      rows.push({
        type: 'subtotal',
        blockIndices: groupBlockIndices.slice(),
        raw: [
          '', '', 'Cộng nhóm cuối (' + stR + '–' + enR + ')',
          groupBlockIndices.length + ' dòng phát sinh', '', '',
          '=SUM(G' + stR + ':G' + enR + ')',
          '=SUM(H' + stR + ':H' + enR + ')',
          '=SUM(I' + stR + ':I' + enR + ')',
          'Đã đối soát'
        ],
        num: [0, 0, 0, 0, 0, 0, gS2, hS2, iS2, 0]
      });
      subtotalRowIndices.push(subIdx2);
    }

    // Grand Total row
    var grandG = 0, grandH = 0, grandI = 0;
    for (var a = 0; a < allDataIndices.length; a++) {
      var ad = rows[allDataIndices[a]];
      grandG += ad.num[6];
      grandH += ad.num[7];
      grandI += ad.num[8];
    }
    var firstDataR = 4;
    var lastDataR = rows.length;
    rows.push({
      type: 'total',
      allDataIndices: allDataIndices,
      subtotalRowIndices: subtotalRowIndices,
      raw: [
        '', 'TỔNG CỘNG', 'Toàn bộ ' + count + ' dòng dữ liệu', 'Công thức tự động cập nhật',
        '', '',
        '=SUM(G' + firstDataR + ':G' + lastDataR + ')',
        '=SUM(H' + firstDataR + ':H' + lastDataR + ')',
        '=SUM(I' + firstDataR + ':I' + lastDataR + ')',
        'Khớp 100%'
      ],
      num: [0, 0, 0, 0, 0, 0, grandG, grandH, grandI, 0]
    });

    return { rows: rows, subtotalRowIndices: subtotalRowIndices, totalRowIdx: rows.length - 1 };
  }

  function buildExcelChartSvg(pack) {
    var cs = pack && pack.sheets && pack.sheets.chartSeries ? pack.sheets.chartSeries : null;
    var labels = cs && cs.labels ? cs.labels : ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    var s1 = cs && cs.s1 ? cs.s1 : [48, 52, 55, 61, 67, 74];
    var s2 = cs && cs.s2 ? cs.s2 : [34, 37, 39, 43, 47, 51];
    var maxV = 1;
    for (var i = 0; i < s1.length; i++) {
      if (s1[i] > maxV) maxV = s1[i];
      if (s2[i] > maxV) maxV = s2[i];
    }
    var bars = '';
    var polyPts = [];
    for (var j = 0; j < labels.length; j++) {
      var x0 = 54 + j * 64;
      var h1 = Math.max(12, Math.round((s1[j] / maxV) * 124));
      var h2 = Math.max(10, Math.round((s2[j] / maxV) * 124));
      bars += '<rect x="' + x0 + '" y="' + (162 - h1) + '" width="18" height="' + h1 + '" fill="#217346"/>';
      bars += '<rect x="' + (x0 + 21) + '" y="' + (162 - h2) + '" width="18" height="' + h2 + '" fill="#83be9b"/>';
      bars += '<text x="' + (x0 + 19) + '" y="177" font-size="10" fill="#444" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
      polyPts.push((x0 + 19) + ',' + Math.max(36, 152 - h1));
    }
    var title = (pack && pack.sheets && pack.sheets.chartTitle) || 'Biểu đồ phân tích số liệu điều hành 6 tháng cuối năm 2026';
    return (
      '<svg viewBox="0 0 460 205" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="230" y="18" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">' + escHtml(title) + '</text>' +
        '<line x1="40" y1="30" x2="40" y2="162" stroke="#cbd5e1" stroke-width="1"/>' +
        '<line x1="40" y1="162" x2="442" y2="162" stroke="#94a3b8" stroke-width="1"/>' +
        '<line x1="40" y1="118" x2="442" y2="118" stroke="#f1f5f9" stroke-width="1"/>' +
        '<line x1="40" y1="74" x2="442" y2="74" stroke="#f1f5f9" stroke-width="1"/>' +
        bars +
        '<polyline fill="none" stroke="#d97706" stroke-width="2" points="' + polyPts.join(' ') + '"/>' +
        '<rect x="130" y="188" width="10" height="7" fill="#217346"/><text x="144" y="195" font-size="9.5" fill="#334155">' + escHtml(cs && cs.s1Name ? cs.s1Name : 'Thực đạt') + '</text>' +
        '<rect x="255" y="188" width="10" height="7" fill="#83be9b"/><text x="269" y="195" font-size="9.5" fill="#334155">' + escHtml(cs && cs.s2Name ? cs.s2Name : 'Chi phí / Chỉ tiêu') + '</text>' +
      '</svg>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var tabs = (pack && pack.sheets && Array.isArray(pack.sheets.tabs) && pack.sheets.tabs.length)
      ? pack.sheets.tabs
      : [{
          name: 'Tong_hop_Q4',
          title: 'BÁO CÁO TỔNG HỢP SỐ LIỆU ĐIỀU HÀNH NĂM 2026 (ĐVT: VNĐ)',
          subtitle: '320 dòng phát sinh liên tục • Tự động cộng tổng theo nhóm 40 dòng',
          headers: ['Ngày CT', 'Mã CT', 'Đối tác / Bộ phận', 'Nội dung chi tiết', 'SL', 'Đơn giá', 'Giá trị', 'Chi phí', 'Chênh lệch', 'Trạng thái'],
          codePrefix: 'XL26-',
          rowCount: 320,
          entities: ['Bộ phận A', 'Bộ phận B', 'Chi nhánh Hà Nội', 'Chi nhánh TP.HCM'],
          items: [{ name: 'Hạng mục nghiệm thu định kỳ', unit: 'Lô', basePrice: 4500000, costRate: 0.72 }],
          statuses: ['Hoàn thành', 'Đã duyệt']
        }];

    var activeTabIdx = 0;
    var sheetCache = {};
    var selectedRow = 3;
    var selectedCol = 4;
    var selectedCellEl = null;

    function getTabData(idx) {
      if (!sheetCache[idx]) sheetCache[idx] = generateSheetRows(tabs[idx]);
      return sheetCache[idx];
    }

    var tabButtonsHtml = '';
    for (var ti = 0; ti < tabs.length; ti++) {
      tabButtonsHtml += '<button class="xl-sheet-tab' + (ti === 0 ? ' active' : '') + '" data-tab-idx="' + ti + '">' + escHtml(tabs[ti].name) + '</button>';
    }

    var colHeadHtml = '<th style="width:36px;"></th>';
    for (var ci = 0; ci < COLS.length; ci++) {
      colHeadHtml += '<th data-col="' + ci + '">' + COLS[ci] + '</th>';
    }

    rootEl.innerHTML =
      '<div class="xl-titlebar">' +
        '<div class="xl-tb-left">' +
          '<span class="xl-app-svg">' + api.getAppIconSvg('excel') + '</span>' +
          '<div class="xl-autosave"><span>Tự động lưu</span><span class="xl-toggle-track"><span style="display:block;width:11px;height:11px;border-radius:50%;background:#fff;margin-left:14px"></span></span></div>' +
          '<button class="xl-icon-btn" id="xl-save-btn" title="Lưu bảng tính (Chạm đúp ẩn nhanh)">' + api.icon('save', 14, '#ffffff') + '</button>' +
          '<button class="xl-icon-btn" title="Hoàn tác">' + api.icon('undo', 14, '#ffffff') + '</button>' +
          '<button class="xl-icon-btn" title="Làm lại">' + api.icon('redo', 14, '#ffffff') + '</button>' +
        '</div>' +
        '<div class="xl-doc-title" id="xl-doc-title">' + escHtml(api.getFilename()) + ' — Excel</div>' +
        '<div class="xl-tb-right">' +
          '<div class="xl-search-pill">' + api.icon('search', 12, '#ffffff') + '<span>Tìm kiếm (Alt+Q)</span></div>' +
          '<button class="xl-share-top">Chia sẻ</button>' +
          '<span class="xl-avatar">KT</span>' +
        '</div>' +
      '</div>' +
      '<div class="xl-ribbon-tabs">' +
        '<button class="xl-rtab">Tệp</button>' +
        '<button class="xl-rtab active">Trang đầu</button>' +
        '<button class="xl-rtab">Chèn</button>' +
        '<button class="xl-rtab">Bố cục trang</button>' +
        '<button class="xl-rtab">Công thức</button>' +
        '<button class="xl-rtab">Dữ liệu</button>' +
        '<button class="xl-rtab">Xem lại</button>' +
        '<button class="xl-rtab">Xem</button>' +
      '</div>' +
      '<div class="xl-ribbon-bar">' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg">' + api.icon('paste', 20, '#217346') + '<span>Dán</span></button><div class="xl-rgroup-col"><button class="xl-rbtn">' + api.icon('cut', 13, '#444') + ' Cắt</button><button class="xl-rbtn">' + api.icon('copy', 13, '#444') + ' Chép</button></div></div><div class="xl-rgroup-label">Bảng tạm</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><div class="xl-rgroup-row"><select class="xl-rselect" style="width:96px"><option>Calibri</option><option>Arial</option><option>Tahoma</option></select><select class="xl-rselect" style="width:42px"><option>11</option><option>10</option><option>12</option></select></div><div class="xl-rgroup-row"><button class="xl-rbtn"><strong>B</strong></button><button class="xl-rbtn"><em>I</em></button><button class="xl-rbtn"><u>U</u></button><button class="xl-rbtn">' + api.icon('borders', 12, '#444') + '</button></div></div></div><div class="xl-rgroup-label">Phông chữ</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><div class="xl-rgroup-row"><button class="xl-rbtn">' + api.icon('alignLeft', 13, '#444') + '</button><button class="xl-rbtn">' + api.icon('alignCenter', 13, '#444') + '</button><button class="xl-rbtn">' + api.icon('alignRight', 13, '#444') + '</button></div><div class="xl-rgroup-row"><button class="xl-rbtn">Gộp ô</button><button class="xl-rbtn">Ngắt dòng</button></div></div></div><div class="xl-rgroup-label">Căn chỉnh</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><div class="xl-rgroup-col"><select class="xl-rselect" style="width:92px"><option>Kế toán (₫)</option><option>Số thập phân</option><option>Phần trăm</option></select><div class="xl-rgroup-row"><button class="xl-rbtn">000</button><button class="xl-rbtn">%</button><button class="xl-rbtn">.00</button></div></div></div><div class="xl-rgroup-label">Số liệu</div></div>' +
        '<div class="xl-sep"></div>' +
        '<div class="xl-rgroup"><div class="xl-rgroup-body"><button class="xl-rbtn-lg" id="xl-insert-chart-btn" title="Vẽ vùng biểu đồ nhúng mới">' + api.icon('chartInsert', 20, '#217346') + '<span>Biểu đồ</span></button><button class="xl-rbtn-lg">' + api.icon('autoSum', 20, '#217346') + '<span>AutoSum</span></button><button class="xl-rbtn-lg">' + api.icon('sortFilter', 20, '#217346') + '<span>Bộ lọc</span></button></div><div class="xl-rgroup-label">Phân tích &amp; Dữ liệu</div></div>' +
      '</div>' +
      '<div class="xl-formula-bar">' +
        '<input class="xl-name-box" id="xl-name-box" value="E4" readonly/>' +
        '<span class="xl-fx-label">fx</span>' +
        '<input class="xl-fx-input" id="xl-fx-input" value=""/>' +
      '</div>' +
      '<div class="xl-workspace" id="xl-workspace">' +
        '<table class="xl-table" id="xl-table">' +
          '<thead><tr id="xl-col-headers">' + colHeadHtml + '</tr></thead>' +
          '<tbody id="xl-tbody"></tbody>' +
        '</table>' +
        '<div class="xl-chart-slot az5-slot" data-slot-id="xl-main-chart" data-slot-label="Biểu đồ tổng hợp Excel" data-video-slot="chart">' +
          '<div class="xl-camo-chart">' + buildExcelChartSvg(pack) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="xl-sheet-bar" id="xl-sheet-bar">' +
        tabButtonsHtml +
        '<span style="padding:0 8px;color:#64748b;font-size:13px;">+</span>' +
      '</div>' +
      '<div class="xl-statusbar">' +
        '<span id="xl-status-left">Sẵn sàng • Đã tải 320+ dòng dữ liệu</span>' +
        '<div id="xl-status-right" style="display:flex;align-items:center;gap:10px;"><span>100%</span></div>' +
      '</div>';

    var workspace = document.getElementById('xl-workspace');
    var tbody = document.getElementById('xl-tbody');
    var colHdrRow = document.getElementById('xl-col-headers');
    var nameBox = document.getElementById('xl-name-box');
    var fxInput = document.getElementById('xl-fx-input');
    var statusLeft = document.getElementById('xl-status-left');
    var statusRight = document.getElementById('xl-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('xl-save-btn'));
    api.bindTouchBoss(document.getElementById('xl-doc-title'));

    var rtabs = rootEl.querySelectorAll('.xl-rtab');
    for (var rt = 0; rt < rtabs.length; rt++) {
      rtabs[rt].addEventListener('click', function () {
        for (var k = 0; k < rtabs.length; k++) rtabs[k].classList.remove('active');
        this.classList.add('active');
      });
    }

    document.getElementById('xl-insert-chart-btn').addEventListener('click', function () {
      api.startDrawRegion();
    });

    function getCellDisplay(rowObj, c) {
      if (rowObj.type === 'data') {
        if (c === 6 || c === 8) return fmtNum(rowObj.num[c]);
        return rowObj.raw[c] || '';
      }
      if (rowObj.type === 'subtotal' || rowObj.type === 'total') {
        if (c === 6 || c === 7 || c === 8) return fmtNum(rowObj.num[c]);
        return rowObj.raw[c] || '';
      }
      return rowObj.raw[c] || '';
    }

    function renderActiveSheet() {
      var data = getTabData(activeTabIdx);
      var rows = data.rows;
      var parts = [];

      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var trClass = '';
        if (row.type === 'subtotal') trClass = ' class="subtotal-row"';
        parts.push('<tr' + trClass + ' data-row="' + r + '"><th class="xl-row-hdr">' + (r + 1) + '</th>');

        if (row.type === 'banner') {
          parts.push('<td class="xl-cell header-row" colspan="10" data-r="' + r + '" data-c="0" style="text-align:left;padding-left:8px;">' + escHtml(row.text) + '</td>');
        } else if (row.type === 'subtitle') {
          parts.push('<td class="xl-cell" colspan="10" data-r="' + r + '" data-c="0" style="background:#f8fafc;color:#475569;font-style:italic;padding-left:8px;">' + escHtml(row.text) + '</td>');
        } else if (row.type === 'colhead') {
          for (var ch = 0; ch < 10; ch++) {
            parts.push('<td class="xl-cell header-row" data-r="' + r + '" data-c="' + ch + '">' + escHtml(row.raw[ch] || '') + '</td>');
          }
        } else {
          for (var c = 0; c < 10; c++) {
            var cls = 'xl-cell';
            if (row.type === 'total') cls += ' total-cell';
            if (c >= 4 && c <= 8) cls += ' num';
            var editable = (row.type === 'data' && c !== 6 && c !== 8) ? ' contenteditable="true"' : '';
            parts.push('<td class="' + cls + '" data-r="' + r + '" data-c="' + c + '"' + editable + '>' + escHtml(getCellDisplay(row, c)) + '</td>');
          }
        }
        parts.push('</tr>');
      }
      tbody.innerHTML = parts.join('');
      selectedCellEl = null;
      selectCell(3, 4);
      if (statusLeft) {
        statusLeft.textContent = 'Sheet "' + tabs[activeTabIdx].name + '" • ' + (tabs[activeTabIdx].rowCount || 0) + ' dòng dữ liệu';
      }
    }

    function getCellEl(r, c) {
      return tbody.querySelector('td[data-r="' + r + '"][data-c="' + c + '"]');
    }

    function selectCell(r, c) {
      if (selectedCellEl) selectedCellEl.classList.remove('selected');
      var prevActiveHdrs = rootEl.querySelectorAll('.xl-hdr-active');
      for (var p = 0; p < prevActiveHdrs.length; p++) prevActiveHdrs[p].classList.remove('xl-hdr-active');

      selectedRow = r;
      selectedCol = c;
      var td = getCellEl(r, c);
      if (td) {
        td.classList.add('selected');
        selectedCellEl = td;
      }
      var colTh = colHdrRow.querySelector('th[data-col="' + c + '"]');
      if (colTh) colTh.classList.add('xl-hdr-active');
      var tr = tbody.querySelector('tr[data-row="' + r + '"] .xl-row-hdr');
      if (tr) tr.classList.add('xl-hdr-active');

      var data = getTabData(activeTabIdx);
      var rowObj = data.rows[r];
      if (nameBox) nameBox.value = COLS[c] + (r + 1);
      if (fxInput && rowObj) {
        if (rowObj.type === 'banner' || rowObj.type === 'subtitle') {
          fxInput.value = rowObj.text || '';
        } else {
          fxInput.value = rowObj.raw[c] != null ? rowObj.raw[c] : '';
        }
      }
      if (statusLeft && rowObj && rowObj.type === 'data') {
        statusLeft.textContent = 'Tổng cộng dòng ' + (r + 1) + ': Giá trị = ' + fmtNum(rowObj.num[6]) + ' ₫ • Chênh lệch = ' + fmtNum(rowObj.num[8]) + ' ₫';
      }
    }

    function applyIncrementalUpdate(r, c, newText) {
      var data = getTabData(activeTabIdx);
      var row = data.rows[r];
      if (!row || row.type !== 'data') return;

      if (c === 4 || c === 5 || c === 7) {
        var val = parseNumberClean(newText);
        row.num[c] = val;
        row.raw[c] = (c === 4) ? String(val) : fmtNum(val);
        row.num[6] = row.num[4] * row.num[5];
        row.num[8] = row.num[6] - row.num[7];

        var tdG = getCellEl(r, 6);
        var tdI = getCellEl(r, 8);
        if (tdG) tdG.textContent = fmtNum(row.num[6]);
        if (tdI) tdI.textContent = fmtNum(row.num[8]);

        // Recompute enclosing subtotal (if any) without rebuilding table
        for (var s = 0; s < data.subtotalRowIndices.length; s++) {
          var subIdx = data.subtotalRowIndices[s];
          var subRow = data.rows[subIdx];
          if (subRow.blockIndices && subRow.blockIndices.indexOf(r) !== -1) {
            var gS = 0, hS = 0, iS = 0;
            for (var k = 0; k < subRow.blockIndices.length; k++) {
              var dr = data.rows[subRow.blockIndices[k]];
              gS += dr.num[6];
              hS += dr.num[7];
              iS += dr.num[8];
            }
            subRow.num[6] = gS;
            subRow.num[7] = hS;
            subRow.num[8] = iS;
            var sG = getCellEl(subIdx, 6);
            var sH = getCellEl(subIdx, 7);
            var sI = getCellEl(subIdx, 8);
            if (sG) sG.textContent = fmtNum(gS);
            if (sH) sH.textContent = fmtNum(hS);
            if (sI) sI.textContent = fmtNum(iS);
            break;
          }
        }

        // Recompute Grand Total row incrementally
        var totRow = data.rows[data.totalRowIdx];
        if (totRow && totRow.allDataIndices) {
          var gg = 0, gh = 0, gi = 0;
          for (var a = 0; a < totRow.allDataIndices.length; a++) {
            var ad = data.rows[totRow.allDataIndices[a]];
            gg += ad.num[6];
            gh += ad.num[7];
            gi += ad.num[8];
          }
          totRow.num[6] = gg;
          totRow.num[7] = gh;
          totRow.num[8] = gi;
          var tG = getCellEl(data.totalRowIdx, 6);
          var tH = getCellEl(data.totalRowIdx, 7);
          var tI = getCellEl(data.totalRowIdx, 8);
          if (tG) tG.textContent = fmtNum(gg);
          if (tH) tH.textContent = fmtNum(gh);
          if (tI) tI.textContent = fmtNum(gi);
        }
      } else {
        row.raw[c] = newText;
      }

      if (fxInput && selectedRow === r && selectedCol === c) {
        fxInput.value = row.raw[c] || '';
      }
    }

    tbody.addEventListener('click', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      var r = parseInt(td.getAttribute('data-r'), 10);
      var c = parseInt(td.getAttribute('data-c'), 10);
      selectCell(r, c);
    });

    tbody.addEventListener('focusout', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      var r = parseInt(td.getAttribute('data-r'), 10);
      var c = parseInt(td.getAttribute('data-c'), 10);
      var data = getTabData(activeTabIdx);
      var row = data.rows[r];
      if (!row || row.type !== 'data') return;
      if (c === 4 || c === 5 || c === 7) {
        applyIncrementalUpdate(r, c, td.textContent);
        td.textContent = getCellDisplay(row, c);
      } else if (c !== 6 && c !== 8) {
        row.raw[c] = td.textContent;
      }
    });

    tbody.addEventListener('input', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      var r = parseInt(td.getAttribute('data-r'), 10);
      var c = parseInt(td.getAttribute('data-c'), 10);
      applyIncrementalUpdate(r, c, td.textContent);
    });

    if (fxInput) {
      fxInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var td = getCellEl(selectedRow, selectedCol);
          if (td && td.getAttribute('contenteditable') === 'true') {
            applyIncrementalUpdate(selectedRow, selectedCol, fxInput.value);
            var data = getTabData(activeTabIdx);
            td.textContent = getCellDisplay(data.rows[selectedRow], selectedCol);
          }
        }
      });
    }

    var sheetBtns = rootEl.querySelectorAll('#xl-sheet-bar .xl-sheet-tab');
    for (var sb = 0; sb < sheetBtns.length; sb++) {
      sheetBtns[sb].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-tab-idx'), 10) || 0;
        activeTabIdx = idx;
        for (var k = 0; k < sheetBtns.length; k++) sheetBtns[k].classList.remove('active');
        this.classList.add('active');
        renderActiveSheet();
        if (workspace) workspace.scrollTop = 0;
      });
    }

    renderActiveSheet();
    api.syncSlots();

    return {
      customSlotHost: workspace,
      dragBarTitle: 'Biểu đồ bảng tính Excel',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dt = document.getElementById('xl-doc-title');
        if (dt) dt.textContent = api.getFilename() + ' — Excel';
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('excel', {
    id: 'excel',
    name: 'Microsoft Excel',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
