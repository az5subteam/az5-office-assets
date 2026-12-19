/* ==========================================================================
   AZ5 Office Mode — Skin: MISA AMIS Kế toán (180 Vouchers + Pagination + Sync)
   ========================================================================== */
(function (global) {
  'use strict';

  var MODULES = [
    { id: 'overview', label: 'Tổng quan', icon: 'misaOverview' },
    { id: 'cash', label: 'Tiền mặt', icon: 'misaCash' },
    { id: 'bank', label: 'Tiền gửi', icon: 'misaBank' },
    { id: 'purchase', label: 'Mua hàng', icon: 'misaPurchase' },
    { id: 'sales', label: 'Bán hàng', icon: 'misaSales' },
    { id: 'invoice', label: 'Quản lý hóa đơn', icon: 'misaInvoice' },
    { id: 'stock', label: 'Kho', icon: 'misaWarehouse' },
    { id: 'tools', label: 'Công cụ dụng cụ', icon: 'misaTools' },
    { id: 'assets', label: 'Tài sản cố định', icon: 'misaAssets' },
    { id: 'tax', label: 'Thuế', icon: 'misaTax' },
    { id: 'cost', label: 'Giá thành', icon: 'misaCosting' },
    { id: 'general', label: 'Tổng hợp', icon: 'misaGeneral' },
    { id: 'budget', label: 'Ngân sách', icon: 'misaBudget' },
    { id: 'report', label: 'Báo cáo', icon: 'misaReports' }
  ];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMoney(n) {
    if (n == null || isNaN(n)) return '0';
    return Math.round(n).toLocaleString('vi-VN');
  }

  function pad(n, w) {
    var s = String(n);
    while (s.length < w) s = '0' + s;
    return s;
  }

  function generateVouchers(modId, misaPack) {
    var modMap = { cash: 'PT', bank: 'UNC', purchase: 'PNK', sales: 'BH', invoice: 'HD', stock: 'XK', tools: 'CC', assets: 'TS', tax: 'TH', cost: 'GT', general: 'PKT', budget: 'NS', report: 'BC' };
    var pfxDefault = modMap[modId] || 'CT';
    var descs = (misaPack && Array.isArray(misaPack.descriptions) && misaPack.descriptions.length)
      ? misaPack.descriptions
      : [{ desc: 'Hạch toán nghiệp vụ phát sinh định kỳ', debit: '1121', credit: '131', prefix: pfxDefault }];
    var partners = (misaPack && misaPack.partners) || ['Đối tác nội bộ'];
    var count = (misaPack && misaPack.totalVouchers) || 180;

    var list = [];
    for (var i = 0; i < count; i++) {
      var dayOff = i % 168;
      var d = new Date(2026, 11, 17);
      d.setDate(d.getDate() - dayOff);
      var dateStr = pad(d.getDate(), 2) + '/' + pad(d.getMonth() + 1, 2) + '/2026';
      var item = descs[(i * 3 + (i % 5)) % descs.length];
      var pfx = modId === 'cash' ? (item.prefix === 'PC' ? 'PC' : 'PT') : (item.prefix || pfxDefault);
      var soCt = pfx + pad(2600 + (count - i), 5);
      var partner = partners[(i * 7 + (i % 4)) % partners.length];
      var amt = (1200 + ((i * 37) % 1680) * 10) * 10000;
      var recorded = (i % 7 !== 2);
      list.push({
        id: soCt,
        date: dateStr,
        soCt: soCt,
        partner: partner,
        desc: item.desc + ' (' + partner.split('—')[0].trim() + ')',
        tkNo: item.debit || '1121',
        tkCo: item.credit || '131',
        amount: amt,
        status: recorded ? 'Đã ghi sổ' : 'Chưa ghi sổ'
      });
    }
    return list;
  }

  function buildMisaChartSvg(pack) {
    var cs = pack && pack.sheets && pack.sheets.chartSeries ? pack.sheets.chartSeries : null;
    var labels = cs && cs.labels ? cs.labels : ['T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    var s1 = cs && cs.s1 ? cs.s1 : [42, 48, 52, 58, 63, 71];
    var s2 = cs && cs.s2 ? cs.s2 : [31, 35, 37, 41, 44, 49];
    var maxV = 1;
    for (var i = 0; i < s1.length; i++) {
      if (s1[i] > maxV) maxV = s1[i];
      if (s2[i] > maxV) maxV = s2[i];
    }
    var bars = '';
    for (var j = 0; j < labels.length; j++) {
      var x0 = 42 + j * 56;
      var h1 = Math.max(10, Math.round((s1[j] / maxV) * 98));
      var h2 = Math.max(8, Math.round((s2[j] / maxV) * 98));
      bars += '<rect x="' + x0 + '" y="' + (128 - h1) + '" width="16" height="' + h1 + '" rx="2" fill="#0052cc"/>';
      bars += '<rect x="' + (x0 + 18) + '" y="' + (128 - h2) + '" width="16" height="' + h2 + '" rx="2" fill="#f59e0b"/>';
      bars += '<text x="' + (x0 + 17) + '" y="142" font-size="9.5" fill="#64748b" text-anchor="middle">' + escHtml(labels[j]) + '</text>';
    }
    return (
      '<svg viewBox="0 0 390 162" style="width:100%;height:100%;display:block;background:#ffffff;">' +
        '<text x="195" y="15" font-size="10.5" font-weight="700" fill="#1e293b" text-anchor="middle">Tình hình Thu – Chi &amp; Dòng tiền 6 tháng</text>' +
        '<line x1="28" y1="24" x2="28" y2="128" stroke="#cbd5e1" stroke-width="1"/>' +
        '<line x1="28" y1="128" x2="375" y2="128" stroke="#94a3b8" stroke-width="1"/>' +
        bars +
        '<rect x="115" y="150" width="9" height="6" fill="#0052cc"/><text x="128" y="156" font-size="9" fill="#334155">' + escHtml(cs && cs.s1Name ? cs.s1Name : 'Doanh thu') + '</text>' +
        '<rect x="215" y="150" width="9" height="6" fill="#f59e0b"/><text x="228" y="156" font-size="9" fill="#334155">' + escHtml(cs && cs.s2Name ? cs.s2Name : 'Chi phí') + '</text>' +
      '</svg>'
    );
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var misaPack = (pack && pack.misa) ? pack.misa : {
      company: 'CÔNG TY TNHH THƯƠNG MẠI & DỊCH VỤ MINH ANH',
      branch: 'Trụ sở chính (Hà Nội)',
      mst: '0108945128',
      finMetrics: { totalCash: '86.420', cash: '1.240', bank: '85.180', receivable: '118.650', payable: '72.450', rev: '63.950', cost: '48.210', profit: '15.740', yearRev: '639.530', yearCost: '536.010', yearProfit: '103.520' },
      inventoryItems: [
        { name: 'Vật tư sản phẩm nhóm A', qty: '1.240', val: '2.180' },
        { name: 'Phụ kiện tiêu chuẩn B2B', qty: '3.450', val: '890' }
      ],
      descriptions: [{ desc: 'Thu tiền bán hàng hóa dịch vụ trong kỳ', debit: '1121', credit: '131', prefix: 'PT' }],
      partners: ['Công ty CP Thương mại Hoàng Gia']
    };
    var fm = misaPack.finMetrics || {};
    var mstVal = misaPack.mst || misaPack.taxCode || '0108945128';
    var cashStr = (fm.cash || '1.240') + ' Tr ₫';
    var bankStr = (fm.bank || '85.180') + ' Tr ₫';
    var totalCashStr = (fm.totalCash || '86.420') + ' Tr ₫';
    var recStr = (fm.receivable || '118.650') + ' Tr ₫';
    var payStr = (fm.payable || '72.450') + ' Tr ₫';
    var revStr = (fm.yearRev || fm.rev || '639.530') + ' Tr ₫';
    var expStr = (fm.yearCost || fm.cost || '536.010') + ' Tr ₫';
    var profStr = (fm.yearProfit || fm.profit || '103.520') + ' Tr ₫';

    var activeModule = 'overview';
    var currentPage = 1;
    var pageSize = 45;
    var searchQuery = '';
    var selectedVoucherIdx = 0;
    var voucherCache = {};

    function getModuleVouchers(modId) {
      if (!voucherCache[modId]) voucherCache[modId] = generateVouchers(modId, misaPack);
      return voucherCache[modId];
    }

    var navHtml = '';
    for (var m = 0; m < MODULES.length; m++) {
      var mod = MODULES[m];
      navHtml += '<div class="misa-nav-item' + (m === 0 ? ' active' : '') + '" data-mod="' + mod.id + '">' + api.icon(mod.icon, 15, '#cbd5e1') + '<span class="misa-nav-text">' + escHtml(mod.label) + '</span></div>';
    }

    rootEl.innerHTML =
      '<div class="misa-topbar">' +
        '<div class="misa-brand">' +
          '<div class="misa-logo-wrap" id="misa-home-logo" title="MISA AMIS (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('misa') + '<span class="misa-logo-text">AMIS Kế toán</span></div>' +
          '<span class="misa-branch-sep">|</span>' +
          '<span class="misa-company" id="misa-company-name">' + escHtml(misaPack.company) + ' • MST: ' + escHtml(mstVal) + '</span>' +
          '<span class="misa-file-pill" id="misa-file-pill">' + escHtml(api.getFilename()) + '</span>' +
        '</div>' +
        '<div class="misa-top-right">' +
          '<input type="text" class="misa-search-input" id="misa-search-input" placeholder="Tìm số chứng từ, diễn giải, đối tác..."/>' +
          '<button class="misa-top-ico" id="misa-insert-slot-btn" title="Tạo vùng biểu đồ báo cáo mới">' + api.icon('chartInsert', 15, '#475569') + '</button>' +
          '<div class="misa-bell" title="Thông báo hệ thống">' + api.icon('bell', 15, '#475569') + '<span class="misa-bell-badge">4</span></div>' +
          '<span class="misa-avatar">KT</span>' +
        '</div>' +
      '</div>' +
      '<div class="misa-body">' +
        '<div class="misa-sidebar">' +
          '<button class="misa-quick-add" id="misa-quick-add-btn">+ Thêm chứng từ nhanh</button>' +
          '<div class="misa-nav-list" id="misa-nav-list">' + navHtml + '</div>' +
          '<div class="misa-nav-collapse">' + escHtml(misaPack.branch) + ' • Kỳ 2026</div>' +
        '</div>' +
        '<div class="misa-main" id="misa-main"></div>' +
      '</div>' +
      '<div class="misa-statusbar">' +
        '<span id="misa-status-left">MISA AMIS Kế toán • Sẵn sàng</span>' +
        '<div id="misa-status-right" style="display:flex;align-items:center;gap:10px;"><span>Kết nối máy chủ ổn định</span></div>' +
      '</div>';

    var mainEl = document.getElementById('misa-main');
    var searchInput = document.getElementById('misa-search-input');
    var statusLeft = document.getElementById('misa-status-left');
    var statusRight = document.getElementById('misa-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('misa-home-logo'));
    api.bindTouchBoss(document.getElementById('misa-file-pill'));

    document.getElementById('misa-insert-slot-btn').addEventListener('click', function () {
      api.startDrawRegion();
    });

    function renderOverviewDashboard() {
      var stockRows = '';
      var stocks = misaPack.inventoryItems || misaPack.stockItems || [];
      for (var s = 0; s < stocks.length; s++) {
        stockRows += '<tr><td>' + escHtml(stocks[s].name) + '</td><td style="text-align:right">' + escHtml(stocks[s].qty) + '</td><td style="text-align:right;font-weight:600">' + escHtml(stocks[s].val) + ' Tr</td></tr>';
      }
      mainEl.innerHTML =
        '<div class="misa-dash-bar">' +
          '<strong>Tổng quan tài chính — ' + escHtml(misaPack.company) + '</strong>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<span style="font-size:11px;color:#64748b;">Kỳ hạch toán: Năm tài chính 2026</span>' +
            '<button class="misa-btn-green" id="misa-go-vouchers-btn">Xem sổ 180 chứng từ</button>' +
          '</div>' +
        '</div>' +
        '<div class="misa-dash-grid-3">' +
          '<div class="misa-card"><div class="misa-card-head"><span>Tiền mặt tại quỹ (TK 111)</span>' + api.icon('misaCash', 14, '#0052cc') + '</div><div class="misa-debt-val">' + escHtml(cashStr) + '</div><div class="misa-debt-sub">Tổng quỹ &amp; tiền gửi: ' + escHtml(totalCashStr) + '</div></div>' +
          '<div class="misa-card"><div class="misa-card-head"><span>Tiền gửi ngân hàng (TK 112)</span>' + api.icon('misaBank', 14, '#10b981') + '</div><div class="misa-debt-val" style="color:#059669">' + escHtml(bankStr) + '</div><div class="misa-debt-sub">Đồng bộ tự động 3 tài khoản ngân hàng</div></div>' +
          '<div class="misa-card"><div class="misa-card-head"><span>Công nợ Phải thu / Phải trả</span></div><div class="misa-debt-split"><div><div style="font-size:11px;color:#64748b">Phải thu (131)</div><div style="font-weight:700;color:#0284c7">' + escHtml(recStr) + '</div></div><div><div style="font-size:11px;color:#64748b">Phải trả (331)</div><div style="font-weight:700;color:#d97706">' + escHtml(payStr) + '</div></div></div></div>' +
        '</div>' +
        '<div class="misa-dash-grid-2">' +
          '<div class="misa-card">' +
            '<div class="misa-card-head"><span>Tình hình Thu – Chi &amp; Lợi nhuận năm 2026</span><span style="font-size:11px;color:#059669;font-weight:600;">Lãi gộp: ' + escHtml(profStr) + '</span></div>' +
            '<div class="misa-rev-summary"><span>Doanh thu: <strong>' + escHtml(revStr) + '</strong></span><span>Chi phí: <strong>' + escHtml(expStr) + '</strong></span></div>' +
            '<div class="misa-slot-box az5-slot" data-slot-id="misa-overview-chart" data-slot-label="Biểu đồ tài chính MISA" data-video-slot="chart">' +
              buildMisaChartSvg(pack) +
            '</div>' +
          '</div>' +
          '<div class="misa-card">' +
            '<div class="misa-card-head"><span>Vật tư / Hàng hóa / Danh mục trọng yếu (Tr VNĐ)</span><span style="font-size:11px;color:#0052cc">Cập nhật T12/2026</span></div>' +
            '<table class="misa-stock-tbl"><thead><tr><th>Tên hạng mục</th><th style="text-align:right">Số lượng</th><th style="text-align:right">Giá trị</th></tr></thead><tbody>' + stockRows + '</tbody></table>' +
            '<div class="misa-card-foot"><span>Số liệu khớp với Sổ cái Tổng hợp &amp; Bảng cân đối tài khoản</span></div>' +
          '</div>' +
        '</div>';

      var goBtn = document.getElementById('misa-go-vouchers-btn');
      if (goBtn) {
        goBtn.addEventListener('click', function () {
          switchModule('cash');
        });
      }
      if (statusLeft) statusLeft.textContent = 'Tổng quan tài chính • ' + misaPack.company;
      api.syncSlots();
    }

    function renderVoucherModule() {
      var all = getModuleVouchers(activeModule);
      var q = searchQuery.trim().toLowerCase();
      var filtered = q ? all.filter(function (v) {
        return v.soCt.toLowerCase().indexOf(q) !== -1 ||
               v.desc.toLowerCase().indexOf(q) !== -1 ||
               v.partner.toLowerCase().indexOf(q) !== -1 ||
               v.tkNo.indexOf(q) !== -1 ||
               v.tkCo.indexOf(q) !== -1;
      }) : all;

      var total = filtered.length;
      var totalPages = Math.max(1, Math.ceil(total / pageSize));
      if (currentPage > totalPages) currentPage = totalPages;
      if (currentPage < 1) currentPage = 1;

      var startIdx = (currentPage - 1) * pageSize;
      var endIdx = Math.min(total, startIdx + pageSize);
      var slice = filtered.slice(startIdx, endIdx);

      var sumAmt = 0;
      for (var s = 0; s < filtered.length; s++) sumAmt += filtered[s].amount;

      var rowsHtml = '';
      for (var i = 0; i < slice.length; i++) {
        var v = slice[i];
        var globalIdx = startIdx + i;
        var selClass = (globalIdx === selectedVoucherIdx) ? ' selected' : '';
        var badge = v.status === 'Đã ghi sổ'
          ? '<span class="misa-badge-ok">Đã ghi sổ</span>'
          : '<span class="misa-badge-wait">Chưa ghi sổ</span>';
        rowsHtml +=
          '<tr class="' + selClass + '" data-v-idx="' + globalIdx + '">' +
            '<td>' + escHtml(v.date) + '</td>' +
            '<td style="color:#0052cc;font-weight:600">' + escHtml(v.soCt) + '</td>' +
            '<td>' + escHtml(v.desc) + '</td>' +
            '<td>' + escHtml(v.tkNo) + '</td>' +
            '<td>' + escHtml(v.tkCo) + '</td>' +
            '<td style="text-align:right;font-weight:600">' + fmtMoney(v.amount) + '</td>' +
            '<td>' + badge + '</td>' +
          '</tr>';
      }

      var curV = filtered[selectedVoucherIdx] || slice[0] || { soCt: '—', date: '—', partner: '—', desc: 'Không có chứng từ', tkNo: '—', tkCo: '—', amount: 0, status: '—' };

      var pgBtnsHtml = '<button class="misa-pg-btn" data-pg="' + (currentPage - 1) + '"' + (currentPage <= 1 ? ' disabled' : '') + '>Trước</button>';
      for (var p = 1; p <= totalPages; p++) {
        pgBtnsHtml += '<button class="misa-pg-btn' + (p === currentPage ? ' active' : '') + '" data-pg="' + p + '">' + p + '</button>';
      }
      pgBtnsHtml += '<button class="misa-pg-btn" data-pg="' + (currentPage + 1) + '"' + (currentPage >= totalPages ? ' disabled' : '') + '>Sau</button>';

      var modLabel = 'Chứng từ kế toán';
      for (var k = 0; k < MODULES.length; k++) if (MODULES[k].id === activeModule) modLabel = MODULES[k].label;

      mainEl.innerHTML =
        '<div class="misa-action-bar">' +
          '<strong style="font-size:13px;">Phân hệ: ' + escHtml(modLabel) + '</strong>' +
          '<div style="display:flex;gap:8px;"><button class="misa-btn-green">+ Lập chứng từ mới</button></div>' +
        '</div>' +
        '<div class="misa-kpi-row">' +
          '<div class="misa-kpi-card"><div class="misa-kpi-label">Tổng chứng từ phân hệ</div><div class="misa-kpi-val">' + total + ' chứng từ</div></div>' +
          '<div class="misa-kpi-card"><div class="misa-kpi-label">Tổng giá trị phát sinh</div><div class="misa-kpi-val" style="color:#0052cc">' + fmtMoney(sumAmt) + ' ₫</div></div>' +
          '<div class="misa-kpi-card"><div class="misa-kpi-label">Tổng quỹ tiền &amp; ngân hàng</div><div class="misa-kpi-val" style="color:#059669">' + escHtml(totalCashStr) + '</div></div>' +
        '</div>' +
        '<div class="misa-split" style="flex:1;min-height:0;">' +
          '<div class="misa-panel" style="flex:2;min-height:0;display:flex;flex-direction:column;">' +
            '<div class="misa-panel-head"><span>Danh sách chứng từ hạch toán (Trang ' + currentPage + '/' + totalPages + ')</span><span>Hiển thị ' + (total ? (startIdx + 1) : 0) + '–' + endIdx + ' / ' + total + '</span></div>' +
            '<div class="misa-table-wrap" style="flex:1;overflow:auto;">' +
              '<table class="misa-table"><thead><tr><th>Ngày HT</th><th>Số CT</th><th>Diễn giải nghiệp vụ</th><th>TK Nợ</th><th>TK Có</th><th style="text-align:right">Số tiền (₫)</th><th>Trạng thái</th></tr></thead><tbody id="misa-tbody">' + rowsHtml + '</tbody></table>' +
            '</div>' +
            '<div class="misa-pagination">' +
              '<div class="misa-pg-left">' +
                '<span>Trang ' + currentPage + '/' + totalPages + ' — Tổng ' + total + ' bản ghi</span>' +
                '<select class="misa-pg-select" id="misa-pg-size">' +
                  '<option value="30"' + (pageSize === 30 ? ' selected' : '') + '>30 dòng/trang</option>' +
                  '<option value="45"' + (pageSize === 45 ? ' selected' : '') + '>45 dòng/trang</option>' +
                  '<option value="60"' + (pageSize === 60 ? ' selected' : '') + '>60 dòng/trang</option>' +
                '</select>' +
              '</div>' +
              '<div class="misa-pg-btns">' + pgBtnsHtml + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="misa-panel" style="flex:1;min-width:260px;display:flex;flex-direction:column;">' +
            '<div class="misa-panel-head"><span>Chi tiết: ' + escHtml(curV.soCt) + '</span><span>' + escHtml(curV.status) + '</span></div>' +
            '<div style="padding:8px 10px;font-size:11.5px;border-bottom:1px solid #e2e8f0;line-height:1.5;">' +
              '<div><strong>Đối tác:</strong> ' + escHtml(curV.partner) + '</div>' +
              '<div><strong>Hạch toán:</strong> Nợ ' + escHtml(curV.tkNo) + ' / Có ' + escHtml(curV.tkCo) + ' — <strong>' + fmtMoney(curV.amount) + ' ₫</strong></div>' +
            '</div>' +
            '<div class="misa-slot-box az5-slot" style="margin:8px;flex:1;" data-slot-id="misa-voucher-chart" data-slot-label="Phân tích dòng tiền chứng từ" data-video-slot="chart">' +
              buildMisaChartSvg(pack) +
            '</div>' +
          '</div>' +
        '</div>';

      var tbody = document.getElementById('misa-tbody');
      if (tbody) {
        tbody.addEventListener('click', function (e) {
          var tr = e.target.closest('tr[data-v-idx]');
          if (!tr) return;
          selectedVoucherIdx = parseInt(tr.getAttribute('data-v-idx'), 10) || 0;
          renderVoucherModule();
        });
      }
      var pgSel = document.getElementById('misa-pg-size');
      if (pgSel) {
        pgSel.addEventListener('change', function () {
          pageSize = parseInt(pgSel.value, 10) || 45;
          currentPage = 1;
          renderVoucherModule();
        });
      }
      var pgBtns = mainEl.querySelectorAll('.misa-pg-btn[data-pg]');
      for (var pb = 0; pb < pgBtns.length; pb++) {
        pgBtns[pb].addEventListener('click', function () {
          var next = parseInt(this.getAttribute('data-pg'), 10);
          if (next >= 1 && next <= totalPages) {
            currentPage = next;
            selectedVoucherIdx = (currentPage - 1) * pageSize;
            renderVoucherModule();
          }
        });
      }
      if (statusLeft) statusLeft.textContent = modLabel + ' • Trang ' + currentPage + '/' + totalPages + ' (' + total + ' chứng từ)';
      api.syncSlots();
    }

    function switchModule(modId) {
      activeModule = modId;
      currentPage = 1;
      selectedVoucherIdx = 0;
      var items = rootEl.querySelectorAll('#misa-nav-list .misa-nav-item');
      for (var i = 0; i < items.length; i++) {
        items[i].classList.toggle('active', items[i].getAttribute('data-mod') === modId);
      }
      if (modId === 'overview') renderOverviewDashboard();
      else renderVoucherModule();
    }

    var navItems = rootEl.querySelectorAll('#misa-nav-list .misa-nav-item');
    for (var ni = 0; ni < navItems.length; ni++) {
      navItems[ni].addEventListener('click', function () {
        switchModule(this.getAttribute('data-mod'));
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value || '';
        if (activeModule === 'overview' && searchQuery.trim()) {
          switchModule('cash');
        } else if (activeModule !== 'overview') {
          currentPage = 1;
          renderVoucherModule();
        }
      });
    }
    document.getElementById('misa-quick-add-btn').addEventListener('click', function () {
      switchModule('cash');
    });

    renderOverviewDashboard();

    return {
      customSlotHost: mainEl,
      dragBarTitle: 'Biểu đồ báo cáo MISA',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var fp = document.getElementById('misa-file-pill');
        if (fp) fp.textContent = api.getFilename();
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('misa', {
    id: 'misa',
    name: 'MISA AMIS Kế toán',
    themeTone: 'light',
    defaultBg: '#f4f5f8',
    mount: mount
  });
})(window);
