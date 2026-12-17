(function (global) {
  'use strict';

  var TABS = [
    {
      id: 'design',
      icon: '🎨',
      label: 'Thiết kế',
      cards: [
        'Bố cục Báo cáo Doanh nghiệp (16:9)',
        'Template Pitch Deck Tối giản',
        'Slide Tổng kết Cuối năm 2026',
        'Infographic So sánh Số liệu'
      ]
    },
    {
      id: 'elements',
      icon: '❖',
      label: 'Thành phần',
      cards: [
        'Khung bo góc Shadow (16:9)',
        'Biểu đồ Cột Tăng trưởng',
        'Icon Bộ phận & KPI',
        'Đường phân cách Gradient'
      ]
    },
    {
      id: 'text',
      icon: 'T',
      label: 'Văn bản',
      cards: [
        'Thêm tiêu đề chính (Heading)',
        'Thêm tiêu đề phụ (Subheading)',
        'Thêm đoạn nội dung văn bản'
      ]
    },
    {
      id: 'uploads',
      icon: '☁',
      label: 'Tải lên',
      cards: [
        'Logo_Cong_Ty_2026.png',
        'Anh_Su_Kien_Q4.jpg',
        'Bieu_do_doanh_thu.svg'
      ]
    }
  ];

  global.AZ5Office.registerSkin('canva', {
    mount: function (container, api) {
      var activeTab = 'design';
      var currentPage = 1;
      var totalPages = 4;
      var zoomVal = 100;

      var el = document.createElement('div');
      el.className = 'skin-canva';
      el.innerHTML =
        '<div class="cv-topbar">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
            '<span class="cv-logo" id="cv-home-boss" title="Trang chủ Canva (Chạm để ẩn video nhanh)">Canva</span>' +
            '<span class="az5-hide-sm" style="font-size:12px;opacity:.9">Tệp | Đổi cỡ</span>' +
            '<span data-az5-filename title="Nhấn đúp để ẩn video nhanh" style="font-size:12.5px;font-weight:600;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<button type="button" class="az5-stealth-btn" id="cv-drawer-toggle">Mẫu</button>' +
            '<button type="button" class="az5-stealth-btn" id="cv-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="cv-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="cv-body">' +
          '<div class="cv-rail" id="cv-rail"></div>' +
          '<div class="cv-drawer" id="cv-drawer"></div>' +
          '<div class="cv-canvas-stage" id="cv-canvas-stage">' +
            '<div class="cv-artboard" id="cv-artboard">' +
              '<div style="font-size:11px;font-weight:700;color:#7d2ae8;letter-spacing:0.6px;margin-bottom:6px" id="cv-art-badge">TRANG 1 — BỐ CỤC CHÍNH</div>' +
              '<div style="font-size:20px;font-weight:700;color:#0f172a;margin-bottom:8px" id="cv-art-title" contenteditable="true">Kế hoạch Truyền thông Quý I/2027</div>' +
              '<div style="font-size:13px;color:#475569;max-width:420px" id="cv-art-sub">Chọn mẫu ở cột trái để thay đổi khung nội dung trình chiếu.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cv-statusbar">' +
          '<div class="cv-page-nav">' +
            '<button type="button" class="az5-stealth-btn" id="cv-prev-page" title="Trang trước">◀</button>' +
            '<span id="cv-page-text" style="font-weight:600">Trang 1 / 4</span>' +
            '<button type="button" class="az5-stealth-btn" id="cv-next-page" title="Trang sau">▶</button>' +
            '<span class="az5-hide-sm" style="color:#d1d5db">|</span>' +
            '<button type="button" class="az5-stealth-btn az5-hide-sm" id="cv-zoom-minus">−</button>' +
            '<span class="az5-hide-sm" id="cv-zoom-text">100%</span>' +
            '<button type="button" class="az5-stealth-btn az5-hide-sm" id="cv-zoom-plus">+</button>' +
          '</div>' +
          '<div id="cv-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var railEl = el.querySelector('#cv-rail');
      var drawerEl = el.querySelector('#cv-drawer');
      var canvasStageEl = el.querySelector('#cv-canvas-stage');
      var artboardEl = el.querySelector('#cv-artboard');
      var artBadgeEl = el.querySelector('#cv-art-badge');
      var artSubEl = el.querySelector('#cv-art-sub');
      var pageTextEl = el.querySelector('#cv-page-text');
      var zoomTextEl = el.querySelector('#cv-zoom-text');
      var statusRightEl = el.querySelector('#cv-status-right');

      statusRightEl.appendChild(api.createStealthBar({ bossLabel: 'Trình chiếu' }));

      el.querySelector('#cv-home-boss').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#cv-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#cv-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      el.querySelector('#cv-drawer-toggle').addEventListener('click', function () {
        drawerEl.classList.toggle('mobile-open');
      });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function renderDrawer() {
        var tab = TABS[0];
        for (var i = 0; i < TABS.length; i++) {
          if (TABS[i].id === activeTab) { tab = TABS[i]; break; }
        }
        drawerEl.innerHTML = '<div style="font-weight:700;font-size:12.5px;margin-bottom:10px;color:#fff">' + tab.label + '</div>';
        for (var c = 0; c < tab.cards.length; c++) {
          (function (label) {
            var card = document.createElement('div');
            card.className = 'cv-drawer-card';
            card.textContent = label;
            card.addEventListener('click', function () {
              artSubEl.textContent = 'Đã áp dụng: ' + label;
              drawerEl.classList.remove('mobile-open');
            });
            drawerEl.appendChild(card);
          })(tab.cards[c]);
        }
      }

      function renderRail() {
        railEl.innerHTML = '';
        for (var i = 0; i < TABS.length; i++) {
          (function (t) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cv-rail-btn' + (t.id === activeTab ? ' active' : '');
            btn.setAttribute('data-cv-tab', t.id);
            btn.innerHTML = '<span style="font-size:15px">' + t.icon + '</span><span>' + t.label + '</span>';
            btn.addEventListener('click', function () {
              activeTab = t.id;
              renderRail();
              renderDrawer();
              if (window.innerWidth <= 680) drawerEl.classList.add('mobile-open');
            });
            railEl.appendChild(btn);
          })(TABS[i]);
        }
      }

      function updatePage(delta) {
        currentPage = Math.max(1, Math.min(totalPages, currentPage + delta));
        pageTextEl.textContent = 'Trang ' + currentPage + ' / ' + totalPages;
        artBadgeEl.textContent = 'TRANG ' + currentPage + ' — BỐ CỤC CHÍNH';
      }

      function updateZoom(delta) {
        zoomVal = Math.max(50, Math.min(150, zoomVal + delta));
        zoomTextEl.textContent = zoomVal + '%';
        artboardEl.style.transform = 'scale(' + (zoomVal / 100) + ')';
      }

      el.querySelector('#cv-prev-page').addEventListener('click', function () { updatePage(-1); });
      el.querySelector('#cv-next-page').addEventListener('click', function () { updatePage(1); });
      el.querySelector('#cv-zoom-minus').addEventListener('click', function () { updateZoom(-15); });
      el.querySelector('#cv-zoom-plus').addEventListener('click', function () { updateZoom(15); });

      renderRail();
      renderDrawer();

      return {
        videoSlot: canvasStageEl,
        dragBarTitle: 'Frame 1 — Media Layer',
        darkBox: false
      };
    }
  });
})(window);
