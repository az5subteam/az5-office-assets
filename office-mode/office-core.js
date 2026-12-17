(function (global) {
  'use strict';

  var STORAGE_KEY = 'az5_office_mode_v1';
  var DEFAULT_SHORTCUTS = {
    boss: 'Alt+Q',
    opacityUp: 'Alt+ArrowUp',
    opacityDown: 'Alt+ArrowDown',
    switchApp: 'Alt+W',
    settings: 'Alt+S'
  };

  var OVERLAY_OPTIONS = [
    { id: 'none', label: 'Bình thường (Gốc)' },
    { id: 'grayscale', label: 'Đen trắng / Giảm bão hòa' },
    { id: 'grid', label: 'Lưới bảng tính (Excel/Sheets)' },
    { id: 'blueprint', label: 'Lưới kỹ thuật / Blueprint (CAD)' },
    { id: 'checker', label: 'Lưới Pixel / Checkerboard (PS)' }
  ];

  var skins = {};
  var loadedSkinScripts = {};
  var randomNameCache = {};
  var activeSkinInstance = null;
  var rootEl = null;
  var modalEl = null;
  var videoBoxEl = null;
  var videoHostEl = null;
  var overlayEl = null;
  var dragTitleEl = null;
  var focusCatcherEl = null;
  var recordingAction = null;
  var originalTitle = document.title || 'AZ5 Player';

  function getBridge() {
    return global.__AZ5_OFFICE_BRIDGE__ || {};
  }

  function getAssetBase() {
    var b = getBridge();
    if (b.assetBase) {
      return b.assetBase.endsWith('/') ? b.assetBase : (b.assetBase + '/');
    }
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].src || '';
      var idx = src.indexOf('office-core.js');
      if (idx !== -1) return src.slice(0, idx);
    }
    return './';
  }

  function loadState() {
    var def = {
      enabled: false,
      app: 'excel',
      opacity: 85,
      overlay: 'grid',
      customFilenames: {},
      shortcuts: Object.assign({}, DEFAULT_SHORTCUTS),
      boxRects: {}
    };
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      def.enabled = Boolean(parsed.enabled);
      if (parsed.app && global.AZ5OfficePresets && global.AZ5OfficePresets.APPS_MAP[parsed.app]) {
        def.app = parsed.app;
      }
      if (typeof parsed.opacity === 'number' && !isNaN(parsed.opacity)) {
        def.opacity = Math.max(10, Math.min(100, Math.round(parsed.opacity)));
      }
      if (typeof parsed.overlay === 'string') {
        def.overlay = parsed.overlay;
      }
      if (parsed.customFilenames && typeof parsed.customFilenames === 'object') {
        def.customFilenames = parsed.customFilenames;
      }
      if (parsed.shortcuts && typeof parsed.shortcuts === 'object') {
        def.shortcuts = Object.assign({}, DEFAULT_SHORTCUTS, parsed.shortcuts);
      }
      if (parsed.boxRects && typeof parsed.boxRects === 'object') {
        def.boxRects = parsed.boxRects;
      }
    } catch (e) {}
    return def;
  }

  var state = loadState();
  state.bossHidden = false;

  function saveState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        enabled: state.enabled,
        app: state.app,
        opacity: state.opacity,
        overlay: state.overlay,
        customFilenames: state.customFilenames,
        shortcuts: state.shortcuts,
        boxRects: state.boxRects
      }));
    } catch (e) {}
  }

  function getFilename(appId) {
    var id = appId || state.app;
    var custom = state.customFilenames && state.customFilenames[id];
    if (custom && String(custom).trim()) {
      return String(custom).trim();
    }
    if (!randomNameCache[id]) {
      randomNameCache[id] = global.AZ5OfficePresets
        ? global.AZ5OfficePresets.getRandomFilename(id)
        : 'Bao_cao_cong_viec.xlsx';
    }
    return randomNameCache[id];
  }

  function rerollRandomFilename(appId) {
    var id = appId || state.app;
    if (global.AZ5OfficePresets) {
      randomNameCache[id] = global.AZ5OfficePresets.getRandomFilename(id);
    }
  }

  function formatComboFromEvent(e) {
    var parts = [];
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (e.metaKey) parts.push('Meta');

    var key = e.key || '';
    if (key === 'Control' || key === 'Alt' || key === 'Shift' || key === 'Meta') {
      return '';
    }
    if (key === ' ') key = 'Space';
    else if (key.length === 1) key = key.toUpperCase();
    parts.push(key);
    return parts.join('+');
  }

  function normalizeCombo(str) {
    if (!str) return '';
    return String(str).trim().toLowerCase();
  }

  function syncElectronDisguise() {
    var appMeta = global.AZ5OfficePresets ? global.AZ5OfficePresets.getApp(state.app) : { id: state.app, windowSuffix: '' };
    var title = state.enabled ? (getFilename(state.app) + (appMeta.windowSuffix || '')) : originalTitle;
    document.title = title;

    if (global.az5Electron && typeof global.az5Electron.setDisguise === 'function') {
      try {
        global.az5Electron.setDisguise({
          active: Boolean(state.enabled),
          appId: state.app,
          title: title
        });
      } catch (e) {}
    }
  }

  function syncElectronShortcuts() {
    if (global.az5Electron && typeof global.az5Electron.syncShortcuts === 'function') {
      try {
        global.az5Electron.syncShortcuts({
          active: Boolean(state.enabled),
          shortcuts: state.shortcuts
        });
      } catch (e) {}
    }
  }

  function setAudioMutedSafe(muted) {
    if (global.az5Electron && typeof global.az5Electron.setMuted === 'function') {
      try { global.az5Electron.setMuted(Boolean(muted)); } catch (e) {}
    }
    // Best-effort VK Video js_api pause/mute when hidden on Web
    try {
      var iframe = document.getElementById('pl');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(JSON.stringify({ method: muted ? 'pause' : 'play' }), '*');
      }
    } catch (e) {}
  }

  function ensureRoot() {
    if (rootEl) return;
    rootEl = document.createElement('div');
    rootEl.id = 'az5-office-root';
    document.body.appendChild(rootEl);

    focusCatcherEl = document.createElement('button');
    focusCatcherEl.type = 'button';
    focusCatcherEl.setAttribute('aria-hidden', 'true');
    focusCatcherEl.tabIndex = -1;
    focusCatcherEl.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
    document.body.appendChild(focusCatcherEl);

    ensureModal();
  }

  function createVideoBox(dragBarTitle, darkBox) {
    var box = document.createElement('div');
    box.className = 'az5-om-video-box' + (darkBox ? ' az5-om-dark-box' : '');
    box.setAttribute('data-overlay', state.overlay || 'none');
    box.style.setProperty('--az5-om-opacity', String((state.opacity || 85) / 100));

    var bar = document.createElement('div');
    bar.className = 'az5-om-drag-bar';
    bar.title = 'Kéo để di chuyển khung | Nhấn đúp để ẩn nhanh';

    dragTitleEl = document.createElement('span');
    dragTitleEl.className = 'az5-om-drag-bar-title';
    dragTitleEl.textContent = dragBarTitle || 'Biểu đồ phân tích';

    var actions = document.createElement('div');
    actions.className = 'az5-om-drag-bar-actions';

    var hideBtn = document.createElement('button');
    hideBtn.type = 'button';
    hideBtn.className = 'az5-om-mini-btn';
    hideBtn.title = 'Ẩn khung (Boss Key)';
    hideBtn.textContent = '—';
    hideBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleBossKey(true);
    });
    actions.appendChild(hideBtn);

    bar.appendChild(dragTitleEl);
    bar.appendChild(actions);

    var host = document.createElement('div');
    host.className = 'az5-om-video-host';

    var ov = document.createElement('div');
    ov.className = 'az5-om-overlay';

    var resizeHandle = document.createElement('div');
    resizeHandle.className = 'az5-om-resize-handle';
    resizeHandle.title = 'Kéo để thay đổi kích thước';

    box.appendChild(bar);
    box.appendChild(host);
    box.appendChild(ov);
    box.appendChild(resizeHandle);

    videoBoxEl = box;
    videoHostEl = host;
    overlayEl = ov;

    // Focus recovery when mouse leaves video frame on PC Web
    box.addEventListener('mouseleave', function () {
      if (!state.enabled || state.bossHidden) return;
      try {
        window.focus();
        if (focusCatcherEl) focusCatcherEl.focus({ preventScroll: true });
      } catch (e) {}
    });

    // Double click drag bar = quick Boss Key
    bar.addEventListener('dblclick', function () {
      toggleBossKey();
    });

    setupDragAndResize(box, bar, resizeHandle);
    return box;
  }

  function applyBoxRect(slot) {
    if (!videoBoxEl || !slot) return;
    var sw = slot.clientWidth || window.innerWidth;
    var sh = slot.clientHeight || window.innerHeight;
    var saved = state.boxRects && state.boxRects[state.app];
    var isMobile = window.innerWidth <= 680;

    var minW = isMobile ? 210 : 280;
    var minH = isMobile ? 135 : 170;

    var w = saved && saved.w ? saved.w : (isMobile ? Math.min(sw - 16, 360) : Math.min(Math.round(sw * 0.56), 540));
    var h = saved && saved.h ? saved.h : Math.round(w * 9 / 16) + 22;

    w = Math.max(minW, Math.min(w, Math.max(minW, sw - 12)));
    h = Math.max(minH, Math.min(h, Math.max(minH, sh - 12)));

    var x = saved && typeof saved.x === 'number' ? saved.x : Math.max(8, sw - w - 16);
    var y = saved && typeof saved.y === 'number' ? saved.y : Math.max(8, Math.round((sh - h) / 2));

    x = Math.max(4, Math.min(x, Math.max(4, sw - w - 4)));
    y = Math.max(4, Math.min(y, Math.max(4, sh - h - 4)));

    videoBoxEl.style.left = x + 'px';
    videoBoxEl.style.top = y + 'px';
    videoBoxEl.style.width = w + 'px';
    videoBoxEl.style.height = h + 'px';
  }

  function setupDragAndResize(box, dragHandle, resizeHandle) {
    var mode = null;
    var startX = 0, startY = 0, startLeft = 0, startTop = 0, startW = 0, startH = 0;

    function onStart(kind, e) {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      mode = kind;
      var pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX;
      startY = pt.clientY;
      startLeft = box.offsetLeft;
      startTop = box.offsetTop;
      startW = box.offsetWidth;
      startH = box.offsetHeight;
      box.classList.add(kind === 'drag' ? 'dragging' : 'resizing');
      if (e.cancelable) e.preventDefault();
    }

    function onMove(e) {
      if (!mode) return;
      var pt = e.touches ? e.touches[0] : e;
      var dx = pt.clientX - startX;
      var dy = pt.clientY - startY;
      var parent = box.parentElement;
      var pw = parent ? parent.clientWidth : window.innerWidth;
      var ph = parent ? parent.clientHeight : window.innerHeight;
      var isMobile = window.innerWidth <= 680;
      var minW = isMobile ? 210 : 280;
      var minH = isMobile ? 135 : 170;

      if (mode === 'drag') {
        var nx = Math.max(4, Math.min(startLeft + dx, Math.max(4, pw - box.offsetWidth - 4)));
        var ny = Math.max(4, Math.min(startTop + dy, Math.max(4, ph - box.offsetHeight - 4)));
        box.style.left = nx + 'px';
        box.style.top = ny + 'px';
      } else if (mode === 'resize') {
        var nw = Math.max(minW, Math.min(startW + dx, pw - startLeft - 4));
        var nh = Math.max(minH, Math.min(startH + dy, ph - startTop - 4));
        box.style.width = nw + 'px';
        box.style.height = nh + 'px';
      }
    }

    function onEnd() {
      if (!mode) return;
      box.classList.remove('dragging', 'resizing');
      state.boxRects[state.app] = {
        x: box.offsetLeft,
        y: box.offsetTop,
        w: box.offsetWidth,
        h: box.offsetHeight
      };
      saveState();
      mode = null;
    }

    dragHandle.addEventListener('mousedown', function (e) { onStart('drag', e); });
    dragHandle.addEventListener('touchstart', function (e) { onStart('drag', e); }, { passive: false });
    resizeHandle.addEventListener('mousedown', function (e) { onStart('resize', e); });
    resizeHandle.addEventListener('touchstart', function (e) { onStart('resize', e); }, { passive: false });

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);
  }

  function reparentVideoIntoOffice() {
    var wrap = document.getElementById('wrap');
    if (wrap && videoHostEl && wrap.parentElement !== videoHostEl) {
      videoHostEl.appendChild(wrap);
    }
  }

  function restoreVideoToStage() {
    var wrap = document.getElementById('wrap');
    var stage = document.getElementById('stage');
    if (wrap && stage && wrap.parentElement !== stage) {
      stage.insertBefore(wrap, stage.firstChild);
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
  }

  function loadSkinScript(appId, cb) {
    if (skins[appId]) {
      cb(skins[appId]);
      return;
    }
    if (loadedSkinScripts[appId]) {
      setTimeout(function () { cb(skins[appId] || null); }, 100);
      return;
    }
    loadedSkinScripts[appId] = true;
    var s = document.createElement('script');
    s.src = getAssetBase() + 'skins/' + encodeURIComponent(appId) + '.js';
    s.onload = function () { cb(skins[appId] || null); };
    s.onerror = function () {
      loadedSkinScripts[appId] = false;
      cb(null);
    };
    document.head.appendChild(s);
  }

  function getAvailableAppIds() {
    if (!global.AZ5OfficePresets) return ['excel', 'misa', 'autocad', 'photoshop', 'word', 'powerpoint', 'canva', 'gdocs', 'gsheets', 'gforms'];
    var out = [];
    var apps = global.AZ5OfficePresets.APPS;
    for (var i = 0; i < apps.length; i++) {
      out.push(apps[i].id);
    }
    return out;
  }

  function buildSkinApi() {
    return {
      getState: function () { return state; },
      getFilename: function () { return getFilename(state.app); },
      setOpacity: setOpacity,
      setOverlay: setOverlay,
      toggleBossKey: toggleBossKey,
      openSettings: openSettings,
      exitOfficeMode: function () { setEnabled(false); },
      switchApp: switchApp,
      cycleApp: cycleApp,
      OVERLAY_OPTIONS: OVERLAY_OPTIONS,
      bindTouchBoss: function (el) {
        if (!el) return;
        var lastTap = 0;
        el.addEventListener('dblclick', function (e) {
          e.preventDefault();
          toggleBossKey();
        });
        el.addEventListener('touchend', function () {
          var now = Date.now();
          if (now - lastTap < 350) {
            toggleBossKey();
            lastTap = 0;
          } else {
            lastTap = now;
          }
        });
      },
      createStealthBar: function (opts) {
        var o = opts || {};
        var grp = document.createElement('div');
        grp.className = 'az5-stealth-group';

        if (!o.hideOverlaySelect) {
          var sel = document.createElement('select');
          sel.className = 'az5-stealth-select';
          sel.title = 'Lớp phủ hiển thị';
          for (var i = 0; i < OVERLAY_OPTIONS.length; i++) {
            var opt = document.createElement('option');
            opt.value = OVERLAY_OPTIONS[i].id;
            opt.textContent = OVERLAY_OPTIONS[i].label.split(' ')[0];
            if (state.overlay === OVERLAY_OPTIONS[i].id) opt.selected = true;
            sel.appendChild(opt);
          }
          sel.addEventListener('change', function () { setOverlay(sel.value); });
          grp.appendChild(sel);
        }

        if (!o.hideOpacitySlider) {
          var slider = document.createElement('input');
          slider.type = 'range';
          slider.min = '10';
          slider.max = '100';
          slider.step = '5';
          slider.value = String(state.opacity);
          slider.className = 'az5-stealth-slider';
          slider.title = 'Zoom / Độ mờ video';

          var pct = document.createElement('span');
          pct.className = 'az5-stealth-pct';
          pct.textContent = state.opacity + '%';

          slider.addEventListener('input', function () {
            setOpacity(Number(slider.value));
          });
          grp.appendChild(slider);
          grp.appendChild(pct);
        }

        var bossBtn = document.createElement('button');
        bossBtn.type = 'button';
        bossBtn.className = 'az5-stealth-btn az5-stealth-boss-btn';
        bossBtn.title = 'Ẩn/Hiện nhanh (' + state.shortcuts.boss + ')';
        bossBtn.textContent = o.bossLabel || (state.bossHidden ? '100%' : 'Layout');
        bossBtn.addEventListener('click', function () { toggleBossKey(); });
        grp.appendChild(bossBtn);

        var cfgBtn = document.createElement('button');
        cfgBtn.type = 'button';
        cfgBtn.className = 'az5-stealth-btn';
        cfgBtn.title = 'Cài đặt Chế độ văn phòng (' + state.shortcuts.settings + ')';
        cfgBtn.textContent = '⚙';
        cfgBtn.addEventListener('click', function () { openSettings(); });
        grp.appendChild(cfgBtn);

        return grp;
      }
    };
  }

  function notifySkinState() {
    if (videoBoxEl) {
      videoBoxEl.classList.toggle('boss-hidden', Boolean(state.bossHidden));
      videoBoxEl.setAttribute('data-overlay', state.overlay || 'none');
      videoBoxEl.style.setProperty('--az5-om-opacity', String((state.opacity || 85) / 100));
    }
    if (rootEl) {
      var sliders = rootEl.querySelectorAll('.az5-stealth-slider');
      for (var i = 0; i < sliders.length; i++) sliders[i].value = String(state.opacity);
      var pcts = rootEl.querySelectorAll('.az5-stealth-pct');
      for (var j = 0; j < pcts.length; j++) pcts[j].textContent = state.opacity + '%';
      var sels = rootEl.querySelectorAll('.az5-stealth-select');
      for (var k = 0; k < sels.length; k++) sels[k].value = state.overlay;
      var titles = rootEl.querySelectorAll('[data-az5-filename]');
      var fn = getFilename(state.app);
      for (var t = 0; t < titles.length; t++) titles[t].textContent = fn;
    }
    if (activeSkinInstance && typeof activeSkinInstance.onStateChange === 'function') {
      try { activeSkinInstance.onStateChange(state); } catch (e) {}
    }
    syncElectronDisguise();
  }

  function mountCurrentSkin() {
    ensureRoot();
    var targetApp = state.app;
    loadSkinScript(targetApp, function (skinDef) {
      if (!skinDef) {
        if (targetApp !== 'excel') {
          state.app = 'excel';
          saveState();
          mountCurrentSkin();
        }
        return;
      }

      if (activeSkinInstance && typeof activeSkinInstance.unmount === 'function') {
        try { activeSkinInstance.unmount(); } catch (e) {}
      }
      restoreVideoToStage();
      rootEl.innerHTML = '';

      var api = buildSkinApi();
      activeSkinInstance = skinDef.mount(rootEl, api) || {};
      var slot = activeSkinInstance.videoSlot || rootEl;

      createVideoBox(activeSkinInstance.dragBarTitle, Boolean(activeSkinInstance.darkBox));
      slot.appendChild(videoBoxEl);
      reparentVideoIntoOffice();
      applyBoxRect(slot);
      notifySkinState();
    });
  }

  function setEnabled(on) {
    state.enabled = Boolean(on);
    if (!state.enabled) {
      state.bossHidden = false;
      setAudioMutedSafe(false);
    }
    saveState();
    ensureRoot();

    document.body.classList.toggle('az5-office-on', state.enabled);
    rootEl.classList.toggle('active', state.enabled);

    if (state.enabled) {
      mountCurrentSkin();
    } else {
      restoreVideoToStage();
      if (activeSkinInstance && typeof activeSkinInstance.unmount === 'function') {
        try { activeSkinInstance.unmount(); } catch (e) {}
      }
      activeSkinInstance = null;
      rootEl.innerHTML = '';
      syncElectronDisguise();
    }
    syncElectronShortcuts();
  }

  function toggleBossKey(forceState) {
    if (!state.enabled) return;
    state.bossHidden = typeof forceState === 'boolean' ? forceState : !state.bossHidden;
    setAudioMutedSafe(state.bossHidden);
    notifySkinState();
  }

  function setOpacity(val) {
    var num = Math.max(10, Math.min(100, Math.round(Number(val) || 85)));
    state.opacity = num;
    saveState();
    notifySkinState();
  }

  function stepOpacity(delta) {
    setOpacity((state.opacity || 85) + delta);
  }

  function setOverlay(mode) {
    state.overlay = mode || 'none';
    saveState();
    notifySkinState();
  }

  function switchApp(appId, applyDefaultOverlay) {
    if (!global.AZ5OfficePresets || !global.AZ5OfficePresets.APPS_MAP[appId]) return;
    var meta = global.AZ5OfficePresets.APPS_MAP[appId];
    state.app = appId;
    if (applyDefaultOverlay && meta.defaultOverlay) {
      state.overlay = meta.defaultOverlay;
    }
    saveState();
    if (state.enabled) {
      mountCurrentSkin();
    } else {
      syncElectronDisguise();
    }
    renderModalContent();
  }

  function cycleApp() {
    var avail = getAvailableAppIds();
    if (avail.length <= 1) return;
    var idx = avail.indexOf(state.app);
    var next = avail[(idx + 1) % avail.length];
    switchApp(next, true);
  }

  function executeAction(action) {
    if (!state.enabled) return;
    if (action === 'boss') toggleBossKey();
    else if (action === 'opacityUp') stepOpacity(10);
    else if (action === 'opacityDown') stepOpacity(-10);
    else if (action === 'switchApp') cycleApp();
    else if (action === 'settings') {
      if (modalEl && modalEl.classList.contains('open')) closeSettings();
      else openSettings();
    }
  }

  /* ========================================================================
     SETTINGS MODAL
     ======================================================================== */

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement('div');
    modalEl.id = 'az5-om-modal-backdrop';
    modalEl.innerHTML =
      '<div class="az5-om-modal" role="dialog" aria-modal="true">' +
        '<div class="az5-om-modal-head">' +
          '<h3>Cài đặt Chế độ Văn phòng (AZ5 Office Mode)</h3>' +
          '<button type="button" class="az5-om-modal-close" id="az5-om-close-btn">✕</button>' +
        '</div>' +
        '<div class="az5-om-modal-tabs">' +
          '<button type="button" class="az5-om-tab-btn active" data-tab="apps">Ứng dụng & Hiển thị</button>' +
          '<button type="button" class="az5-om-tab-btn" data-tab="filenames">Tên file giả</button>' +
          '<button type="button" class="az5-om-tab-btn" data-tab="shortcuts">Phím tắt & Boss Key</button>' +
        '</div>' +
        '<div class="az5-om-modal-body">' +
          '<div class="az5-om-section active" data-sec="apps" id="az5-om-sec-apps"></div>' +
          '<div class="az5-om-section" data-sec="filenames" id="az5-om-sec-filenames"></div>' +
          '<div class="az5-om-section" data-sec="shortcuts" id="az5-om-sec-shortcuts"></div>' +
        '</div>' +
        '<div class="az5-om-modal-foot">' +
          '<button type="button" class="az5-om-btn-danger" id="az5-om-exit-btn">Thoát Chế độ văn phòng</button>' +
          '<div class="az5-om-row">' +
            '<button type="button" class="az5-om-btn-secondary" id="az5-om-reset-box">Đặt lại khung video</button>' +
            '<button type="button" class="az5-om-btn-primary" id="az5-om-done-btn">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeSettings();
    });
    modalEl.querySelector('#az5-om-close-btn').addEventListener('click', closeSettings);
    modalEl.querySelector('#az5-om-done-btn').addEventListener('click', closeSettings);
    modalEl.querySelector('#az5-om-exit-btn').addEventListener('click', function () {
      closeSettings();
      setEnabled(false);
    });
    modalEl.querySelector('#az5-om-reset-box').addEventListener('click', function () {
      delete state.boxRects[state.app];
      saveState();
      if (activeSkinInstance && activeSkinInstance.videoSlot) {
        applyBoxRect(activeSkinInstance.videoSlot);
      }
    });

    var tabBtns = modalEl.querySelectorAll('.az5-om-tab-btn');
    for (var i = 0; i < tabBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var t = btn.getAttribute('data-tab');
          var allBtns = modalEl.querySelectorAll('.az5-om-tab-btn');
          var allSecs = modalEl.querySelectorAll('.az5-om-section');
          for (var j = 0; j < allBtns.length; j++) allBtns[j].classList.toggle('active', allBtns[j] === btn);
          for (var k = 0; k < allSecs.length; k++) allSecs[k].classList.toggle('active', allSecs[k].getAttribute('data-sec') === t);
        });
      })(tabBtns[i]);
    }
  }

  function renderModalContent() {
    if (!modalEl || !global.AZ5OfficePresets) return;

    // 1. Apps & Display
    var secApps = modalEl.querySelector('#az5-om-sec-apps');
    secApps.innerHTML = '';

    var grid = document.createElement('div');
    grid.className = 'az5-om-app-grid';
    var apps = global.AZ5OfficePresets.APPS;
    for (var i = 0; i < apps.length; i++) {
      (function (a) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'az5-om-app-card' + (state.app === a.id ? ' active' : '');
        card.innerHTML =
          '<span class="az5-om-app-badge" style="background:' + a.accent + '">' + a.badge + '</span>' +
          '<span><strong style="display:block;font-size:12.5px">' + a.shortName + '</strong>' +
          '<small style="color:#64748b;font-size:11px">Sẵn sàng</small></span>';
        card.addEventListener('click', function () { switchApp(a.id, true); });
        grid.appendChild(card);
      })(apps[i]);
    }
    secApps.appendChild(grid);

    var dispWrap = document.createElement('div');
    dispWrap.innerHTML =
      '<div class="az5-om-field">' +
        '<label>Độ mờ video (Opacity): <strong id="az5-m-op-val">' + state.opacity + '%</strong></label>' +
        '<input type="range" id="az5-m-op-range" min="10" max="100" step="5" value="' + state.opacity + '" style="width:100%">' +
      '</div>' +
      '<div class="az5-om-field">' +
        '<label>Lớp phủ hòa trộn (Overlay / Blend Mode)</label>' +
        '<select class="az5-om-select-lg" id="az5-m-ov-sel" style="width:100%"></select>' +
      '</div>';
    secApps.appendChild(dispWrap);

    var opRange = dispWrap.querySelector('#az5-m-op-range');
    var opVal = dispWrap.querySelector('#az5-m-op-val');
    opRange.addEventListener('input', function () {
      opVal.textContent = opRange.value + '%';
      setOpacity(Number(opRange.value));
    });

    var ovSel = dispWrap.querySelector('#az5-m-ov-sel');
    for (var o = 0; o < OVERLAY_OPTIONS.length; o++) {
      var opt = document.createElement('option');
      opt.value = OVERLAY_OPTIONS[o].id;
      opt.textContent = OVERLAY_OPTIONS[o].label;
      if (state.overlay === OVERLAY_OPTIONS[o].id) opt.selected = true;
      ovSel.appendChild(opt);
    }
    ovSel.addEventListener('change', function () { setOverlay(ovSel.value); });

    // 2. Custom Filenames
    var secFn = modalEl.querySelector('#az5-om-sec-filenames');
    secFn.innerHTML = '<p class="az5-om-hint" style="margin-top:0;margin-bottom:12px">Để trống để hệ thống tự random từ kho 10 tên file công sở Việt Nam cho từng ứng dụng. Lưu tức thì vào localStorage.</p>';
    for (var f = 0; f < apps.length; f++) {
      (function (a) {
        var field = document.createElement('div');
        field.className = 'az5-om-field';
        var curCustom = (state.customFilenames && state.customFilenames[a.id]) || '';
        var sample = getFilename(a.id);
        field.innerHTML =
          '<label>' + a.name + '</label>' +
          '<div class="az5-om-row">' +
            '<input type="text" class="az5-om-input" placeholder="Mặc định random: ' + sample + '" value="' + curCustom.replace(/"/g, '&quot;') + '">' +
            '<button type="button" class="az5-om-btn-secondary">🎲 Random</button>' +
          '</div>';
        var inp = field.querySelector('input');
        var rndBtn = field.querySelector('button');
        inp.addEventListener('input', function () {
          state.customFilenames[a.id] = inp.value;
          saveState();
          notifySkinState();
        });
        rndBtn.addEventListener('click', function () {
          state.customFilenames[a.id] = '';
          inp.value = '';
          rerollRandomFilename(a.id);
          inp.placeholder = 'Mặc định random: ' + getFilename(a.id);
          saveState();
          notifySkinState();
        });
        secFn.appendChild(field);
      })(apps[f]);
    }

    // 3. Shortcuts
    var secSc = modalEl.querySelector('#az5-om-sec-shortcuts');
    secSc.innerHTML = '<p class="az5-om-hint" style="margin-top:0;margin-bottom:12px">Bấm vào ô phím tắt rồi nhấn tổ hợp phím mới (VD: Alt+Q, Shift+Space, F2). Trên Electron AZ5 Player, phím tắt ăn 100% kể cả khi đang click trong iframe video.</p>';
    var items = [
      { key: 'boss', label: 'Boss Key — Ẩn/hiện khung video tức thì' },
      { key: 'opacityUp', label: 'Tăng độ mờ nhanh (+10%)' },
      { key: 'opacityDown', label: 'Giảm độ mờ nhanh (-10%)' },
      { key: 'switchApp', label: 'Đổi nhanh sang app văn phòng khác' },
      { key: 'settings', label: 'Mở/Đóng bảng cài đặt' }
    ];
    for (var s = 0; s < items.length; s++) {
      (function (item) {
        var row = document.createElement('div');
        row.className = 'az5-om-field';
        row.innerHTML =
          '<label>' + item.label + '</label>' +
          '<div class="az5-om-row">' +
            '<button type="button" class="az5-om-key-btn" data-action="' + item.key + '">' + (state.shortcuts[item.key] || '') + '</button>' +
          '</div>';
        var btn = row.querySelector('button');
        btn.addEventListener('click', function () {
          recordingAction = item.key;
          var all = secSc.querySelectorAll('.az5-om-key-btn');
          for (var x = 0; x < all.length; x++) all[x].classList.remove('recording');
          btn.classList.add('recording');
          btn.textContent = 'Nhấn tổ hợp phím...';
        });
        secSc.appendChild(row);
      })(items[s]);
    }
  }

  function openSettings() {
    ensureModal();
    recordingAction = null;
    renderModalContent();
    modalEl.classList.add('open');
  }

  function closeSettings() {
    recordingAction = null;
    if (modalEl) modalEl.classList.remove('open');
  }

  /* ========================================================================
     GLOBAL KEYBOARD & ELECTRON IPC LISTENERS
     ======================================================================== */

  document.addEventListener('keydown', function (e) {
    if (recordingAction) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        recordingAction = null;
        renderModalContent();
        return;
      }
      var combo = formatComboFromEvent(e);
      if (!combo) return;
      state.shortcuts[recordingAction] = combo;
      recordingAction = null;
      saveState();
      syncElectronShortcuts();
      renderModalContent();
      return;
    }

    if (!state.enabled) return;

    // Avoid firing single-key shortcuts while user is typing in Excel cell / AutoCAD command line
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    var isEditing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);
    var comboPressed = formatComboFromEvent(e);
    if (!comboPressed) return;
    var norm = normalizeCombo(comboPressed);

    var actions = Object.keys(state.shortcuts);
    for (var i = 0; i < actions.length; i++) {
      var act = actions[i];
      if (normalizeCombo(state.shortcuts[act]) === norm) {
        var hasModifier = e.altKey || e.ctrlKey || e.metaKey || (e.key && e.key.length >= 2 && e.key.charAt(0) === 'F');
        if (isEditing && !hasModifier) return;
        e.preventDefault();
        e.stopPropagation();
        executeAction(act);
        return;
      }
    }
  }, true);

  window.addEventListener('resize', function () {
    if (state.enabled && activeSkinInstance && activeSkinInstance.videoSlot) {
      applyBoxRect(activeSkinInstance.videoSlot);
    }
  });

  if (global.az5Electron && typeof global.az5Electron.onShortcutAction === 'function') {
    global.az5Electron.onShortcutAction(function (action) {
      executeAction(action);
    });
  }

  /* ========================================================================
     PUBLIC API & AUTO-INIT
     ======================================================================== */

  global.AZ5Office = {
    registerSkin: function (id, def) {
      skins[id] = def;
    },
    enable: function () { setEnabled(true); },
    disable: function () { setEnabled(false); },
    toggle: function () { setEnabled(!state.enabled); },
    toggleBossKey: toggleBossKey,
    openSettings: openSettings,
    switchApp: switchApp,
    getState: function () { return state; }
  };

  function init() {
    ensureRoot();
    var params = new URLSearchParams(window.location.search || '');
    var modeParam = params.get('mode');
    var appParam = params.get('app');
    if (appParam && global.AZ5OfficePresets && global.AZ5OfficePresets.APPS_MAP[appParam]) {
      state.app = appParam;
    }
    if (modeParam === 'office') {
      setEnabled(true);
    } else if (state.enabled) {
      setEnabled(true);
    } else {
      syncElectronShortcuts();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
