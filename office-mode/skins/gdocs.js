(function (global) {
  'use strict';

  function applyInlineFormat(rootEl, cmd) {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.rangeCount === 0) return;
    var range = sel.getRangeAt(0);
    if (!rootEl.contains(range.commonAncestorContainer)) return;

    if (!range.collapsed) {
      var tagName = cmd === 'bold' ? 'STRONG' : (cmd === 'italic' ? 'EM' : 'U');
      var wrapper = document.createElement(tagName);
      try {
        wrapper.appendChild(range.extractContents());
        range.insertNode(wrapper);
        sel.removeAllRanges();
        var nextRange = document.createRange();
        nextRange.selectNodeContents(wrapper);
        sel.addRange(nextRange);
      } catch (e) {}
      return;
    }

    var node = range.startContainer;
    var block = node.nodeType === 3 ? node.parentElement : node;
    while (block && block !== rootEl && block.tagName !== 'P' && block.tagName !== 'H2' && block.tagName !== 'H1') {
      block = block.parentElement;
    }
    var target = (block && block !== rootEl) ? block : rootEl;
    if (cmd === 'bold') {
      target.style.fontWeight = target.style.fontWeight === '700' ? '400' : '700';
    } else if (cmd === 'italic') {
      target.style.fontStyle = target.style.fontStyle === 'italic' ? 'normal' : 'italic';
    } else if (cmd === 'underline') {
      target.style.textDecoration = target.style.textDecoration === 'underline' ? 'none' : 'underline';
    }
  }

  var OUTLINE_ITEMS = [
    { id: 'gd-sec-1', label: '1. Mục tiêu dự án' },
    { id: 'gd-sec-2', label: '2. Phân tích hiện trạng' },
    { id: 'gd-sec-3', label: '3. Lộ trình triển khai' },
    { id: 'gd-sec-4', label: '4. Ngân sách dự kiến' }
  ];

  global.AZ5Office.registerSkin('gdocs', {
    mount: function (container, api) {
      var activeOutlineId = 'gd-sec-1';

      var el = document.createElement('div');
      el.className = 'skin-gdocs';
      el.innerHTML =
        '<div class="gd-header">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
            '<div class="gd-doc-badge" id="gd-home-boss" title="Trang chủ Google Docs (Chạm để ẩn video)">D</div>' +
            '<div style="min-width:0">' +
              '<div style="font-size:15px;font-weight:500;color:#1f1f1f;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></div>' +
              '<div class="gd-menubar">' +
                '<span>Tệp</span><span>Chỉnh sửa</span><span>Xem</span><span>Chèn</span><span>Định dạng</span><span>Công cụ</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<button type="button" class="az5-stealth-btn az5-hide-sm" id="gd-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="gd-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="gd-toolbar">' +
          '<div style="display:flex;align-items:center;gap:4px">' +
            '<button type="button" class="wd-fmt-btn" id="gd-btn-b" title="In đậm"><b>B</b></button>' +
            '<button type="button" class="wd-fmt-btn" id="gd-btn-i" title="In nghiêng"><i>I</i></button>' +
            '<button type="button" class="wd-fmt-btn" id="gd-btn-u" title="Gạch chân"><u>U</u></button>' +
            '<span class="xl-sep"></span>' +
            '<span class="az5-hide-sm" style="font-size:12px;color:#444746">Arial • 11</span>' +
          '</div>' +
          '<div id="gd-toolbar-stealth"></div>' +
        '</div>' +
        '<div class="gd-body">' +
          '<div class="gd-outline" id="gd-outline">' +
            '<div style="font-size:11.5px;font-weight:700;color:#444746;margin-bottom:8px">Đề mục tài liệu</div>' +
            '<div id="gd-outline-list"></div>' +
          '</div>' +
          '<div class="gd-doc-wrap" id="gd-doc-wrap">' +
            '<div class="gd-page" id="gd-page" contenteditable="true">' +
              '<h1 style="margin-top:0;font-size:21px;color:#1f1f1f">Tài liệu Thiết kế &amp; Triển khai Hệ thống 2027</h1>' +
              '<p style="color:#5f6368;font-size:12.5px">Cập nhật lần cuối bởi Phòng Sản phẩm • Đã lưu vào Drive</p>' +
              '<h2 id="gd-sec-1" style="font-size:16px;color:#1967d2;margin-top:18px">1. Mục tiêu dự án</h2>' +
              '<p>Chuẩn hóa quy trình phối hợp liên phòng ban nhằm rút ngắn thời gian xử lý yêu cầu khách hàng xuống dưới 24 giờ và nâng cao tỷ lệ hài lòng CSAT lên 95%.</p>' +
              '<h2 id="gd-sec-2" style="font-size:16px;color:#1967d2;margin-top:18px">2. Phân tích hiện trạng</h2>' +
              '<p>Dữ liệu giao dịch hiện đang phân tán ở nhiều bảng tính rời rạc, gây chậm trễ khi tổng hợp báo cáo tuần và đối soát công nợ cuối tháng.</p>' +
              '<div class="wd-boss-figure" contenteditable="false">' +
                '<div style="font-weight:600;font-size:12.5px;color:#1967d2;margin-bottom:8px">Biểu đồ nhúng: Tiến độ tích hợp các phân hệ (Tuần 50)</div>' +
                '<svg viewBox="0 0 380 120" style="width:100%;max-width:380px;height:110px;display:block;margin:0 auto">' +
                  '<rect x="25" y="30" width="65" height="70" fill="#4285f4" rx="3"/>' +
                  '<rect x="115" y="18" width="65" height="82" fill="#34a853" rx="3"/>' +
                  '<rect x="205" y="45" width="65" height="55" fill="#fbbc05" rx="3"/>' +
                  '<rect x="295" y="25" width="65" height="75" fill="#4285f4" rx="3"/>' +
                  '<text x="57" y="114" font-size="10.5" fill="#444746" text-anchor="middle">CRM</text>' +
                  '<text x="147" y="114" font-size="10.5" fill="#444746" text-anchor="middle">Kế toán</text>' +
                  '<text x="237" y="114" font-size="10.5" fill="#444746" text-anchor="middle">Kho</text>' +
                  '<text x="327" y="114" font-size="10.5" fill="#444746" text-anchor="middle">Báo cáo</text>' +
                '</svg>' +
              '</div>' +
              '<h2 id="gd-sec-3" style="font-size:16px;color:#1967d2;margin-top:18px">3. Lộ trình triển khai</h2>' +
              '<p>Giai đoạn 1 (Tháng 01/2027): Hoàn thiện đồng bộ dữ liệu lõi. Giai đoạn 2 (Tháng 02/2027): Đào tạo nhân sự và nghiệm thu vận hành chính thức.</p>' +
              '<h2 id="gd-sec-4" style="font-size:16px;color:#1967d2;margin-top:18px">4. Ngân sách dự kiến</h2>' +
              '<p>Tổng dự toán chi phí hạ tầng và đào tạo nằm trong hạn mức phê duyệt Quý I/2027 của Ban Giám đốc.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gd-statusbar">' +
          '<span>Google Tài liệu • Đã lưu mọi thay đổi vào Drive</span>' +
          '<span id="gd-active-sec-label">Đề mục: 1. Mục tiêu dự án</span>' +
        '</div>';

      container.appendChild(el);

      var outlineListEl = el.querySelector('#gd-outline-list');
      var docWrapEl = el.querySelector('#gd-doc-wrap');
      var pageEl = el.querySelector('#gd-page');
      var toolbarStealthEl = el.querySelector('#gd-toolbar-stealth');
      var activeSecLabelEl = el.querySelector('#gd-active-sec-label');

      toolbarStealthEl.appendChild(api.createStealthBar({ bossLabel: 'Ẩn ảnh' }));

      el.querySelector('#gd-home-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#gd-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#gd-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function wireFmt(btn, cmd) {
        btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
        btn.addEventListener('click', function () {
          btn.classList.toggle('active');
          applyInlineFormat(pageEl, cmd);
        });
      }
      wireFmt(el.querySelector('#gd-btn-b'), 'bold');
      wireFmt(el.querySelector('#gd-btn-i'), 'italic');
      wireFmt(el.querySelector('#gd-btn-u'), 'underline');

      function renderOutline() {
        outlineListEl.innerHTML = '';
        for (var i = 0; i < OUTLINE_ITEMS.length; i++) {
          (function (item) {
            var btn = document.createElement('div');
            btn.className = 'gd-outline-item' + (item.id === activeOutlineId ? ' active' : '');
            btn.setAttribute('data-target-id', item.id);
            btn.textContent = item.label;
            btn.addEventListener('click', function () {
              activeOutlineId = item.id;
              renderOutline();
              activeSecLabelEl.textContent = 'Đề mục: ' + item.label;
              var target = el.querySelector('#' + item.id);
              if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                target.classList.add('gd-section-highlight');
                setTimeout(function () { target.classList.remove('gd-section-highlight'); }, 900);
              }
            });
            outlineListEl.appendChild(btn);
          })(OUTLINE_ITEMS[i]);
        }
      }
      renderOutline();

      return {
        videoSlot: docWrapEl,
        dragBarTitle: 'Biểu đồ nhúng — Google Docs',
        darkBox: false
      };
    }
  });
})(window);
