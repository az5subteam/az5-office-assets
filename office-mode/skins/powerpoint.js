(function (global) {
  'use strict';

  var DEFAULT_SLIDES = [
    {
      title: '1. Tổng quan Kết quả Kinh doanh Q4/2026',
      bullets: '• Doanh thu thuần đạt 104,5% kế hoạch quý\n• Tệp khách hàng B2B mở rộng thêm 28 đối tác mới\n• Chi phí vận hành tối ưu giảm 6,2% so với Q3\n• Tỷ lệ duy trì khách hàng đạt mức 92,8%'
    },
    {
      title: '2. Phân tích Tăng trưởng Doanh thu',
      bullets: '• Khu vực TP.HCM đóng góp 54% tổng doanh số\n• Nhóm sản phẩm chủ lực tăng 22% YoY\n• Giá trị hợp đồng trung bình (ACV) tăng 14%\n• Kênh đối tác đại lý đạt 112% chỉ tiêu đề ra'
    },
    {
      title: '3. Đánh giá Thị trường & Đối thủ',
      bullets: '• Nhu cầu chuyển đổi số SME tăng mạnh cuối năm\n• Khách hàng ưu tiên giải pháp tích hợp trọn gói\n• Thời gian chốt hợp đồng rút ngắn còn 18 ngày\n• Tỷ lệ chuyển đổi Lead -> Deal đạt 19,4%'
    },
    {
      title: '4. Kế hoạch Hành động Quý I/2027',
      bullets: '• Ra mắt gói dịch vụ Enterprise v2 vào tháng 01\n• Tuyển dụng bổ sung 6 chuyên viên tư vấn cấp cao\n• Tự động hóa quy trình báo cáo CRM nội bộ\n• Mục tiêu tăng trưởng doanh thu Q1: +15%'
    }
  ];

  global.AZ5Office.registerSkin('powerpoint', {
    mount: function (container, api) {
      var slides = JSON.parse(JSON.stringify(DEFAULT_SLIDES));
      var activeIdx = 0;

      var el = document.createElement('div');
      el.className = 'skin-ppt';
      el.innerHTML =
        '<div class="ppt-titlebar">' +
          '<div class="xl-tb-left">' +
            '<button type="button" class="xl-icon-btn" id="ppt-save-boss" title="Lưu nhanh (Chạm để ẩn video)">💾</button>' +
            '<span class="xl-doc-title" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
          '</div>' +
          '<div class="xl-tb-right">' +
            '<button type="button" class="xl-icon-btn az5-hide-sm" id="ppt-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="xl-icon-btn" id="ppt-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="ppt-ribbon-tabs">' +
          '<span class="ppt-rtab">File</span>' +
          '<span class="ppt-rtab active">Home</span>' +
          '<span class="ppt-rtab">Insert</span>' +
          '<span class="ppt-rtab">Design</span>' +
          '<span class="ppt-rtab">Transitions</span>' +
          '<span class="ppt-rtab">Animations</span>' +
          '<span class="ppt-rtab">Slide Show</span>' +
        '</div>' +
        '<div class="ppt-ribbon-bar">' +
          '<button type="button" class="xl-rbtn" id="ppt-add-slide">+ New Slide</button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="xl-rbtn">Layout</button>' +
          '<button type="button" class="xl-rbtn">Reset</button>' +
          '<span class="xl-sep"></span>' +
          '<button type="button" class="xl-rbtn">Shapes</button>' +
          '<button type="button" class="xl-rbtn">Arrange</button>' +
        '</div>' +
        '<div class="ppt-body">' +
          '<div class="ppt-sidebar" id="ppt-sidebar"></div>' +
          '<div class="ppt-stage" id="ppt-stage">' +
            '<div class="ppt-slide">' +
              '<div class="ppt-slide-title" id="ppt-slide-title" contenteditable="true"></div>' +
              '<div class="ppt-slide-grid">' +
                '<div class="ppt-slide-bullets" id="ppt-slide-bullets" contenteditable="true" style="white-space:pre-line"></div>' +
                '<div class="ppt-slide-visual">' +
                  '<svg viewBox="0 0 280 150" style="width:100%;height:130px;display:block">' +
                    '<polyline fill="none" stroke="#b7472a" stroke-width="2.5" points="20,120 75,92 130,98 185,55 255,32"/>' +
                    '<circle cx="75" cy="92" r="4" fill="#b7472a"/>' +
                    '<circle cx="185" cy="55" r="4" fill="#b7472a"/>' +
                    '<circle cx="255" cy="32" r="4" fill="#b7472a"/>' +
                    '<text x="20" y="20" font-size="11" fill="#64748b">Biểu đồ minh họa KPI Slide</text>' +
                  '</svg>' +
                  '<span style="font-size:11px;color:#64748b">Click to add chart / media</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ppt-statusbar">' +
          '<span id="ppt-status-left">Slide 1 of 4  |  Office Theme</span>' +
          '<div id="ppt-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var sidebarEl = el.querySelector('#ppt-sidebar');
      var stageEl = el.querySelector('#ppt-stage');
      var titleEl = el.querySelector('#ppt-slide-title');
      var bulletsEl = el.querySelector('#ppt-slide-bullets');
      var statusLeftEl = el.querySelector('#ppt-status-left');
      var statusRightEl = el.querySelector('#ppt-status-right');

      statusRightEl.appendChild(api.createStealthBar({ bossLabel: 'Slide' }));

      el.querySelector('#ppt-save-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#ppt-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#ppt-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderSidebar() {
        sidebarEl.innerHTML = '';
        for (var i = 0; i < slides.length; i++) {
          (function (idx) {
            var item = document.createElement('div');
            item.className = 'ppt-thumb-item' + (idx === activeIdx ? ' active' : '');
            item.setAttribute('data-slide-idx', String(idx));
            item.innerHTML =
              '<span class="ppt-thumb-num">' + (idx + 1) + '</span>' +
              '<div class="ppt-thumb-card"><div class="ppt-thumb-title"></div></div>';
            item.querySelector('.ppt-thumb-title').textContent = slides[idx].title;
            item.addEventListener('click', function () {
              activeIdx = idx;
              renderSlide();
              renderSidebar();
            });
            sidebarEl.appendChild(item);
          })(i);
        }
      }

      function renderSlide() {
        var s = slides[activeIdx] || slides[0];
        titleEl.textContent = s.title;
        bulletsEl.textContent = s.bullets;
        statusLeftEl.textContent = 'Slide ' + (activeIdx + 1) + ' of ' + slides.length + '  |  Office Theme';
      }

      titleEl.addEventListener('input', function () {
        slides[activeIdx].title = titleEl.textContent;
        var thumb = sidebarEl.querySelector('[data-slide-idx="' + activeIdx + '"] .ppt-thumb-title');
        if (thumb) thumb.textContent = slides[activeIdx].title;
      });

      bulletsEl.addEventListener('input', function () {
        slides[activeIdx].bullets = bulletsEl.innerText;
      });

      el.querySelector('#ppt-add-slide').addEventListener('click', function () {
        slides.push({
          title: (slides.length + 1) + '. Nội dung bổ sung',
          bullets: '• Nhấn để nhập nội dung trình bày...'
        });
        activeIdx = slides.length - 1;
        renderSlide();
        renderSidebar();
      });

      renderSlide();
      renderSidebar();

      return {
        videoSlot: stageEl,
        dragBarTitle: 'Slide Content — Biểu đồ minh họa',
        darkBox: false
      };
    }
  });
})(window);
