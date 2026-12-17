(function (global) {
  'use strict';

  var TOOLS = [
    { id: 'move', icon: '✥', label: 'Move Tool (V)' },
    { id: 'marquee', icon: '▭', label: 'Rectangular Marquee (M)' },
    { id: 'lasso', icon: '➰', label: 'Lasso Tool (L)' },
    { id: 'brush', icon: '🖌', label: 'Brush Tool (B)' },
    { id: 'eraser', icon: '⌫', label: 'Eraser Tool (E)' },
    { id: 'type', icon: 'T', label: 'Horizontal Type (T)' },
    { id: 'hand', icon: '✋', label: 'Hand Tool (H)' },
    { id: 'zoom', icon: '🔍', label: 'Zoom Tool (Z)' }
  ];

  global.AZ5Office.registerSkin('photoshop', {
    mount: function (container, api) {
      var st = api.getState();
      var activeTool = 'move';
      var zoomVal = 100;

      var el = document.createElement('div');
      el.className = 'skin-photoshop';
      el.innerHTML =
        '<div class="ps-menubar">' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span class="ps-logo" id="ps-boss-logo" title="Photoshop (Chạm để ẩn video nhanh)">Ps</span>' +
            '<span class="az5-hide-sm" style="color:#d4d4d4;font-size:11.5px;display:flex;gap:10px">' +
              '<span>File</span><span>Edit</span><span>Image</span><span>Layer</span><span>Type</span><span>Filter</span><span>View</span>' +
            '</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<button type="button" class="az5-stealth-btn" id="ps-toggle-layers-sm">Layers</button>' +
            '<button type="button" class="az5-stealth-btn" id="ps-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="ps-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="ps-options-bar">' +
          '<span id="ps-active-tool-label">Move Tool (V)</span>' +
          '<span style="color:#737373">|</span>' +
          '<span>Auto-Select: Layer</span>' +
          '<span>Show Transform Controls</span>' +
        '</div>' +
        '<div class="ps-workspace">' +
          '<div class="ps-toolbar" id="ps-toolbar"></div>' +
          '<div class="ps-canvas-area">' +
            '<div class="ps-doc-tabbar">' +
              '<div class="ps-doc-tab" title="Nhấn đúp để ẩn video nhanh"><span data-az5-filename></span> @ <span id="ps-tab-zoom">100</span>% (RGB/8)</div>' +
            '</div>' +
            '<div class="ps-canvas-stage" id="ps-canvas-stage">' +
              '<div class="ps-artboard-bg" id="ps-artboard-bg">' +
                '<div style="text-align:center;color:#52525b;font-weight:700;font-size:14px;background:rgba(255,255,255,0.82);padding:14px 22px;border-radius:4px;border:1px dashed #94a3b8">' +
                  'ARTBOARD 1920 × 1080 px<br><span style="font-size:11px;font-weight:400">Key Visual Draft — Layer 1</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ps-panels" id="ps-panels">' +
            '<div class="ps-panel-title"><span>Layers</span><span style="font-size:10px;color:#94a3b8">Channels | Paths</span></div>' +
            '<div class="ps-layer-controls">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px">' +
                '<select class="az5-stealth-select" id="ps-blend-select" style="flex:1" title="Blend Mode / Lớp phủ"></select>' +
                '<span style="white-space:nowrap">Opacity: <b id="ps-opacity-pct">' + st.opacity + '%</b></span>' +
              '</div>' +
              '<input type="range" id="ps-opacity-slider" min="10" max="100" step="5" value="' + st.opacity + '" style="width:100%;accent-color:#31a8ff">' +
            '</div>' +
            '<div id="ps-layers-list">' +
              '<div class="ps-layer-row active" id="ps-video-layer-row">' +
                '<button type="button" class="ps-eye-btn" id="ps-video-eye" title="Bật/Tắt hiển thị Layer (Boss Key)">👁</button>' +
                '<div class="ps-thumb" style="background:linear-gradient(135deg,#0f172a,#31a8ff)"></div>' +
                '<span>Smart_Preview_01</span>' +
              '</div>' +
              '<div class="ps-layer-row">' +
                '<button type="button" class="ps-eye-btn">👁</button>' +
                '<div class="ps-thumb" style="background:#f8fafc"></div>' +
                '<span>Typography_Title</span>' +
              '</div>' +
              '<div class="ps-layer-row">' +
                '<button type="button" class="ps-eye-btn">👁</button>' +
                '<div class="ps-thumb" style="background:linear-gradient(90deg,#1e3a8a,#2563eb)"></div>' +
                '<span>Background_Art</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ps-statusbar">' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<button type="button" class="az5-stealth-btn" id="ps-zoom-minus">−</button>' +
            '<span id="ps-zoom-text">100%</span>' +
            '<button type="button" class="az5-stealth-btn" id="ps-zoom-plus">+</button>' +
            '<span class="az5-hide-sm">Doc: 48.2M/124.6M</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<span>1920 × 1080 px (300 ppi)</span>' +
            '<button type="button" class="az5-stealth-btn" id="ps-status-cfg" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>';

      container.appendChild(el);

      var toolbarEl = el.querySelector('#ps-toolbar');
      var toolLabelEl = el.querySelector('#ps-active-tool-label');
      var canvasStageEl = el.querySelector('#ps-canvas-stage');
      var artboardEl = el.querySelector('#ps-artboard-bg');
      var panelsEl = el.querySelector('#ps-panels');
      var blendSel = el.querySelector('#ps-blend-select');
      var opSlider = el.querySelector('#ps-opacity-slider');
      var opPct = el.querySelector('#ps-opacity-pct');
      var eyeBtn = el.querySelector('#ps-video-eye');
      var zoomText = el.querySelector('#ps-zoom-text');
      var tabZoom = el.querySelector('#ps-tab-zoom');

      for (var o = 0; o < api.OVERLAY_OPTIONS.length; o++) {
        var opt = document.createElement('option');
        opt.value = api.OVERLAY_OPTIONS[o].id;
        opt.textContent = api.OVERLAY_OPTIONS[o].label;
        if (st.overlay === api.OVERLAY_OPTIONS[o].id) opt.selected = true;
        blendSel.appendChild(opt);
      }

      blendSel.addEventListener('change', function () { api.setOverlay(blendSel.value); });
      opSlider.addEventListener('input', function () { api.setOpacity(Number(opSlider.value)); });
      eyeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        api.toggleBossKey();
      });

      el.querySelector('#ps-boss-logo').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#ps-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#ps-status-cfg').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#ps-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      el.querySelector('#ps-toggle-layers-sm').addEventListener('click', function () {
        panelsEl.classList.toggle('mobile-open');
      });
      api.bindTouchBoss(el.querySelector('.ps-doc-tab'));

      function updateZoom(delta) {
        zoomVal = Math.max(50, Math.min(200, zoomVal + delta));
        zoomText.textContent = zoomVal + '%';
        tabZoom.textContent = String(zoomVal);
        artboardEl.style.transform = 'scale(' + (zoomVal / 100) + ')';
      }
      el.querySelector('#ps-zoom-minus').addEventListener('click', function () { updateZoom(-25); });
      el.querySelector('#ps-zoom-plus').addEventListener('click', function () { updateZoom(25); });

      function renderTools() {
        toolbarEl.innerHTML = '';
        for (var i = 0; i < TOOLS.length; i++) {
          (function (t) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ps-tool-btn' + (t.id === activeTool ? ' active' : '');
            btn.title = t.label;
            btn.textContent = t.icon;
            btn.addEventListener('click', function () {
              activeTool = t.id;
              toolLabelEl.textContent = t.label;
              renderTools();
            });
            toolbarEl.appendChild(btn);
          })(TOOLS[i]);
        }
      }
      renderTools();

      return {
        videoSlot: canvasStageEl,
        dragBarTitle: 'Layer 1 — Smart_Preview_01',
        darkBox: true,
        onStateChange: function (nextState) {
          opSlider.value = String(nextState.opacity);
          opPct.textContent = nextState.opacity + '%';
          blendSel.value = nextState.overlay;
          eyeBtn.classList.toggle('off', Boolean(nextState.bossHidden));
          eyeBtn.textContent = nextState.bossHidden ? '—' : '👁';
        }
      };
    }
  });
})(window);
