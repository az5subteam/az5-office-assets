(function (global) {
  'use strict';

  global.AZ5Office.registerSkin('gforms', {
    mount: function (container, api) {
      var activeTab = 'questions';
      var options = [
        'Rất hài lòng — Quy trình nhanh gọn, hỗ trợ kịp thời',
        'Hài lòng — Đáp ứng tốt nhu cầu công việc',
        'Bình thường — Cần cải thiện tốc độ phản hồi'
      ];

      var el = document.createElement('div');
      el.className = 'skin-gforms';
      el.innerHTML =
        '<div class="gf-header">' +
          '<div class="gf-header-top">' +
            '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
              '<div class="gf-badge" id="gf-home-boss" title="Trang chủ Google Biểu mẫu (Chạm để ẩn video)">F</div>' +
              '<span style="font-size:15px;font-weight:500;color:#202124;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px">' +
              '<div class="az5-hide-sm" id="gf-top-stealth"></div>' +
              '<button type="button" class="az5-stealth-btn" id="gf-switch-btn" title="Đổi ứng dụng">⇄</button>' +
              '<button type="button" class="az5-stealth-btn" id="gf-cfg-btn" title="Cài đặt">⚙</button>' +
            '</div>' +
          '</div>' +
          '<div class="gf-tabs">' +
            '<button type="button" class="gf-tab active" data-gf-tab="questions">Câu hỏi</button>' +
            '<button type="button" class="gf-tab" data-gf-tab="responses">Câu trả lời (48)</button>' +
            '<button type="button" class="gf-tab" data-gf-tab="settings">Cài đặt</button>' +
          '</div>' +
        '</div>' +
        '<div class="gf-main" id="gf-main">' +
          '<div class="gf-container" id="gf-questions-view">' +
            '<div class="gf-card gf-top-card">' +
              '<div class="gf-title-edit" contenteditable="true">Khảo sát Đánh giá Môi trường Làm việc &amp; Đào tạo 2026</div>' +
              '<div style="font-size:13px;color:#5f6368;margin-top:6px" contenteditable="true">Vui lòng chọn phương án phù hợp nhất để Ban Nhân sự tổng hợp báo cáo cuối năm.</div>' +
            '</div>' +
            '<div class="gf-card">' +
              '<div class="gf-q-title" contenteditable="true">Câu 1. Anh/Chị đánh giá thế nào về quy trình phối hợp nội bộ hiện nay?</div>' +
              '<div id="gf-options-list"></div>' +
              '<button type="button" class="gf-add-opt-btn" id="gf-add-opt-btn">+ Thêm lựa chọn</button>' +
            '</div>' +
            '<div class="gf-card">' +
              '<div class="gf-q-title" contenteditable="true">Câu 2. Video / Hình ảnh minh họa tài liệu hướng dẫn quy trình mới</div>' +
              '<div class="gf-media-slot">' +
                '<div style="font-size:24px;margin-bottom:6px">🖼️</div>' +
                '<div style="font-weight:600;font-size:13px;color:#3c4043">Khung nội dung minh họa (Media Block)</div>' +
                '<div style="font-size:11.5px;margin-top:4px">Video hướng dẫn đào tạo nội bộ — 16:9</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="gf-container" id="gf-responses-view" style="display:none">' +
            '<div class="gf-card gf-top-card">' +
              '<div style="font-size:20px;font-weight:500">48 câu trả lời</div>' +
              '<div style="font-size:12.5px;color:#5f6368;margin-top:4px">Đang chấp nhận phản hồi • Tự động cập nhật theo thời gian thực</div>' +
            '</div>' +
            '<div class="gf-card">' +
              '<div style="font-weight:600;margin-bottom:12px">Thống kê Câu 1 (48 phản hồi)</div>' +
              '<div style="margin-bottom:8px;font-size:12.5px">Rất hài lòng — <b>58,3%</b> (28)<div style="height:10px;background:#e0e0e0;border-radius:4px;margin-top:4px"><div style="width:58%;height:100%;background:#673ab7;border-radius:4px"></div></div></div>' +
              '<div style="margin-bottom:8px;font-size:12.5px">Hài lòng — <b>31,2%</b> (15)<div style="height:10px;background:#e0e0e0;border-radius:4px;margin-top:4px"><div style="width:31%;height:100%;background:#3b82f6;border-radius:4px"></div></div></div>' +
              '<div style="font-size:12.5px">Bình thường — <b>10,5%</b> (5)<div style="height:10px;background:#e0e0e0;border-radius:4px;margin-top:4px"><div style="width:11%;height:100%;background:#10b981;border-radius:4px"></div></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="gf-container" id="gf-settings-view" style="display:none">' +
            '<div class="gf-card">' +
              '<div style="font-weight:600;font-size:15px;margin-bottom:10px">Cài đặt biểu mẫu</div>' +
              '<label style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:13px"><input type="checkbox" checked> Thu thập địa chỉ email công ty</label>' +
              '<label style="display:flex;align-items:center;gap:8px;font-size:13px"><input type="checkbox" checked> Giới hạn 1 lần trả lời cho mỗi nhân sự</label>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gf-statusbar">' +
          '<span>Google Biểu mẫu • Đã lưu thay đổi</span>' +
          '<div id="gf-bottom-stealth"></div>' +
        '</div>';

      container.appendChild(el);

      var mainEl = el.querySelector('#gf-main');
      var optListEl = el.querySelector('#gf-options-list');
      var qView = el.querySelector('#gf-questions-view');
      var rView = el.querySelector('#gf-responses-view');
      var sView = el.querySelector('#gf-settings-view');

      el.querySelector('#gf-top-stealth').appendChild(api.createStealthBar({ bossLabel: 'Xem trước' }));
      el.querySelector('#gf-bottom-stealth').appendChild(api.createStealthBar({ bossLabel: 'Ẩn', hideOverlaySelect: true }));

      el.querySelector('#gf-home-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#gf-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#gf-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderOptions() {
        optListEl.innerHTML = '';
        for (var i = 0; i < options.length; i++) {
          (function (idx) {
            var row = document.createElement('div');
            row.className = 'gf-option-row';
            row.innerHTML =
              '<input type="radio" name="gf-q1" ' + (idx === 0 ? 'checked' : '') + '>' +
              '<span contenteditable="true" style="flex:1;outline:none"></span>';
            var span = row.querySelector('span');
            span.textContent = options[idx];
            span.addEventListener('input', function () {
              options[idx] = span.textContent;
            });
            optListEl.appendChild(row);
          })(i);
        }
      }

      el.querySelector('#gf-add-opt-btn').addEventListener('click', function () {
        options.push('Tùy chọn ' + (options.length + 1));
        renderOptions();
      });

      var tabBtns = el.querySelectorAll('.gf-tab');
      for (var t = 0; t < tabBtns.length; t++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            activeTab = btn.getAttribute('data-gf-tab');
            for (var j = 0; j < tabBtns.length; j++) tabBtns[j].classList.toggle('active', tabBtns[j] === btn);
            qView.style.display = activeTab === 'questions' ? 'flex' : 'none';
            rView.style.display = activeTab === 'responses' ? 'flex' : 'none';
            sView.style.display = activeTab === 'settings' ? 'flex' : 'none';
          });
        })(tabBtns[t]);
      }

      renderOptions();

      return {
        videoSlot: mainEl,
        dragBarTitle: 'Video minh họa — Câu hỏi 2',
        darkBox: false
      };
    }
  });
})(window);
