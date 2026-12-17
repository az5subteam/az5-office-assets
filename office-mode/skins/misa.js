(function (global) {
  'use strict';

  var MODULES = [
    {
      id: 'overview',
      icon: '📊',
      label: 'Tổng quan',
      kpis: [
        { label: 'Tiền mặt & Ngân hàng', val: '2.845.200.000 ₫' },
        { label: 'Doanh thu tháng 12', val: '1.624.500.000 ₫' },
        { label: 'Công nợ phải thu (131)', val: '482.100.000 ₫' },
        { label: 'Lợi nhuận trước thuế', val: '396.800.000 ₫' }
      ],
      rows: [
        ['17/12/2026', 'PT00428', 'Thu tiền bán hàng Công ty TNHH Minh Phát', '185.000.000'],
        ['16/12/2026', 'PC00219', 'Chi thanh toán tiền thuê văn phòng T12', '85.000.000'],
        ['15/12/2026', 'BH00914', 'Xuất hóa đơn GTGT dự án nội thất Q4', '320.500.000'],
        ['14/12/2026', 'NK00182', 'Nhập kho vật tư đợt 2 tháng 12', '142.300.000'],
        ['12/12/2026', 'UNC0115', 'Chuyển khoản thanh toán NCC Hòa Bình', '94.600.000']
      ]
    },
    {
      id: 'cash',
      icon: '💵',
      label: 'Tiền mặt',
      kpis: [
        { label: 'Tồn quỹ đầu kỳ', val: '312.400.000 ₫' },
        { label: 'Tổng thu trong kỳ', val: '428.000.000 ₫' },
        { label: 'Tổng chi trong kỳ', val: '264.500.000 ₫' },
        { label: 'Tồn quỹ hiện tại', val: '475.900.000 ₫' }
      ],
      rows: [
        ['17/12/2026', 'PT00429', 'Thu hoàn ứng công tác phí phòng KD', '12.500.000'],
        ['16/12/2026', 'PC00220', 'Tạm ứng mua văn phòng phẩm T12', '6.800.000'],
        ['15/12/2026', 'PT00425', 'Rút tiền gửi ngân hàng về nhập quỹ', '150.000.000'],
        ['13/12/2026', 'PC00215', 'Chi tiếp khách hàng đối tác Q4', '18.200.000']
      ]
    },
    {
      id: 'sales',
      icon: '🧾',
      label: 'Bán hàng',
      kpis: [
        { label: 'Doanh số chưa thuế', val: '1.504.160.000 ₫' },
        { label: 'Thuế GTGT đầu ra', val: '120.340.000 ₫' },
        { label: 'Hóa đơn đã phát hành', val: '46 hóa đơn' },
        { label: 'Quá hạn thanh toán', val: '3 khách hàng' }
      ],
      rows: [
        ['17/12/2026', 'HD0001842', 'Công ty CP Xây dựng An Gia', '412.000.000'],
        ['15/12/2026', 'HD0001841', 'Công ty TNHH Thương mại Tân Tiến', '268.500.000'],
        ['14/12/2026', 'HD0001840', 'Doanh nghiệp Tư nhân Thành Đạt', '134.000.000'],
        ['11/12/2026', 'HD0001839', 'Công ty CP Logistics Sao Việt', '196.400.000']
      ]
    },
    {
      id: 'purchase',
      icon: '🛒',
      label: 'Mua hàng',
      kpis: [
        { label: 'Giá trị mua trong kỳ', val: '814.200.000 ₫' },
        { label: 'Thuế GTGT được khấu trừ', val: '65.136.000 ₫' },
        { label: 'Phải trả NCC (331)', val: '218.400.000 ₫' },
        { label: 'Đơn mua đang xử lý', val: '7 đơn' }
      ],
      rows: [
        ['16/12/2026', 'MH00312', 'Mua nguyên vật liệu NCC Thép Việt', '245.000.000'],
        ['14/12/2026', 'MH00311', 'Mua thiết bị văn phòng FPT Shop', '48.900.000'],
        ['10/12/2026', 'MH00309', 'Dịch vụ vận chuyển hàng hóa T12', '32.400.000']
      ]
    },
    {
      id: 'inventory',
      icon: '📦',
      label: 'Kho',
      kpis: [
        { label: 'Giá trị tồn kho', val: '1.924.600.000 ₫' },
        { label: 'Phiếu nhập tháng 12', val: '19 phiếu' },
        { label: 'Phiếu xuất tháng 12', val: '34 phiếu' },
        { label: 'Sắp hết hàng', val: '5 mã VT' }
      ],
      rows: [
        ['17/12/2026', 'XK00541', 'Xuất kho giao hàng đơn BH00914', '198.400.000'],
        ['15/12/2026', 'NK00183', 'Nhập kho thành phẩm xưởng 02', '264.000.000'],
        ['12/12/2026', 'XK00538', 'Xuất vật tư thi công công trình A3', '89.200.000']
      ]
    },
    {
      id: 'general',
      icon: '📑',
      label: 'Tổng hợp',
      kpis: [
        { label: 'Kỳ kế toán hiện hành', val: 'Quý 4 / 2026' },
        { label: 'Chứng từ đã ghi sổ', val: '184 chứng từ' },
        { label: 'Chứng từ chưa ghi sổ', val: '2 chứng từ' },
        { label: 'Trạng thái khóa sổ', val: 'Đang mở' }
      ],
      rows: [
        ['17/12/2026', 'NVK0088', 'Kết chuyển thuế GTGT đầu vào T12', '65.136.000'],
        ['15/12/2026', 'NVK0087', 'Trích khấu hao TSCĐ tháng 12/2026', '42.800.000'],
        ['10/12/2026', 'NVK0085', 'Phân bổ chi phí trả trước 242', '18.500.000']
      ]
    }
  ];

  global.AZ5Office.registerSkin('misa', {
    mount: function (container, api) {
      var activeMod = MODULES[0];
      var selectedRowIdx = 0;

      var el = document.createElement('div');
      el.className = 'skin-misa';
      el.innerHTML =
        '<div class="misa-topbar">' +
          '<div class="misa-brand">' +
            '<span class="misa-logo" id="misa-home-boss" title="Trang chủ (Chạm để ẩn nhanh video)">AMIS Kế toán</span>' +
            '<span class="misa-company" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#475569">' +
            '<span class="az5-hide-sm">Kỳ: <b>T12/2026</b></span>' +
            '<button type="button" class="az5-stealth-btn" id="misa-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="misa-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="misa-body">' +
          '<div class="misa-sidebar" id="misa-sidebar"></div>' +
          '<div class="misa-main" id="misa-main">' +
            '<div class="misa-kpi-row" id="misa-kpis"></div>' +
            '<div class="misa-split">' +
              '<div class="misa-panel">' +
                '<div class="misa-panel-head"><span id="misa-tbl-title">Chứng từ phát sinh</span><span style="color:#2ca01c;font-size:11px">● Đã đồng bộ</span></div>' +
                '<div class="misa-table-wrap">' +
                  '<table class="misa-table"><thead><tr><th>Ngày</th><th>Số CT</th><th>Diễn giải</th><th style="text-align:right">Số tiền (₫)</th></tr></thead><tbody id="misa-tbody"></tbody></table>' +
                '</div>' +
              '</div>' +
              '<div class="misa-panel" id="misa-preview-slot">' +
                '<div class="misa-panel-head"><span>Chi tiết chứng từ &amp; Biểu đồ dòng tiền</span><span style="font-size:11px;color:#64748b">TK 111 / 112</span></div>' +
                '<div id="misa-detail-box" style="padding:12px;font-size:12px;color:#334155"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="misa-statusbar">' +
          '<span id="misa-status-left">MISA AMIS Kế toán • Công ty TNHH Thương mại &amp; Dịch vụ Minh Quang</span>' +
          '<div id="misa-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var sidebarEl = el.querySelector('#misa-sidebar');
      var kpisEl = el.querySelector('#misa-kpis');
      var tbodyEl = el.querySelector('#misa-tbody');
      var tblTitleEl = el.querySelector('#misa-tbl-title');
      var detailBoxEl = el.querySelector('#misa-detail-box');
      var mainSlotEl = el.querySelector('#misa-main');
      var statusRightEl = el.querySelector('#misa-status-right');

      statusRightEl.appendChild(api.createStealthBar({ bossLabel: 'Ẩn BĐ' }));

      el.querySelector('#misa-home-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#misa-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#misa-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderDetail() {
        var row = activeMod.rows[selectedRowIdx] || activeMod.rows[0];
        if (!row) return;
        detailBoxEl.innerHTML =
          '<div style="display:grid;grid-template-columns:110px 1fr;gap:6px;margin-bottom:12px">' +
            '<span style="color:#64748b">Số chứng từ:</span><strong>' + row[1] + '</strong>' +
            '<span style="color:#64748b">Ngày hạch toán:</span><span>' + row[0] + '</span>' +
            '<span style="color:#64748b">Diễn giải:</span><span>' + row[2] + '</span>' +
            '<span style="color:#64748b">Giá trị:</span><strong style="color:#0068b7">' + row[3] + ' ₫</strong>' +
            '<span style="color:#64748b">Trạng thái:</span><span style="color:#2ca01c;font-weight:600">Đã ghi sổ cái</span>' +
          '</div>' +
          '<svg viewBox="0 0 320 110" style="width:100%;height:105px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:4px">' +
            '<polyline fill="none" stroke="#0068b7" stroke-width="2.2" points="16,86 72,68 128,74 184,46 240,52 298,24"/>' +
            '<polyline fill="none" stroke="#2ca01c" stroke-width="2" stroke-dasharray="4,3" points="16,94 72,82 128,88 184,66 240,70 298,48"/>' +
            '<text x="16" y="18" font-size="10" fill="#475569">Lưu chuyển tiền tệ Q4/2026 (Triệu ₫)</text>' +
          '</svg>';
      }

      function renderModule() {
        tblTitleEl.textContent = 'Danh sách chứng từ — ' + activeMod.label;
        kpisEl.innerHTML = activeMod.kpis.map(function (k) {
          return '<div class="misa-kpi-card"><div class="misa-kpi-label">' + k.label + '</div><div class="misa-kpi-val">' + k.val + '</div></div>';
        }).join('');

        tbodyEl.innerHTML = activeMod.rows.map(function (r, idx) {
          return '<tr data-idx="' + idx + '" class="' + (idx === selectedRowIdx ? 'selected' : '') + '">' +
            '<td>' + r[0] + '</td>' +
            '<td style="color:#0068b7;font-weight:600">' + r[1] + '</td>' +
            '<td>' + r[2] + '</td>' +
            '<td style="text-align:right;font-weight:600;font-variant-numeric:tabular-nums">' + r[3] + '</td>' +
          '</tr>';
        }).join('');

        renderDetail();
      }

      function renderSidebar() {
        sidebarEl.innerHTML = '';
        for (var i = 0; i < MODULES.length; i++) {
          (function (mod) {
            var item = document.createElement('div');
            item.className = 'misa-nav-item' + (mod.id === activeMod.id ? ' active' : '');
            item.innerHTML = '<span>' + mod.icon + '</span><span class="misa-nav-text">' + mod.label + '</span>';
            item.addEventListener('click', function () {
              activeMod = mod;
              selectedRowIdx = 0;
              renderSidebar();
              renderModule();
            });
            sidebarEl.appendChild(item);
          })(MODULES[i]);
        }
      }

      tbodyEl.addEventListener('click', function (e) {
        var tr = e.target.closest('tr[data-idx]');
        if (!tr) return;
        selectedRowIdx = parseInt(tr.getAttribute('data-idx'), 10) || 0;
        var all = tbodyEl.querySelectorAll('tr');
        for (var i = 0; i < all.length; i++) all[i].classList.toggle('selected', i === selectedRowIdx);
        renderDetail();
      });

      renderSidebar();
      renderModule();

      return {
        videoSlot: mainSlotEl,
        dragBarTitle: 'Biểu đồ phân tích dòng tiền — MISA',
        darkBox: false
      };
    }
  });
})(window);
