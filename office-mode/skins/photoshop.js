/* ==========================================================================
   AZ5 Office Mode — Skin: Adobe Photoshop CC (4 Folder Groups / 14+ Layers)
   ========================================================================== */
(function (global) {
  'use strict';

  var TOOLS = [
    { id: 'move', label: 'Move (V)', icon: 'psMove' },
    { id: 'marquee', label: 'Rectangular Marquee (M)', icon: 'psMarquee' },
    { id: 'lasso', label: 'Lasso (L)', icon: 'psLasso' },
    { id: 'wand', label: 'Magic Wand (W)', icon: 'psWand' },
    { id: 'crop', label: 'Crop (C)', icon: 'psCrop' },
    { id: 'eyedropper', label: 'Eyedropper (I)', icon: 'psEyedropper' },
    { id: 'brush', label: 'Brush (B)', icon: 'psBrush' },
    { id: 'eraser', label: 'Eraser (E)', icon: 'psEraser' },
    { id: 'type', label: 'Horizontal Type (T)', icon: 'psType' },
    { id: 'pen', label: 'Pen (P)', icon: 'psPen' },
    { id: 'shape', label: 'Rectangle (U)', icon: 'psShape' },
    { id: 'hand', label: 'Hand (H)', icon: 'cadPan' },
    { id: 'zoom', label: 'Zoom (Z)', icon: 'psZoom' }
  ];

  var SWATCH_COLORS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff', '#94a3b8', '#334155', '#0f172a'];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var psPack = (pack && pack.ps) ? pack.ps : {
      brandBadge: 'MINH ANH BRAND',
      tagText: 'BÁO CÁO THIẾT KẾ TẾT 2027',
      promoBadge: 'CHÍNH THỨC',
      headline: 'BẢN SẮC THƯƠNG HIỆU',
      subhead: 'Ấn phẩm Truyền thông Đa kênh • Kích thước Chuẩn In Ấn 300 DPI',
      footerLeft: 'Phòng Thiết kế & Truyền thông',
      footerRight: 'www.minhanhgroup.vn',
      gradient: 'linear-gradient(145deg, #1e1b4b 0%, #4338ca 52%, #0f172a 100%)',
      accentColor: '#38bdf8',
      heroTitle: 'KEY VISUAL STUDIO 2027',
      layers: [
        { type: 'group', name: 'Header_Identity', expanded: true, children: [
          { id: 'logo', name: 'Logo_Brand_Vector', color: '#38bdf8', kind: 'shape' },
          { id: 'badge', name: 'Tag_Promo_Badge', color: '#facc15', kind: 'shape' },
          { id: 'tag', name: 'Text_Campaign_Tag', color: '#cbd5e1', kind: 'text' }
        ]},
        { type: 'group', name: 'Main_Typography', expanded: true, children: [
          { id: 'text', name: 'Headline_Main_Title', color: '#ffffff', kind: 'text' },
          { id: 'sub', name: 'Subtitle_Spec_Line', color: '#e2e8f0', kind: 'text' },
          { id: 'foot', name: 'Footer_Company_Contact', color: '#94a3b8', kind: 'text' }
        ]},
        { type: 'group', name: 'Artwork_Composition', expanded: true, children: [
          { id: 'video', name: 'Layer 1 copy', color: 'linear-gradient(135deg,#2563eb,#06b6d4)', isVideoLayer: true },
          { id: 'mockup', name: 'Mockup_Product_Stand', color: '#3b82f6', kind: 'shape' },
          { id: 'glow', name: 'Rim_Light_Overlay', color: '#38bdf8', kind: 'shape' },
          { id: 'shadow', name: 'Ambient_Drop_Shadow', color: '#020617', kind: 'shape' }
        ]},
        { type: 'group', name: 'Background_Layers', expanded: true, children: [
          { id: 'shapes', name: 'Vector_Geometry_Shapes', color: '#6366f1', kind: 'shape' },
          { id: 'grid', name: 'Design_Guide_Overlay', color: '#818cf8', kind: 'shape' },
          { id: 'vignette', name: 'Contrast_Vignette', color: '#1e1b4b', kind: 'shape' },
          { id: 'bg', name: 'Background_Gradient', color: 'linear-gradient(135deg,#1e1b4b,#4338ca)', kind: 'bg' }
        ]}
      ]
    };

    var st = api.getState();
    var groups = JSON.parse(JSON.stringify(psPack.layers || []));
    var layerVis = { logo: true, text: true, mockup: true, shapes: true, bg: true };

    var toolHtml = '';
    for (var t = 0; t < TOOLS.length; t++) {
      toolHtml += '<button class="ps-tool-btn' + (t === 0 ? ' active' : '') + '" title="' + TOOLS[t].label + '">' + api.icon(TOOLS[t].icon, 14, '#d1d5db') + '</button>';
    }

    var swatchHtml = '';
    for (var sw = 0; sw < SWATCH_COLORS.length; sw++) {
      swatchHtml += '<span class="ps-swatch-chip" style="background:' + SWATCH_COLORS[sw] + '"></span>';
    }

    var rulersTop = '';
    for (var rt = 0; rt <= 900; rt += 100) {
      rulersTop += '<span style="position:absolute;left:' + rt + 'px;top:2px;font-size:8px;color:#9ca3af;">' + rt + '</span>';
    }
    var rulersLeft = '';
    for (var rl = 0; rl <= 600; rl += 100) {
      rulersLeft += '<span style="position:absolute;top:' + rl + 'px;left:2px;font-size:8px;color:#9ca3af;writing-mode:vertical-rl;">' + rl + '</span>';
    }

    rootEl.innerHTML =
      '<div class="ps-menubar">' +
        '<span class="ps-logo" id="ps-home-logo" title="Adobe Photoshop (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('photoshop') + '</span>' +
        '<span>File</span><span>Edit</span><span>Image</span><span>Layer</span><span>Type</span><span>Select</span><span>Filter</span><span>View</span><span>Window</span><span>Help</span>' +
      '</div>' +
      '<div class="ps-options-bar">' +
        '<span style="color:#9ca3af;">Công cụ: <strong style="color:#e5e7eb;" id="ps-active-tool-txt">Move (V)</strong></span>' +
        '<span style="color:#6b7280">|</span>' +
        '<button class="xl-rbtn" id="ps-add-slot-btn" style="background:#3f3f46;color:#f3f4f6;border-color:#52525b;padding:2px 8px;">Vẽ khung vùng chọn</button>' +
      '</div>' +
      '<div class="ps-workspace">' +
        '<div class="ps-toolbar">' +
          toolHtml +
          '<div class="ps-swatches-pair"><span class="ps-swatch-fg"></span><span class="ps-swatch-bg"></span></div>' +
        '</div>' +
        '<div class="ps-canvas-area">' +
          '<div class="ps-doc-tabbar"><div class="ps-doc-tab" id="ps-doc-tab-title">' + escHtml(api.getFilename()) + ' @ 66.7% (RGB/8) ×</div></div>' +
          '<div class="ps-ruler-wrap">' +
            '<div class="ps-ruler-top">' + rulersTop + '</div>' +
            '<div class="ps-ruler-left">' + rulersLeft + '</div>' +
            '<div class="ps-canvas-stage" id="ps-canvas-stage">' +
              '<div class="ps-guide-v" style="left:16%"></div>' +
              '<div class="ps-guide-v" style="left:84%"></div>' +
              '<div class="ps-guide-h" style="top:14%"></div>' +
              '<div class="ps-guide-h" style="top:86%"></div>' +
              '<div class="ps-poster-artboard" id="ps-artboard-bg" style="background:' + escHtml(psPack.gradient) + ';">' +
                '<div id="ps-layer-shapes" style="position:absolute;inset:0;pointer-events:none;">' +
                  '<div style="position:absolute;right:-40px;top:-40px;width:210px;height:210px;border-radius:50%;background:' + escHtml(psPack.accentColor) + ';opacity:0.18;"></div>' +
                  '<div style="position:absolute;left:-30px;bottom:-30px;width:160px;height:160px;border-radius:50%;background:#ffffff;opacity:0.08;"></div>' +
                '</div>' +
                '<div id="ps-layer-logo" style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:10px;">' +
                  '<span style="font-size:11px;font-weight:700;letter-spacing:1px;color:#ffffff;">' + escHtml(psPack.brandBadge) + '</span>' +
                  '<span style="background:' + escHtml(psPack.accentColor) + ';color:#0f172a;font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:99px;">' + escHtml(psPack.promoBadge) + '</span>' +
                '</div>' +
                '<div id="ps-layer-text" style="position:relative;z-index:2;margin-bottom:10px;">' +
                  '<div style="font-size:10px;color:' + escHtml(psPack.accentColor) + ';font-weight:600;letter-spacing:0.6px;">' + escHtml(psPack.tagText) + '</div>' +
                  '<div style="font-size:20px;font-weight:800;color:#ffffff;line-height:1.15;margin:2px 0;">' + escHtml(psPack.headline) + '</div>' +
                  '<div style="font-size:10.5px;color:rgba(255,255,255,0.82);">' + escHtml(psPack.subhead) + '</div>' +
                '</div>' +
                '<div id="ps-layer-mockup" class="az5-slot" data-slot-id="ps-canvas-slot" data-slot-label="Layer 1 copy — Photoshop" data-video-slot="canvas" style="position:relative;z-index:2;flex:1;min-height:170px;border:1px dashed rgba(255,255,255,0.35);border-radius:4px;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.35);">' +
                  '<div style="text-align:center;color:rgba(255,255,255,0.85);font-size:11px;padding:12px;">' +
                    '<div style="font-weight:700;letter-spacing:0.8px;margin-bottom:4px;">' + escHtml(psPack.heroTitle || 'KEY VISUAL ARTWORK') + '</div>' +
                    '<div style="font-size:10px;color:rgba(255,255,255,0.65);">' + escHtml(psPack.footerLeft) + ' • ' + escHtml(psPack.footerRight) + '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ps-panels">' +
          '<div class="ps-panel-title"><span>Color &amp; Swatches</span><span>≡</span></div>' +
          '<div class="ps-color-picker-wrap"><div class="ps-color-spectrum"></div><div class="ps-hue-bar"></div><div class="ps-mini-swatches">' + swatchHtml + '</div></div>' +
          '<div class="ps-panel-title"><span>Layers</span><span>' + (groups.length) + ' Groups</span></div>' +
          '<div class="ps-layer-controls">' +
            '<select id="ps-blend-select" style="background:#2b2b2b;color:#e5e5e5;border:1px solid #444;font-size:11px;padding:2px 4px;flex:1;">' +
              '<option value="normal"' + (st.overlay === 'normal' ? ' selected' : '') + '>Normal</option>' +
              '<option value="desaturate"' + (st.overlay === 'desaturate' ? ' selected' : '') + '>Desaturate</option>' +
              '<option value="checker"' + (st.overlay === 'checker' ? ' selected' : '') + '>Pixel Grid</option>' +
              '<option value="spreadsheet"' + (st.overlay === 'spreadsheet' ? ' selected' : '') + '>Guide Grid</option>' +
            '</select>' +
            '<span style="font-size:10.5px;color:#cbd5e1;">Opacity:</span>' +
            '<input type="range" id="ps-opacity-slider" min="5" max="100" value="' + st.opacity + '" style="width:74px;"/>' +
            '<span id="ps-opacity-val" style="font-size:10.5px;color:#e5e5e5;min-width:30px;">' + st.opacity + '%</span>' +
          '</div>' +
          '<div id="ps-layers-list" style="flex:1;overflow:auto;"></div>' +
        '</div>' +
      '</div>' +
      '<div class="ps-statusbar">' +
        '<div style="display:flex;align-items:center;gap:12px;"><span>66.7%</span><span>Doc: 24.8M / 92.4M</span><span>1920 × 1080 px (300 ppi)</span></div>' +
        '<div id="ps-status-right" style="display:flex;align-items:center;gap:8px;"></div>' +
      '</div>';

    var stageEl = document.getElementById('ps-canvas-stage');
    var layersListEl = document.getElementById('ps-layers-list');
    var opSlider = document.getElementById('ps-opacity-slider');
    var opVal = document.getElementById('ps-opacity-val');
    var blendSel = document.getElementById('ps-blend-select');
    var statusRight = document.getElementById('ps-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOpacitySlider: true, hideOverlaySelect: true }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('ps-home-logo'));
    api.bindTouchBoss(document.getElementById('ps-doc-tab-title'));

    function syncArtboardVisibility() {
      var lLogo = document.getElementById('ps-layer-logo');
      var lText = document.getElementById('ps-layer-text');
      var lShapes = document.getElementById('ps-layer-shapes');
      var lMockup = document.getElementById('ps-layer-mockup');
      if (lLogo) lLogo.style.opacity = layerVis.logo === false ? '0' : '1';
      if (lText) lText.style.opacity = layerVis.text === false ? '0' : '1';
      if (lShapes) lShapes.style.opacity = layerVis.shapes === false ? '0' : '1';
      if (lMockup) lMockup.style.opacity = layerVis.mockup === false ? '0.15' : '1';
    }

    function renderLayersPanel() {
      var curState = api.getState();
      var html = '';
      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        var exp = grp.expanded !== false;
        html +=
          '<div class="ps-group-row" data-group-idx="' + g + '">' +
            '<span class="ps-group-toggle">' + api.icon(exp ? 'chevronDown' : 'chevronRight', 12, '#cbd5e1') + '</span>' +
            '<span class="ps-folder-ico">' + api.icon(exp ? 'folderOpen' : 'folder', 13, '#fbbf24') + '</span>' +
            '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(grp.name) + '</span>' +
          '</div>';
        html += '<div class="ps-group-children' + (exp ? '' : ' collapsed') + '" data-group-body="' + g + '">';
        var ch = grp.children || [];
        for (var c = 0; c < ch.length; c++) {
          var item = ch[c];
          var isVid = !!item.isVideoLayer;
          var isVisible = isVid ? !curState.bossHidden : (layerVis[item.id] !== false);
          html +=
            '<div class="ps-layer-row ps-layer-child' + (isVid ? ' active' : '') + '" data-layer-id="' + escHtml(item.id) + '" data-is-video="' + (isVid ? '1' : '0') + '">' +
              '<button class="ps-eye-btn" id="' + (isVid ? 'ps-video-eye' : '') + '" data-eye-layer="' + escHtml(item.id) + '" data-eye-video="' + (isVid ? '1' : '0') + '">' +
                api.icon(isVisible ? 'eye' : 'eyeOff', 13, isVisible ? '#e5e7eb' : '#6b7280') +
              '</button>' +
              '<span class="ps-thumb" style="background:' + escHtml(item.color || '#475569') + ';"></span>' +
              '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;">' + escHtml(item.name) + '</span>' +
            '</div>';
        }
        html += '</div>';
      }
      layersListEl.innerHTML = html;

      var grpRows = layersListEl.querySelectorAll('.ps-group-row[data-group-idx]');
      for (var gr = 0; gr < grpRows.length; gr++) {
        grpRows[gr].addEventListener('click', function () {
          var gi = parseInt(this.getAttribute('data-group-idx'), 10);
          groups[gi].expanded = !(groups[gi].expanded !== false);
          renderLayersPanel();
        });
      }

      var eyeBtns = layersListEl.querySelectorAll('.ps-eye-btn');
      for (var eb = 0; eb < eyeBtns.length; eb++) {
        eyeBtns[eb].addEventListener('click', function (e) {
          e.stopPropagation();
          if (this.getAttribute('data-eye-video') === '1') {
            api.toggleBossKey();
          } else {
            var lid = this.getAttribute('data-eye-layer');
            layerVis[lid] = (layerVis[lid] === false);
            syncArtboardVisibility();
            renderLayersPanel();
          }
        });
      }
    }

    if (opSlider) {
      opSlider.addEventListener('input', function () {
        var v = parseInt(opSlider.value, 10) || 65;
        api.setOpacity(v);
        if (opVal) opVal.textContent = v + '%';
      });
    }
    if (blendSel) {
      blendSel.addEventListener('change', function () {
        api.setOverlay(blendSel.value);
      });
    }

    var toolBtns = rootEl.querySelectorAll('.ps-tool-btn');
    for (var tb = 0; tb < toolBtns.length; tb++) {
      toolBtns[tb].addEventListener('click', function () {
        for (var k = 0; k < toolBtns.length; k++) toolBtns[k].classList.remove('active');
        this.classList.add('active');
        var lbl = document.getElementById('ps-active-tool-txt');
        if (lbl) lbl.textContent = this.getAttribute('title') || 'Move (V)';
      });
    }

    document.getElementById('ps-add-slot-btn').addEventListener('click', function () { api.startDrawRegion(); });

    renderLayersPanel();
    syncArtboardVisibility();
    api.syncSlots();

    return {
      customSlotHost: stageEl,
      dragBarTitle: 'Layer Photoshop (Canvas)',
      createCustomSlot: function () { return null; },
      onStateChange: function (s) {
        var dt = document.getElementById('ps-doc-tab-title');
        if (dt) dt.textContent = api.getFilename() + ' @ 66.7% (RGB/8) ×';
        if (opSlider && document.activeElement !== opSlider) opSlider.value = String(s.opacity);
        if (opVal) opVal.textContent = s.opacity + '%';
        if (blendSel && document.activeElement !== blendSel) blendSel.value = s.overlay;
        renderLayersPanel();
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('photoshop', {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    themeTone: 'dark',
    defaultBg: '#282828',
    mount: mount
  });
})(window);
