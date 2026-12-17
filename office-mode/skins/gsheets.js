(function (global) {
  'use strict';

  var COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  var ROWS = 20;

  var SHEETS = {
    'Kế hoạch T12': {
      A1: 'Hạng mục', B1: 'Tuần 1', C1: 'Tuần 2', D1: 'Tuần 3', E1: 'Tổng cộng',
      A2: 'Chi phí Ads FB', B2: '12000', C2: '15000', D2: '18000', E2: '=SUM(B2:D2)',
      A3: 'Chi phí Google', B3: '18000', C3: '21000', D3: '24000', E3: '=SUM(B3:D3)',
      A4: 'Sản xuất nội dung', B4: '8000', C4: '9500', D4: '11000', E4: '=SUM(B4:D4)',
      A5: 'Sự kiện cuối năm', B5: '25000', C5: '30000', D5: '35000', E5: '=SUM(B5:D5)',
      A6: 'TỔNG CHI', B6: '=SUM(B2:B5)', C6: '=SUM(C2:C5)', D6: '=SUM(D2:D5)', E6: '=SUM(E2:E5)'
    },
    'Data khách hàng': {
      A1: 'Mã KH', B1: 'Doanh nghiệp', C1: 'Khu vực', D1: 'Giá trị HĐ', E1: 'Trạng thái',
      A2: 'KH01', B2: 'Công ty CP An Phát', C2: 'Hà Nội', D2: '145000', E2: 'Đã ký',
      A3: 'KH02', B3: 'TNHH Thương mại Sao Mai', C3: 'TP.HCM', D3: '210000', E3: 'Đang triển khai',
      A4: 'KH03', B4: 'Tập đoàn Minh Long', C4: 'Đà Nẵng', D4: '180000', E4: 'Đã ký',
      A5: 'TỔNG', B5: '3 khách hàng', C5: '', D5: '=SUM(D2:D4)', E5: ''
    },
    'Ngân sách MKT': {
      A1: 'Kênh', B1: 'Dự kiến', C1: 'Thực tế', D1: 'Còn lại', E1: 'Tỷ lệ',
      A2: 'Facebook Ads', B2: '50000', C2: '45000', D2: '5000', E2: '90%',
      A3: 'Google Search', B3: '70000', C3: '63000', D3: '7000', E3: '90%',
      A4: 'TikTok Shop', B4: '40000', C4: '32000', D4: '8000', E4: '80%',
      A5: 'TỔNG', B5: '=SUM(B2:B4)', C5: '=SUM(C2:C4)', D5: '=SUM(D2:D4)', E5: ''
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

  global.AZ5Office.registerSkin('gsheets', {
    mount: function (container, api) {
      var sheetNames = Object.keys(SHEETS);
      var activeSheet = sheetNames[0];
      var sheetStore = JSON.parse(JSON.stringify(SHEETS));
      var selectedAddr = 'B2';

      var el = document.createElement('div');
      el.className = 'skin-gsheets';
      el.innerHTML =
        '<div class="gd-header">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
            '<div class="gs-doc-badge" id="gs-home-boss" title="Trang chủ Google Trang tính (Chạm để ẩn video)">S</div>' +
            '<div style="min-width:0">' +
              '<div style="font-size:15px;font-weight:500;color:#1f1f1f;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></div>' +
              '<div class="gd-menubar">' +
                '<span>Tệp</span><span>Chỉnh sửa</span><span>Xem</span><span>Chèn</span><span>Định dạng</span><span>Dữ liệu</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<button type="button" class="az5-stealth-btn az5-hide-sm" id="gs-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="gs-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="gd-toolbar">' +
          '<div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#444746">' +
            '<span class="wd-fmt-btn">100%</span>' +
            '<span class="wd-fmt-btn">₫</span>' +
            '<span class="wd-fmt-btn">%</span>' +
            '<span class="az5-hide-sm">Default (Arial)</span>' +
          '</div>' +
          '<div id="gs-toolbar-stealth"></div>' +
        '</div>' +
        '<div class="xl-formula-bar">' +
          '<input type="text" class="xl-name-box" id="gs-name-box" value="B2" readonly>' +
          '<span class="xl-fx-label">fx</span>' +
          '<input type="text" class="xl-fx-input" id="gs-fx-input" placeholder="Nhập dữ liệu hoặc =SUM(B2:D2)">' +
        '</div>' +
        '<div class="xl-workspace" id="gs-workspace">' +
          '<table class="xl-table gs-table" id="gs-table"></table>' +
          '<div class="xl-boss-chart">' +
            '<div style="font-weight:700;font-size:12px;color:#137333;margin-bottom:8px">Biểu đồ Chi phí &amp; Ngân sách T12</div>' +
            '<svg viewBox="0 0 380 140" style="width:100%;height:130px;display:block">' +
              '<line x1="30" y1="115" x2="360" y2="115" stroke="#dadce0" stroke-width="1"/>' +
              '<rect x="55" y="50" width="38" height="65" fill="#0f9d58" rx="2"/>' +
              '<rect x="135" y="34" width="38" height="81" fill="#34a853" rx="2"/>' +
              '<rect x="215" y="64" width="38" height="51" fill="#0f9d58" rx="2"/>' +
              '<rect x="295" y="20" width="38" height="95" fill="#1a73e8" rx="2"/>' +
              '<text x="74" y="132" font-size="10.5" fill="#444746" text-anchor="middle">Ads FB</text>' +
              '<text x="154" y="132" font-size="10.5" fill="#444746" text-anchor="middle">Google</text>' +
              '<text x="234" y="132" font-size="10.5" fill="#444746" text-anchor="middle">Content</text>' +
              '<text x="314" y="132" font-size="10.5" fill="#444746" text-anchor="middle">Sự kiện</text>' +
            '</svg>' +
          '</div>' +
        '</div>' +
        '<div class="gs-sheet-bar">' +
          '<div class="gs-sheet-tabs" id="gs-sheet-tabs"></div>' +
          '<span class="az5-hide-sm" id="gs-status-right-text" style="font-size:11px;color:#444746">Đã lưu vào Drive</span>' +
        '</div>';

      container.appendChild(el);

      var tableEl = el.querySelector('#gs-table');
      var nameBoxEl = el.querySelector('#gs-name-box');
      var fxInputEl = el.querySelector('#gs-fx-input');
      var sheetTabsEl = el.querySelector('#gs-sheet-tabs');
      var workspaceEl = el.querySelector('#gs-workspace');
      var toolbarStealthEl = el.querySelector('#gs-toolbar-stealth');

      toolbarStealthEl.appendChild(api.createStealthBar({ bossLabel: 'Khám phá' }));

      el.querySelector('#gs-home-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#gs-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#gs-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderTable() {
        var data = sheetStore[activeSheet];
        var html = '<thead><tr><th style="width:38px"></th>';
        for (var c = 0; c < COLS.length; c++) html += '<th>' + COLS[c] + '</th>';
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
            if ((r === 6 && activeSheet === 'Kế hoạch T12') || (r === 5 && activeSheet !== 'Kế hoạch T12')) cls += ' total-cell';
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
      }

      function renderTabs() {
        sheetTabsEl.innerHTML = '';
        for (var i = 0; i < sheetNames.length; i++) {
          (function (name) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'gs-sheet-tab' + (name === activeSheet ? ' active' : '');
            btn.textContent = name;
            btn.addEventListener('click', function () {
              activeSheet = name;
              selectedAddr = 'A1';
              renderTabs();
              renderTable();
            });
            sheetTabsEl.appendChild(btn);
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
        sheetStore[activeSheet][addr] = td.textContent.trim();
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

      renderTabs();
      renderTable();

      return {
        videoSlot: workspaceEl,
        dragBarTitle: 'Biểu đồ — Google Trang tính',
        darkBox: false
      };
    }
  });
})(window);
