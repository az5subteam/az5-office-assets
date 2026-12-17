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
    while (block && block !== rootEl && block.tagName !== 'P' && block.tagName !== 'H1' && block.tagName !== 'H2' && block.tagName !== 'LI') {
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

  global.AZ5Office.registerSkin('word', {
    mount: function (container, api) {
      var el = document.createElement('div');
      el.className = 'skin-word';
      el.innerHTML =
        '<div class="wd-titlebar">' +
          '<div class="xl-tb-left">' +
            '<button type="button" class="xl-icon-btn" id="wd-save-boss" title="Lưu nhanh (Chạm để ẩn video)">💾</button>' +
            '<span class="xl-doc-title" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
          '</div>' +
          '<div class="xl-tb-right">' +
            '<button type="button" class="xl-icon-btn az5-hide-sm" id="wd-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="xl-icon-btn" id="wd-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="wd-ribbon-tabs">' +
          '<span class="wd-rtab">File</span>' +
          '<span class="wd-rtab active">Home</span>' +
          '<span class="wd-rtab">Insert</span>' +
          '<span class="wd-rtab">Layout</span>' +
          '<span class="wd-rtab">References</span>' +
          '<span class="wd-rtab">Review</span>' +
          '<span class="wd-rtab">View</span>' +
        '</div>' +
        '<div class="wd-ribbon-bar">' +
          '<button type="button" class="wd-fmt-btn">Calibri</button>' +
          '<button type="button" class="wd-fmt-btn">11</button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="wd-fmt-btn" id="wd-btn-b" title="In đậm (Bold)"><b>B</b></button>' +
          '<button type="button" class="wd-fmt-btn" id="wd-btn-i" title="In nghiêng (Italic)"><i>I</i></button>' +
          '<button type="button" class="wd-fmt-btn" id="wd-btn-u" title="Gạch chân (Underline)"><u>U</u></button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="wd-fmt-btn">≡ Trái</button>' +
          '<button type="button" class="wd-fmt-btn">☰ Giữa</button>' +
          '<button type="button" class="wd-fmt-btn">Heading 1</button>' +
        '</div>' +
        '<div class="wd-workspace" id="wd-workspace">' +
          '<div class="wd-page" id="wd-doc-body" contenteditable="true">' +
            '<h1>BÁO CÁO TỔNG KẾT HOẠT ĐỘNG QUÝ IV/2026</h1>' +
            '<p style="text-align:center;color:#475569;font-size:12.5px">Phòng Kế hoạch &amp; Phát triển Kinh doanh • Ngày lập: 17/12/2026</p>' +
            '<h2>1. Đánh giá kết quả thực hiện mục tiêu</h2>' +
            '<p>Trong Quý IV/2026, tổng doanh thu hợp nhất ghi nhận mức tăng trưởng 18,4% so với cùng kỳ năm trước nhờ tối ưu quy trình chăm sóc khách hàng doanh nghiệp (B2B) và mở rộng kênh phân phối khu vực miền Nam.</p>' +
            '<div class="wd-boss-figure" contenteditable="false">' +
              '<div style="font-weight:700;font-size:12.5px;color:#1e3a8a;margin-bottom:8px">Hình 1: Bảng tổng hợp chỉ số hoàn thành KPI các bộ phận Q4/2026</div>' +
              '<svg viewBox="0 0 420 150" style="width:100%;max-width:420px;height:140px;display:block;margin:0 auto">' +
                '<line x1="30" y1="125" x2="395" y2="125" stroke="#94a3b8" stroke-width="1"/>' +
                '<rect x="55" y="45" width="46" height="80" fill="#2b579a" rx="2"/>' +
                '<rect x="135" y="30" width="46" height="95" fill="#3b82f6" rx="2"/>' +
                '<rect x="215" y="55" width="46" height="70" fill="#2b579a" rx="2"/>' +
                '<rect x="295" y="22" width="46" height="103" fill="#60a5fa" rx="2"/>' +
                '<text x="78" y="141" font-size="11" fill="#334155" text-anchor="middle">Kinh doanh</text>' +
                '<text x="158" y="141" font-size="11" fill="#334155" text-anchor="middle">Marketing</text>' +
                '<text x="238" y="141" font-size="11" fill="#334155" text-anchor="middle">Vận hành</text>' +
                '<text x="318" y="141" font-size="11" fill="#334155" text-anchor="middle">CSKH</text>' +
              '</svg>' +
            '</div>' +
            '<h2>2. Phương hướng và đề xuất Quý I/2027</h2>' +
            '<p>Tiếp tục chuẩn hóa dữ liệu báo cáo định kỳ hàng tuần trên hệ thống nội bộ, đồng thời rà soát lại định mức chi phí vận hành để đảm bảo biên lợi nhuận mục tiêu 24%.</p>' +
          '</div>' +
        '</div>' +
        '<div class="wd-statusbar">' +
          '<span id="wd-word-count">Page 1 of 3  |  142 words  |  Vietnamese</span>' +
          '<div id="wd-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var workspaceEl = el.querySelector('#wd-workspace');
      var docBodyEl = el.querySelector('#wd-doc-body');
      var wordCountEl = el.querySelector('#wd-word-count');
      var statusRightEl = el.querySelector('#wd-status-right');
      var btnB = el.querySelector('#wd-btn-b');
      var btnI = el.querySelector('#wd-btn-i');
      var btnU = el.querySelector('#wd-btn-u');

      statusRightEl.appendChild(api.createStealthBar({ bossLabel: 'Trang' }));

      el.querySelector('#wd-save-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#wd-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#wd-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function updateWordCount() {
        var txt = (docBodyEl.innerText || '').trim();
        var count = txt ? txt.split(/\s+/).length : 0;
        wordCountEl.textContent = 'Page 1 of 3  |  ' + count + ' words  |  Vietnamese';
      }

      docBodyEl.addEventListener('input', updateWordCount);

      function wireFormatButton(btn, cmd) {
        btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
        btn.addEventListener('click', function () {
          btn.classList.toggle('active');
          applyInlineFormat(docBodyEl, cmd);
        });
      }

      wireFormatButton(btnB, 'bold');
      wireFormatButton(btnI, 'italic');
      wireFormatButton(btnU, 'underline');
      updateWordCount();

      return {
        videoSlot: workspaceEl,
        dragBarTitle: 'Hình 1 — Bảng tổng hợp số liệu Q4',
        darkBox: false
      };
    }
  });
})(window);
