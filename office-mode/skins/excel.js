(function (global) {
  'use strict';

  var COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  var ROWS = 22;

  var SHEETS = {
    'Báo cáo Q4': {
      A1: 'Hạng mục', B1: 'Tháng 10', C1: 'Tháng 11', D1: 'Tháng 12', E1: 'Tổng Q4',
      A2: 'Doanh thu bán lẻ', B2: '425000', C2: '468000', D2: '512000', E2: '=SUM(B2:D2)',
      A3: 'Doanh thu B2B', B3: '680000', C3: '715000', D3: '790000', E3: '=SUM(B3:D3)',
      A4: 'Dịch vụ bảo trì', B4: '145000', C4: '152000', D4: '168000', E4: '=SUM(B4:D4)',
      A5: 'Chi phí vận hành', B5: '210000', C5: '215000', D5: '230000', E5: '=SUM(B5:D5)',
      A6: 'Chi phí Marketing', B6: '95000', C6: '110000', D6: '135000', E6: '=SUM(B6:D6)',
      A7: 'TỔNG CỘNG', B7: '=SUM(B2:B6)', C7: '=SUM(C2:C6)', D7: '=SUM(D2:D6)', E7: '=SUM(E2:E6)'
    },
    'Chi tiết chi phí': {
      A1: 'Mã CP', B1: 'Nội dung', C1: 'Định mức', D1: 'Thực chi', E1: 'Chênh lệch',
      A2: 'CP-01', B2: 'Thuê văn phòng', C2: '85000', D2: '85000', E2: '0',
      A3: 'CP-02', B3: 'Điện nước & Net', C3: '14500', D3: '13200', E3: '1300',
      A4: 'CP-03', B4: 'Văn phòng phẩm', C4: '6500', D4: '5800', E4: '700',
      A5: 'CP-04', B5: 'Tiếp khách Q4', C5: '22000', D5: '19500', E5: '2500',
      A6: 'TỔNG', B6: '', C6: '=SUM(C2:C5)', D6: '=SUM(D2:D5)', E6: '=SUM(E2:E5)'
    },
    'Chấm công T12': {
      A1: 'Mã NV', B1: 'Họ và tên', C1: 'Ngày công', D1: 'Tăng ca (h)', E1: 'Ghi chú',
      A2: 'NV001', B2: 'Nguyễn Minh Anh', C2: '22', D2: '6', E2: 'Đủ công',
      A3: 'NV002', B3: 'Trần Quốc Bảo', C3: '21.5', D3: '4', E3: 'Nghỉ phép 0.5',
      A4: 'NV003', B4: 'Lê Thu Hà', C4: '22', D4: '8', E4: 'Đủ công',
      A5: 'NV004', B5: 'Phạm Đức Huy', C5: '20', D5: '2', E5: 'Công tác ĐN',
      A6: 'TỔNG', B6: '4 nhân sự', C6: '=SUM(C2:C5)', D6: '=SUM(D2:D5)', E6: ''
    }
  };

  function colToIndex(c) {
    return COLS.indexOf(String(c).toUpperCase());
  }

  function evalFormula(raw, sheetData) {
    if (typeof raw !== 'string') return '';
    var trimmed = raw.trim();
    if (!trimmed.startsWith('=')) return trimmed;

    var upper = trimmed.toUpperCase();
    if (upper.startsWith('=SUM(') && upper.endsWith(')')) {
      var inside = upper.slice(5, -1).trim();
      var parts = inside.split(':');
      if (parts.length === 2) {
        var c1 = colToIndex(parts[0].charAt(0));
        var r1 = parseInt(parts[0].slice(1), 10);
        var c2 = colToIndex(parts[1].charAt(0));
        var r2 = parseInt(parts[1].slice(1), 10);
        if (c1 >= 0 && c2 >= 0 && !isNaN(r1) && !isNaN(r2)) {
          var sum = 0;
          for (var r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
            for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
              var key = COLS[c] + r;
              var val = sheetData[key] || '';
              var resolved = String(val).trim().startsWith('=') ? evalFormula(val, sheetData) : val;
              var num = parseFloat(String(resolved).replace(/,/g, ''));
              if (!isNaN(num)) sum += num;
            }
          }
          return String(Math.round(sum * 100) / 100);
        }
      }
    }
    return trimmed;
  }

  function formatDisplay(val) {
    if (val === '' || val === null || val === undefined) return '';
    var str = String(val);
    var num = Number(str);
    if (!isNaN(num) && str.trim() !== '' && Math.abs(num) >= 1000) {
      return num.toLocaleString('vi-VN');
    }
    return str;
  }

  global.AZ5Office.registerSkin('excel', {
    mount: function (container, api) {
      var sheetNames = Object.keys(SHEETS);
      var activeSheet = sheetNames[0];
      var sheetStore = JSON.parse(JSON.stringify(SHEETS));
      var selectedAddr = 'B2';

      var el = document.createElement('div');
      el.className = 'skin-excel';
      el.innerHTML =
        '<div class="xl-titlebar">' +
          '<div class="xl-tb-left">' +
            '<button type="button" class="xl-icon-btn" id="xl-save-boss" title="Lưu nhanh (Chạm để ẩn video)">💾</button>' +
            '<span class="xl-doc-title" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
          '</div>' +
          '<div class="xl-tb-right">' +
            '<button type="button" class="xl-icon-btn az5-hide-sm" id="xl-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="xl-icon-btn" id="xl-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="xl-ribbon-tabs">' +
          '<span class="xl-rtab">File</span>' +
          '<span class="xl-rtab active">Home</span>' +
          '<span class="xl-rtab">Insert</span>' +
          '<span class="xl-rtab">Page Layout</span>' +
          '<span class="xl-rtab">Formulas</span>' +
          '<span class="xl-rtab">Data</span>' +
          '<span class="xl-rtab">Review</span>' +
          '<span class="xl-rtab">View</span>' +
        '</div>' +
        '<div class="xl-ribbon-bar">' +
          '<button type="button" class="xl-rbtn">📋 Paste</button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="xl-rbtn">Calibri</button>' +
          '<button type="button" class="xl-rbtn">11</button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="xl-rbtn"><b>B</b></button>' +
          '<button type="button" class="xl-rbtn"><i>I</i></button>' +
          '<button type="button" class="xl-rbtn"><u>U</u></button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="xl-rbtn">∑ AutoSum</button>' +
          '<button type="button" class="xl-rbtn">Sort &amp; Filter</button>' +
        '</div>' +
        '<div class="xl-formula-bar">' +
          '<input type="text" class="xl-name-box" id="xl-name-box" value="B2" readonly>' +
          '<span class="xl-fx-label">fx</span>' +
          '<input type="text" class="xl-fx-input" id="xl-fx-input" placeholder="Nhập giá trị hoặc công thức =SUM(B2:D2)">' +
        '</div>' +
        '<div class="xl-workspace" id="xl-workspace">' +
          '<table class="xl-table" id="xl-table"></table>' +
          '<div class="xl-boss-chart">' +
            '<div style="font-weight:700;font-size:12px;color:#185c37;margin-bottom:8px">Biểu đồ Tổng hợp Doanh thu Q4/2026 (Triệu VNĐ)</div>' +
            '<svg viewBox="0 0 400 150" style="width:100%;height:140px;display:block">' +
              '<line x1="30" y1="125" x2="385" y2="125" stroke="#cbd5e1" stroke-width="1"/>' +
              '<line x1="30" y1="85" x2="385" y2="85" stroke="#e2e8f0" stroke-dasharray="3,3"/>' +
              '<line x1="30" y1="45" x2="385" y2="45" stroke="#e2e8f0" stroke-dasharray="3,3"/>' +
              '<rect x="55" y="62" width="34" height="63" fill="#217346" rx="2"/>' +
              '<rect x="96" y="48" width="34" height="77" fill="#34a853" rx="2"/>' +
              '<rect x="165" y="42" width="34" height="83" fill="#217346" rx="2"/>' +
              '<rect x="206" y="30" width="34" height="95" fill="#34a853" rx="2"/>' +
              '<rect x="275" y="34" width="34" height="91" fill="#217346" rx="2"/>' +
              '<rect x="316" y="18" width="34" height="107" fill="#34a853" rx="2"/>' +
              '<text x="90" y="142" font-size="11" fill="#475569" text-anchor="middle">Tháng 10</text>' +
              '<text x="200" y="142" font-size="11" fill="#475569" text-anchor="middle">Tháng 11</text>' +
              '<text x="310" y="142" font-size="11" fill="#475569" text-anchor="middle">Tháng 12</text>' +
            '</svg>' +
          '</div>' +
        '</div>' +
        '<div class="xl-sheet-bar" id="xl-sheet-bar"></div>' +
        '<div class="xl-statusbar">' +
          '<span id="xl-status-left">Ready</span>' +
          '<div id="xl-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var tableEl = el.querySelector('#xl-table');
      var nameBoxEl = el.querySelector('#xl-name-box');
      var fxInputEl = el.querySelector('#xl-fx-input');
      var sheetBarEl = el.querySelector('#xl-sheet-bar');
      var workspaceEl = el.querySelector('#xl-workspace');
      var statusLeftEl = el.querySelector('#xl-status-left');
      var statusRightEl = el.querySelector('#xl-status-right');

      var stealthBar = api.createStealthBar({ bossLabel: '⊞' });
      statusRightEl.appendChild(stealthBar);

      el.querySelector('#xl-save-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#xl-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#xl-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderTable() {
        var data = sheetStore[activeSheet];
        var html = '<thead><tr><th style="width:38px"></th>';
        for (var c = 0; c < COLS.length; c++) {
          html += '<th>' + COLS[c] + '</th>';
        }
        html += '</tr></thead><tbody>';

        for (var r = 1; r <= ROWS; r++) {
          html += '<tr><td class="xl-row-hdr">' + r + '</td>';
          for (var c2 = 0; c2 < COLS.length; c2++) {
            var addr = COLS[c2] + r;
            var raw = data[addr] !== undefined ? String(data[addr]) : '';
            var resolved = evalFormula(raw, data);
            var isNum = resolved !== '' && !isNaN(Number(resolved));
            var cls = 'xl-cell';
            if (r === 1 && raw) cls += ' hdr-cell';
            if ((r === 7 && activeSheet === 'Báo cáo Q4') || (r === 6 && activeSheet !== 'Báo cáo Q4')) cls += ' total-cell';
            if (isNum) cls += ' num';
            if (addr === selectedAddr) cls += ' selected';
            html += '<td class="' + cls + '" data-addr="' + addr + '" contenteditable="true">' + formatDisplay(resolved) + '</td>';
          }
          html += '</tr>';
        }
        html += '</tbody>';
        tableEl.innerHTML = html;

        var rawSel = data[selectedAddr] !== undefined ? String(data[selectedAddr]) : '';
        nameBoxEl.value = selectedAddr;
        fxInputEl.value = rawSel;
        statusLeftEl.textContent = 'Ready  |  Ô: ' + selectedAddr + (rawSel ? '  |  Giá trị: ' + formatDisplay(evalFormula(rawSel, data)) : '');
      }

      function renderSheetTabs() {
        sheetBarEl.innerHTML = '';
        for (var i = 0; i < sheetNames.length; i++) {
          (function (name) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'xl-sheet-tab' + (name === activeSheet ? ' active' : '');
            btn.textContent = name;
            btn.addEventListener('click', function () {
              activeSheet = name;
              selectedAddr = 'A1';
              renderSheetTabs();
              renderTable();
            });
            sheetBarEl.appendChild(btn);
          })(sheetNames[i]);
        }
      }

      tableEl.addEventListener('focusin', function (e) {
        var td = e.target.closest('td.xl-cell');
        if (!td) return;
        selectedAddr = td.getAttribute('data-addr');
        var prev = tableEl.querySelector('td.xl-cell.selected');
        if (prev) prev.classList.remove('selected');
        td.classList.add('selected');
        var data = sheetStore[activeSheet];
        var raw = data[selectedAddr] !== undefined ? String(data[selectedAddr]) : '';
        nameBoxEl.value = selectedAddr;
        fxInputEl.value = raw;
        if (raw.startsWith('=')) td.textContent = raw;
      });

      tableEl.addEventListener('focusout', function (e) {
        var td = e.target.closest('td.xl-cell');
        if (!td) return;
        var addr = td.getAttribute('data-addr');
        var val = td.textContent.trim();
        sheetStore[activeSheet][addr] = val;
        renderTable();
      });

      tableEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var td = e.target.closest('td.xl-cell');
          if (td) td.blur();
        }
      });

      fxInputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          sheetStore[activeSheet][selectedAddr] = fxInputEl.value.trim();
          renderTable();
        }
      });

      renderSheetTabs();
      renderTable();

      return {
        videoSlot: workspaceEl,
        dragBarTitle: 'Chart 1 — Biểu đồ doanh thu Q4',
        darkBox: false
      };
    }
  });
})(window);
