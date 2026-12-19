/* ==========================================================================
   AZ5 Office Mode — Skin: Google Sheets (320+ Rows / 60fps Incremental DOM)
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
    var dayOffset = index % 175;
    var d = new Date(2026, 6, 1 + dayOffset);
    return padNum(d.getDate(), 2) + '/' + padNum(d.getMonth() + 1, 2) + '/2026';
  }

  function generateRows(tab) {
    var count = tab.rowCount || 320;
    var entities = tab.entities || ['Đối tác nội bộ'];
    var items = tab.items || [{ name: 'Hạng mục công việc', unit: 'Lô', basePrice: 2000000, costRate: 0.7 }];
    var statuses = tab.statuses || ['Hoàn tất'];
    var prefix = tab.codePrefix || 'GS-';

    var rows = [];
    rows.push({ type: 'banner', text: tab.title || 'BẢNG TÍNH DỮ LIỆU TRỰC TUYẾN', raw: [], num: [0,0,0,0,0,0,0,0,0,0] });
    rows.push({ type: 'subtitle', text: tab.subtitle || 'Cập nhật tự động theo nhóm nghiệp vụ', raw: [], num: [0,0,0,0,0,0,0,0,0,0] });
    rows.push({ type: 'colhead', raw: (tab.headers || COLS).slice(0, 10), num: [0,0,0,0,0,0,0,0,0,0] });

    var groupBlock = [];
    var subtotalRowIndices = [];
    var allDataIndices = [];

    for (var i = 0; i < count; i++) {
      var ent = entities[(i * 7 + (i % 5)) % entities.length];
      var itm = items[(i * 3 + (i % 4)) % items.length];
      var st = statuses[(i + Math.floor(i / 7)) % statuses.length];
      var code = prefix + padNum(2001 + i, 4);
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
          makeDateStr(i), code, ent, itm.name,
          String(qty), fmtNum(unitPrice),
          '=E' + excelR + '*F' + excelR,
          fmtNum(cost),
          '=G' + excelR + '-H' + excelR,
          st
        ],
        num: [0, 0, 0, 0, qty, unitPrice, gross, cost, diff, 0]
      });
      groupBlock.push(rowIdx);
      allDataIndices.push(rowIdx);

      if (count >= 80 && groupBlock.length === 40 && i < count - 1) {
        var stR = groupBlock[0] + 1;
        var enR = groupBlock[groupBlock.length - 1] + 1;
        var gs = 0, hs = 0, is = 0;
        for (var b = 0; b < groupBlock.length; b++) {
          var dr = rows[groupBlock[b]];
          gs += dr.num[6]; hs += dr.num[7]; is += dr.num[8];
        }
        var subIdx = rows.length;
        rows.push({
          type: 'subtotal',
          blockIndices: groupBlock.slice(),
          raw: ['', '', 'Cộng nhóm (' + stR + '–' + enR + ')', '40 dòng phát sinh', '', '', '=SUM(G' + stR + ':G' + enR + ')', '=SUM(H' + stR + ':H' + enR + ')', '=SUM(I' + stR + ':I' + enR + ')', 'Đã kiểm tra'],
          num: [0, 0, 0, 0, 0, 0, gs, hs, is, 0]
        });
        subtotalRowIndices.push(subIdx);
        groupBlock = [];
      }
    }

    if (count >= 80 && groupBlock.length > 0 && subtotalRowIndices.length > 0) {
      var sR2 = groupBlock[0] + 1;
      var eR2 = groupBlock[groupBlock.length - 1] + 1;
      var gs2 = 0, hs2 = 0, is2 = 0;
      for (var b2 = 0; b2 < groupBlock.length; b2++) {
        var dr2 = rows[groupBlock[b2]];
        gs2 += dr2.num[6]; hs2 += dr2.num[7]; is2 += dr2.num[8];
      }
      var subIdx2 = rows.length;
      rows.push({
        type: 'subtotal',
        blockIndices: groupBlock.slice(),
        raw: ['', '', 'Cộng nhóm cuối (' + sR2 + '–' + eR2 + ')', groupBlock.length + ' dòng', '', '', '=SUM(G' + sR2 + ':G' + eR2 + ')', '=SUM(H' + sR2 + ':H' + eR2 + ')', '=SUM(I' + sR2 + ':I' + eR2 + ')', 'Đã kiểm tra'],
        num: [0, 0, 0, 0, 0, 0, gs2, hs2, is2, 0]
      });
      subtotalRowIndices.push(subIdx2);
    }

    var gg = 0, gh = 0, gi = 0;
    for (var a = 0; a < allDataIndices.length; a++) {
      var ad = rows[allDataIndices[a]];
      gg += ad.num[6]; gh += ad.num[7]; gi += ad.num[8];
    }
    var lastR = rows.length;
    rows.push({
      type: 'total',
      allDataIndices: allDataIndices,
      subtotalRowIndices: subtotalRowIndices,
      raw: ['', 'TỔNG CỘNG', 'Toàn bộ ' + count + ' dòng', 'Công thức SUM tự động', '', '', '=SUM(G4:G' + lastR + ')', '=SUM(H4:H' + lastR + ')', '=SUM(I4:I' + lastR + ')', 'Khớp 100%'],
      num: [0, 0, 0, 0, 0, 0, gg, gh, gi, 0]
    });

    return { rows: rows, subtotalRowIndices: subtotalRowIndices, totalRowIdx: rows.length - 1 };
  }

  function buildSheetsChartSvg(pack, compact) {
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
    for (var j = 0; j < labels.length; j++) {
      var x0 = 42 + j * 56;
      var h1 = Math.max(10, Math.round((s1[j] / maxV) * 102));
      var h2 = Math.max(8, Math.round((s2[j] / maxV) * 102));
      bars += '<rect x="' + x0 + '" y="' + (142 - h1) + '" width="16" height="' + h1 + '" rx="2" fill="#1e8e3e"/>';
      bars += '<rect x="' + (x0 + 19) + '" y="' + (142 - h2) + '" width="16" height="' + h2 + '" rx="2" fill="#a8dab5"/>';
      bars += '<text x="' + (x0 + 17) + '" y="156" font-size="9.5" fill="#5f6368" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
    }
    var title = compact ? 'Phân tích nhanh theo tháng' : ((pack && pack.sheets && pack.sheets.chartTitle) || 'Biểu đồ phân tích số liệu');
    return (
      '<svg viewBox="0 0 390 180" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="195" y="16" font-size="11" font-weight="600" fill="#202124" text-anchor="middle">' + escHtml(title) + '</text>' +
        '<line x1="30" y1="28" x2="30" y2="142" stroke="#dadce0" stroke-width="1"/>' +
        '<line x1="30" y1="142" x2="375" y2="142" stroke="#9aa0a6" stroke-width="1"/>' +
        bars +
        '<rect x="112" y="165" width="9" height="6" fill="#1e8e3e"/><text x="125" y="171" font-size="9" fill="#3c4043">' + escHtml(cs && cs.s1Name ? cs.s1Name : 'Thực đạt') + '</text>' +
        '<rect x="215" y="165" width="9" height="6" fill="#a8dab5"/><text x="228" y="171" font-size="9" fill="#3c4043">' + escHtml(cs && cs.s2Name ? cs.s2Name : 'Mục tiêu') + '</text>' +
      '</svg>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var tabs = (pack && pack.sheets && Array.isArray(pack.sheets.tabs) && pack.sheets.tabs.length)
      ? pack.sheets.tabs
      : [{
          name: 'Tong_hop_Q4',
          title: 'BẢNG THEO DÕI SỐ LIỆU ĐIỀU HÀNH NĂM 2026',
          subtitle: '320 dòng phát sinh chi tiết',
          headers: ['Ngày CT', 'Mã CT', 'Đối tác / Bộ phận', 'Nội dung', 'SL', 'Đơn giá', 'Giá trị', 'Chi phí', 'Chênh lệch', 'Trạng thái'],
          codePrefix: 'GS26-',
          rowCount: 320,
          entities: ['Nhóm nghiệp vụ A', 'Nhóm nghiệp vụ B'],
          items: [{ name: 'Hạng mục nghiệm thu', unit: 'Lô', basePrice: 3800000, costRate: 0.72 }],
          statuses: ['Đã hoàn thành']
        }];

    var activeTabIdx = 0;
    var cache = {};
    var selectedRow = 3;
    var selectedCol = 4;
    var selectedCellEl = null;

    function getData(idx) {
      if (!cache[idx]) cache[idx] = generateRows(tabs[idx]);
      return cache[idx];
    }

    var sheetTabsHtml = '';
    for (var ti = 0; ti < tabs.length; ti++) {
      sheetTabsHtml += '<button class="gs-sheet-tab' + (ti === 0 ? ' active' : '') + '" data-tab-idx="' + ti + '">' + escHtml(tabs[ti].name) + '</button>';
    }
    var colHeadHtml = '<th style="width:36px;"></th>';
    for (var ci = 0; ci < COLS.length; ci++) {
      colHeadHtml += '<th data-col="' + ci + '">' + COLS[ci] + '</th>';
    }

    rootEl.innerHTML =
      '<div class="gd-header">' +
        '<div class="gd-head-left">' +
          '<div class="gd-doc-ico" id="gs-home-ico" title="Trang chủ Google Sheets (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('gsheets') + '</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span class="gd-doc-name" id="gs-doc-name">' + escHtml(api.getFilename()) + '</span>' +
              '<span style="font-size:11px;color:#5f6368;">Đã lưu vào Drive</span>' +
            '</div>' +
            '<div class="gd-menubar"><span>Tệp</span><span>Chỉnh sửa</span><span>Xem</span><span>Chèn</span><span>Định dạng</span><span>Dữ liệu</span><span>Công cụ</span><span>Trợ giúp</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="gd-head-right">' +
          '<button class="gd-share-pill" style="background:#c2e7ff;">' + api.icon('lock', 13, '#001d35') + ' Chia sẻ</button>' +
          '<span class="xl-avatar" style="background:#1e8e3e;">GS</span>' +
        '</div>' +
      '</div>' +
      '<div class="gd-toolbar">' +
        '<button class="wd-fmt-btn" title="Hoàn tác">' + api.icon('undo', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="Làm lại">' + api.icon('redo', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="In">' + api.icon('print', 14, '#444') + '</button>' +
        '<select class="xl-rselect" style="width:60px"><option>100%</option><option>90%</option></select>' +
        '<div class="xl-sep"></div>' +
        '<button class="wd-fmt-btn"><strong>₫</strong></button><button class="wd-fmt-btn">%</button><button class="wd-fmt-btn">000</button>' +
        '<div class="xl-sep"></div>' +
        '<select class="xl-rselect" style="width:84px"><option>Mặc định</option><option>Arial</option></select>' +
        '<button class="wd-fmt-btn"><strong>B</strong></button><button class="wd-fmt-btn"><em>I</em></button>' +
        '<div class="xl-sep"></div>' +
        '<button class="wd-fmt-btn" id="gs-insert-chart-btn" title="Chèn biểu đồ mới">' + api.icon('chartInsert', 15, '#1e8e3e') + '</button>' +
        '<button class="wd-fmt-btn" title="Bộ lọc">' + api.icon('sortFilter', 14, '#444') + '</button>' +
        '<button class="wd-fmt-btn" title="Hàm SUM">' + api.icon('autoSum', 14, '#444') + '</button>' +
      '</div>' +
      '<div class="xl-formula-bar">' +
        '<input class="xl-name-box" id="gs-name-box" value="E4" readonly/>' +
        '<span class="xl-fx-label">fx</span>' +
        '<input class="xl-fx-input" id="gs-fx-input" value=""/>' +
      '</div>' +
      '<div class="gs-body">' +
        '<div class="xl-workspace" id="gs-workspace" style="flex:1;">' +
          '<table class="xl-table gs-table" id="gs-table">' +
            '<thead><tr id="gs-col-headers">' + colHeadHtml + '</tr></thead>' +
            '<tbody id="gs-tbody"></tbody>' +
          '</table>' +
          '<div class="gs-sheet-chart-card az5-slot" data-slot-id="gs-sheet-chart" data-slot-label="Biểu đồ Google Sheets" data-video-slot="chart">' +
            buildSheetsChartSvg(pack, false) +
          '</div>' +
        '</div>' +
        '<div class="gs-right-sidebar">' +
          '<div class="gs-sb-head"><span>Trình chỉnh sửa Biểu đồ</span></div>' +
          '<div class="gs-sb-preview az5-slot" data-slot-id="gs-side-chart" data-slot-label="Xem trước Biểu đồ bên" data-video-slot="chart">' +
            buildSheetsChartSvg(pack, true) +
          '</div>' +
          '<div style="padding:10px;font-size:11.5px;color:#5f6368;line-height:1.5;">' +
            '<div style="font-weight:600;color:#202124;margin-bottom:4px;">Phạm vi dữ liệu</div>' +
            '<div style="border:1px solid #dadce0;padding:5px 8px;border-radius:4px;background:#f8f9fa;margin-bottom:8px;">A4:J324 (Tự động cập nhật)</div>' +
            '<div style="font-weight:600;color:#202124;margin-bottom:4px;">Gợi ý phân tích</div>' +
            '<div>Đã phát hiện ' + (tabs[0].rowCount || 320) + ' bản ghi hợp lệ trên trang tính chính.</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gs-sheet-bar">' +
        '<div class="gs-sheet-tabs" id="gs-sheet-tabs">' + sheetTabsHtml + '</div>' +
        '<div id="gs-status-right" style="display:flex;align-items:center;gap:10px;font-size:11px;color:#5f6368;"><span id="gs-status-left">320 dòng</span></div>' +
      '</div>';

    var workspace = document.getElementById('gs-workspace');
    var tbody = document.getElementById('gs-tbody');
    var colHdrRow = document.getElementById('gs-col-headers');
    var nameBox = document.getElementById('gs-name-box');
    var fxInput = document.getElementById('gs-fx-input');
    var statusLeft = document.getElementById('gs-status-left');
    var statusRight = document.getElementById('gs-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('gs-home-ico'));
    api.bindTouchBoss(document.getElementById('gs-doc-name'));

    document.getElementById('gs-insert-chart-btn').addEventListener('click', function () {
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
      var data = getData(activeTabIdx);
      var rows = data.rows;
      var parts = [];
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var trClass = row.type === 'subtotal' ? ' class="subtotal-row"' : (row.type === 'total' ? ' class="total-row"' : '');
        parts.push('<tr' + trClass + ' data-row="' + r + '"><th class="xl-row-hdr">' + (r + 1) + '</th>');
        if (row.type === 'banner') {
          parts.push('<td class="xl-cell header-row" colspan="10" data-r="' + r + '" data-c="0" style="text-align:left;padding-left:8px;background:#1e8e3e;color:#fff;">' + escHtml(row.text) + '</td>');
        } else if (row.type === 'subtitle') {
          parts.push('<td class="xl-cell" colspan="10" data-r="' + r + '" data-c="0" style="background:#f8f9fa;color:#5f6368;font-style:italic;padding-left:8px;">' + escHtml(row.text) + '</td>');
        } else if (row.type === 'colhead') {
          for (var ch = 0; ch < 10; ch++) {
            parts.push('<td class="xl-cell header-row" data-r="' + r + '" data-c="' + ch + '" style="background:#f1f3f4;color:#202124;">' + escHtml(row.raw[ch] || '') + '</td>');
          }
        } else {
          for (var c = 0; c < 10; c++) {
            var cls = 'xl-cell' + (c >= 4 && c <= 8 ? ' num' : '');
            var editable = (row.type === 'data' && c !== 6 && c !== 8) ? ' contenteditable="true"' : '';
            parts.push('<td class="' + cls + '" data-r="' + r + '" data-c="' + c + '"' + editable + '>' + escHtml(getCellDisplay(row, c)) + '</td>');
          }
        }
        parts.push('</tr>');
      }
      tbody.innerHTML = parts.join('');
      selectedCellEl = null;
      selectCell(3, 4);
      if (statusLeft) statusLeft.textContent = tabs[activeTabIdx].name + ' • ' + (tabs[activeTabIdx].rowCount || 0) + ' dòng';
    }

    function getCellEl(r, c) {
      return tbody.querySelector('td[data-r="' + r + '"][data-c="' + c + '"]');
    }

    function selectCell(r, c) {
      if (selectedCellEl) selectedCellEl.classList.remove('selected');
      var prev = rootEl.querySelectorAll('.gs-hdr-active');
      for (var i = 0; i < prev.length; i++) prev[i].classList.remove('gs-hdr-active');

      selectedRow = r;
      selectedCol = c;
      var td = getCellEl(r, c);
      if (td) {
        td.classList.add('selected');
        selectedCellEl = td;
      }
      var colTh = colHdrRow.querySelector('th[data-col="' + c + '"]');
      if (colTh) colTh.classList.add('gs-hdr-active');
      var rowTh = tbody.querySelector('tr[data-row="' + r + '"] .xl-row-hdr');
      if (rowTh) rowTh.classList.add('gs-hdr-active');

      var data = getData(activeTabIdx);
      var rowObj = data.rows[r];
      if (nameBox) nameBox.value = COLS[c] + (r + 1);
      if (fxInput && rowObj) {
        fxInput.value = (rowObj.type === 'banner' || rowObj.type === 'subtitle') ? (rowObj.text || '') : (rowObj.raw[c] || '');
      }
    }

    function applyIncrementalUpdate(r, c, text) {
      var data = getData(activeTabIdx);
      var row = data.rows[r];
      if (!row || row.type !== 'data') return;
      if (c === 4 || c === 5 || c === 7) {
        var val = parseNumberClean(text);
        row.num[c] = val;
        row.raw[c] = (c === 4) ? String(val) : fmtNum(val);
        row.num[6] = row.num[4] * row.num[5];
        row.num[8] = row.num[6] - row.num[7];
        var tdG = getCellEl(r, 6);
        var tdI = getCellEl(r, 8);
        if (tdG) tdG.textContent = fmtNum(row.num[6]);
        if (tdI) tdI.textContent = fmtNum(row.num[8]);

        for (var s = 0; s < data.subtotalRowIndices.length; s++) {
          var subIdx = data.subtotalRowIndices[s];
          var subRow = data.rows[subIdx];
          if (subRow.blockIndices && subRow.blockIndices.indexOf(r) !== -1) {
            var gs = 0, hs = 0, is = 0;
            for (var k = 0; k < subRow.blockIndices.length; k++) {
              var dr = data.rows[subRow.blockIndices[k]];
              gs += dr.num[6]; hs += dr.num[7]; is += dr.num[8];
            }
            subRow.num[6] = gs; subRow.num[7] = hs; subRow.num[8] = is;
            var sG = getCellEl(subIdx, 6), sH = getCellEl(subIdx, 7), sI = getCellEl(subIdx, 8);
            if (sG) sG.textContent = fmtNum(gs);
            if (sH) sH.textContent = fmtNum(hs);
            if (sI) sI.textContent = fmtNum(is);
            break;
          }
        }
        var totRow = data.rows[data.totalRowIdx];
        if (totRow && totRow.allDataIndices) {
          var gg = 0, gh = 0, gi = 0;
          for (var a = 0; a < totRow.allDataIndices.length; a++) {
            var ad = data.rows[totRow.allDataIndices[a]];
            gg += ad.num[6]; gh += ad.num[7]; gi += ad.num[8];
          }
          totRow.num[6] = gg; totRow.num[7] = gh; totRow.num[8] = gi;
          var tG = getCellEl(data.totalRowIdx, 6), tH = getCellEl(data.totalRowIdx, 7), tI = getCellEl(data.totalRowIdx, 8);
          if (tG) tG.textContent = fmtNum(gg);
          if (tH) tH.textContent = fmtNum(gh);
          if (tI) tI.textContent = fmtNum(gi);
        }
      } else {
        row.raw[c] = text;
      }
      if (fxInput && selectedRow === r && selectedCol === c) fxInput.value = row.raw[c] || '';
    }

    tbody.addEventListener('click', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      selectCell(parseInt(td.getAttribute('data-r'), 10), parseInt(td.getAttribute('data-c'), 10));
    });
    tbody.addEventListener('input', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      applyIncrementalUpdate(parseInt(td.getAttribute('data-r'), 10), parseInt(td.getAttribute('data-c'), 10), td.textContent);
    });
    tbody.addEventListener('focusout', function (e) {
      var td = e.target.closest('td[data-r]');
      if (!td) return;
      var r = parseInt(td.getAttribute('data-r'), 10);
      var c = parseInt(td.getAttribute('data-c'), 10);
      var row = getData(activeTabIdx).rows[r];
      if (!row || row.type !== 'data') return;
      if (c === 4 || c === 5 || c === 7) {
        applyIncrementalUpdate(r, c, td.textContent);
        td.textContent = getCellDisplay(row, c);
      }
    });

    var sheetBtns = rootEl.querySelectorAll('#gs-sheet-tabs .gs-sheet-tab');
    for (var sb = 0; sb < sheetBtns.length; sb++) {
      sheetBtns[sb].addEventListener('click', function () {
        activeTabIdx = parseInt(this.getAttribute('data-tab-idx'), 10) || 0;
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
      dragBarTitle: 'Biểu đồ Google Sheets',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dn = document.getElementById('gs-doc-name');
        if (dn) dn.textContent = api.getFilename();
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('gsheets', {
    id: 'gsheets',
    name: 'Google Sheets',
    themeTone: 'light',
    defaultBg: '#ffffff',
    mount: mount
  });
})(window);
