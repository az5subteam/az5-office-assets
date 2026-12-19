(function (global) {
  'use strict';

  var STORAGE_KEY = 'az5_office_mode_v4';
  var LEGACY_KEYS = ['az5_office_mode_v3', 'az5_office_mode_v2', 'az5_office_mode_v1'];
  var DEFAULT_SHORTCUTS = {
    boss: 'Alt+Q',
    opacityUp: 'Alt+ArrowUp',
    opacityDown: 'Alt+ArrowDown',
    switchApp: 'Alt+W',
    settings: 'Alt+S'
  };

  var OVERLAY_OPTIONS = [
    { id: 'normal', label: 'Hòa nền chuẩn' },
    { id: 'grayscale', label: 'Đen trắng / Tài liệu' },
    { id: 'softblend', label: 'Hòa trộn nền sáng' },
    { id: 'grid', label: 'Lưới bảng tính (Excel/Sheets)' },
    { id: 'blueprint', label: 'Lưới kỹ thuật / Blueprint (CAD)' },
    { id: 'checker', label: 'Lưới Pixel / Checkerboard (PS)' }
  ];

  var skins = {};
  var loadedSkinScripts = {};
  var contentPacks = {};
  var loadingPacks = {};
  var pendingPackCallbacks = {};
  var randomNameCache = {};
  var activeSkinInstance = null;
  var rootEl = null;
  var modalEl = null;
  var chromeEl = null;
  var toneVeilEl = null;
  var overlayEl = null;
  var dragTitleEl = null;
  var delSlotBtnEl = null;
  var drawLayerEl = null;
  var snapBadgeEl = null;
  var toastEl = null;
  var toastTimer = 0;
  var focusCatcherEl = null;
  var recordingAction = null;
  var activeSlotEl = null;
  var activeSlotId = '';
  var slotObserver = null;
  var syncRafId = 0;
  var originalTitle = document.title || 'AZ5 Player';
  var originalFaviconHref = null;
  var faviconLinkEl = null;
  var isDrawingRegion = false;

  function ico(name, size, color) {
    if (global.AZ5Icons && typeof global.AZ5Icons.svg === 'function') {
      return global.AZ5Icons.svg(name, size || 14, color);
    }
    return '';
  }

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

  function getFallbackBase() {
    var b = getBridge();
    if (b.fallbackBase) {
      return b.fallbackBase.endsWith('/') ? b.fallbackBase : (b.fallbackBase + '/');
    }
    return getAssetBase();
  }

  function isValidIndustryId(id) {
    return Boolean(id && global.AZ5OfficePresets && global.AZ5OfficePresets.INDUSTRIES_MAP && global.AZ5OfficePresets.INDUSTRIES_MAP[id]);
  }

  function resolveActiveIndustryId(pref) {
    var presets = global.AZ5OfficePresets;
    if (pref === 'random') {
      return (presets && typeof presets.getRandomIndustryId === 'function') ? presets.getRandomIndustryId() : 'accounting';
    }
    return isValidIndustryId(pref) ? pref : 'accounting';
  }

  function loadState() {
    var def = {
      enabled: false,
      app: 'excel',
      industry: 'accounting',
      opacity: 82,
      saturation: 100,
      toneMode: 'auto',
      overlay: 'normal',
      customFilenames: {},
      shortcuts: Object.assign({}, DEFAULT_SHORTCUTS),
      boxRects: {},
      slotPrefs: {},
      deletedDefaultSlots: {},
      customSlots: {}
    };
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (var k = 0; k < LEGACY_KEYS.length; k++) {
          raw = global.localStorage.getItem(LEGACY_KEYS[k]);
          if (raw) break;
        }
      }
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      def.enabled = Boolean(parsed.enabled);
      if (parsed.app && global.AZ5OfficePresets && global.AZ5OfficePresets.APPS_MAP[parsed.app]) {
        def.app = parsed.app;
      }
      if (parsed.industry === 'random' || isValidIndustryId(parsed.industry)) {
        def.industry = parsed.industry;
      }
      if (typeof parsed.opacity === 'number' && !isNaN(parsed.opacity)) {
        def.opacity = Math.max(5, Math.min(100, Math.round(parsed.opacity)));
      }
      if (typeof parsed.saturation === 'number' && !isNaN(parsed.saturation)) {
        def.saturation = Math.max(0, Math.min(100, Math.round(parsed.saturation)));
      }
      if (parsed.toneMode === 'auto' || parsed.toneMode === 'light' || parsed.toneMode === 'dark') {
        def.toneMode = parsed.toneMode;
      }
      if (typeof parsed.overlay === 'string') {
        def.overlay = parsed.overlay === 'none' ? 'normal' : parsed.overlay;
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
      if (parsed.slotPrefs && typeof parsed.slotPrefs === 'object') {
        def.slotPrefs = parsed.slotPrefs;
      }
      if (parsed.deletedDefaultSlots && typeof parsed.deletedDefaultSlots === 'object') {
        def.deletedDefaultSlots = parsed.deletedDefaultSlots;
      }
      if (parsed.customSlots && typeof parsed.customSlots === 'object') {
        def.customSlots = parsed.customSlots;
      }
    } catch (e) {}
    return def;
  }

  var state = loadState();
  state.bossHidden = false;
  var activeIndustryId = resolveActiveIndustryId(state.industry);

  function saveState() {
    try {
      var json = JSON.stringify({
        enabled: state.enabled,
        app: state.app,
        industry: state.industry,
        opacity: state.opacity,
        saturation: state.saturation,
        toneMode: state.toneMode,
        overlay: state.overlay,
        customFilenames: state.customFilenames,
        shortcuts: state.shortcuts,
        boxRects: state.boxRects,
        slotPrefs: state.slotPrefs,
        deletedDefaultSlots: state.deletedDefaultSlots,
        customSlots: state.customSlots
      });
      global.localStorage.setItem(STORAGE_KEY, json);
      global.localStorage.setItem('az5_office_mode_v1', json);
    } catch (e) {}
  }

  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'az5-om-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toastEl) toastEl.classList.remove('show');
    }, 3000);
  }

  function pickPackFilename(id) {
    var pack = contentPacks[activeIndustryId];
    var list = pack && pack.filenames && pack.filenames[id];
    if (Array.isArray(list) && list.length) {
      return list[Math.floor(Math.random() * list.length)];
    }
    return global.AZ5OfficePresets
      ? global.AZ5OfficePresets.getRandomFilename(id)
      : 'Bao_cao_cong_viec.xlsx';
  }

  function getFilename(appId) {
    var id = appId || state.app;
    var custom = state.customFilenames && state.customFilenames[id];
    if (custom && String(custom).trim()) {
      return String(custom).trim();
    }
    var cacheKey = activeIndustryId + ':' + id;
    if (!randomNameCache[cacheKey]) {
      randomNameCache[cacheKey] = pickPackFilename(id);
    }
    return randomNameCache[cacheKey];
  }

  function rerollRandomFilename(appId) {
    var id = appId || state.app;
    var cacheKey = activeIndustryId + ':' + id;
    randomNameCache[cacheKey] = pickPackFilename(id);
  }

  function isDarkApp(appId) {
    var id = appId || state.app;
    if (global.AZ5OfficePresets && global.AZ5OfficePresets.APPS_MAP[id]) {
      return Boolean(global.AZ5OfficePresets.APPS_MAP[id].isDark);
    }
    return id === 'autocad' || id === 'photoshop';
  }

  function getEffectiveTone() {
    if (state.toneMode === 'light' || state.toneMode === 'dark') return state.toneMode;
    return isDarkApp(state.app) ? 'dark' : 'light';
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

  function ensureFaviconLink() {
    if (faviconLinkEl && document.head.contains(faviconLinkEl)) return faviconLinkEl;
    var existing = document.querySelector('link[rel="icon"], link[rel="shortcut icon"]');
    if (existing) {
      if (originalFaviconHref === null) originalFaviconHref = existing.getAttribute('href') || '';
      faviconLinkEl = existing;
    } else {
      if (originalFaviconHref === null) originalFaviconHref = '';
      faviconLinkEl = document.createElement('link');
      faviconLinkEl.rel = 'icon';
      document.head.appendChild(faviconLinkEl);
    }
    return faviconLinkEl;
  }

  function syncBrowserAndElectronDisguise() {
    var appMeta = global.AZ5OfficePresets ? global.AZ5OfficePresets.getApp(state.app) : { id: state.app, windowSuffix: '' };
    var title = state.enabled ? (getFilename(state.app) + (appMeta.windowSuffix || '')) : originalTitle;
    document.title = title;

    var linkEl = ensureFaviconLink();
    if (state.enabled && global.AZ5OfficePresets && typeof global.AZ5OfficePresets.getAppFaviconUrl === 'function') {
      linkEl.type = 'image/svg+xml';
      linkEl.href = global.AZ5OfficePresets.getAppFaviconUrl(state.app);
    } else if (originalFaviconHref) {
      linkEl.href = originalFaviconHref;
    } else {
      linkEl.removeAttribute('href');
    }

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
    try {
      var frameEl = document.getElementById('pl');
      if (frameEl && frameEl.contentWindow) {
        frameEl.contentWindow.postMessage(JSON.stringify({ method: muted ? 'pause' : 'play' }), '*');
      }
    } catch (e) {}
  }

  /* ========================================================================
     PERSISTENT DISPLAY SETUP
     ======================================================================== */

  function ensureRoot() {
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'az5-office-root';
      var stage = document.getElementById('stage');
      if (stage && stage.parentNode === document.body) {
        document.body.insertBefore(rootEl, stage);
      } else {
        document.body.appendChild(rootEl);
      }

      rootEl.addEventListener('scroll', function () {
        scheduleSyncRect();
      }, true);
    }

    if (!chromeEl) {
      createChrome();
    }

    if (!focusCatcherEl) {
      focusCatcherEl = document.createElement('button');
      focusCatcherEl.type = 'button';
      focusCatcherEl.setAttribute('aria-hidden', 'true');
      focusCatcherEl.tabIndex = -1;
      focusCatcherEl.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.appendChild(focusCatcherEl);
    }

    ensureModal();
  }

  function createChrome() {
    chromeEl = document.createElement('div');
    chromeEl.id = 'az5-om-chrome';
    chromeEl.setAttribute('data-overlay', state.overlay || 'normal');
    chromeEl.innerHTML =
      '<div class="az5-om-chrome-dragbar" title="Kéo để di chuyển khung | Nhấn đúp để ẩn nhanh">' +
        '<span class="az5-om-drag-bar-title">Khung nội dung</span>' +
        '<div class="az5-om-drag-bar-actions">' +
          '<button type="button" class="az5-om-mini-btn" id="az5-ch-snap" title="Chuyển sang vùng nhúng khác">' + ico('snap', 12) + '</button>' +
          '<button type="button" class="az5-om-mini-btn" id="az5-ch-draw" title="Vẽ khung vùng nhúng mới">' + ico('drawBox', 12) + '</button>' +
          '<button type="button" class="az5-om-mini-btn" id="az5-ch-del" title="Xóa vùng nhúng hiện tại (Delete)">' + ico('trash', 12) + '</button>' +
          '<button type="button" class="az5-om-mini-btn" id="az5-ch-boss" title="Ẩn khung nhanh">' + ico('hide', 12) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="az5-om-tone-veil"></div>' +
      '<div class="az5-om-chrome-overlay"></div>' +
      '<div class="az5-om-edge az5-om-edge-t" data-edge="drag"></div>' +
      '<div class="az5-om-edge az5-om-edge-b" data-edge="drag"></div>' +
      '<div class="az5-om-edge az5-om-edge-l" data-edge="drag"></div>' +
      '<div class="az5-om-edge az5-om-edge-r" data-edge="drag"></div>' +
      '<div class="az5-om-resize-handle" title="Kéo để thay đổi kích thước"></div>';

    document.body.appendChild(chromeEl);

    toneVeilEl = chromeEl.querySelector('.az5-om-tone-veil');
    overlayEl = chromeEl.querySelector('.az5-om-chrome-overlay');
    dragTitleEl = chromeEl.querySelector('.az5-om-drag-bar-title');
    delSlotBtnEl = chromeEl.querySelector('#az5-ch-del');

    var dragBar = chromeEl.querySelector('.az5-om-chrome-dragbar');
    var resizeHandle = chromeEl.querySelector('.az5-om-resize-handle');

    chromeEl.querySelector('#az5-ch-snap').addEventListener('click', function (e) {
      e.stopPropagation();
      cycleSlot();
    });
    chromeEl.querySelector('#az5-ch-draw').addEventListener('click', function (e) {
      e.stopPropagation();
      startDrawRegion();
    });
    delSlotBtnEl.addEventListener('click', function (e) {
      e.stopPropagation();
      deleteActiveSlot();
    });
    chromeEl.querySelector('#az5-ch-boss').addEventListener('click', function (e) {
      e.stopPropagation();
      toggleBossKey(true);
    });
    dragBar.addEventListener('dblclick', function () {
      toggleBossKey();
    });

    chromeEl.addEventListener('mouseenter', function () {
      chromeEl.classList.add('hovered');
    });
    chromeEl.addEventListener('mouseleave', function () {
      chromeEl.classList.remove('hovered');
      if (!state.enabled || state.bossHidden) return;
      try {
        window.focus();
        if (focusCatcherEl) focusCatcherEl.focus({ preventScroll: true });
      } catch (e) {}
    });

    var wrap = document.getElementById('wrap');
    if (wrap) {
      wrap.addEventListener('mouseenter', function () {
        if (chromeEl) chromeEl.classList.add('hovered');
      });
      wrap.addEventListener('mouseleave', function () {
        if (chromeEl) chromeEl.classList.remove('hovered');
        if (!state.enabled || state.bossHidden) return;
        try {
          window.focus();
          if (focusCatcherEl) focusCatcherEl.focus({ preventScroll: true });
        } catch (e) {}
      });
    }

    setupDragAndResize(dragBar, resizeHandle);
  }

  /* ========================================================================
     5%-100% OPACITY, SATURATION & LIGHT/DARK TONE BLEND + WATERMARK SYNC
     ======================================================================== */

  function computeWatermarkOpacity(videoPercent) {
    var v = Math.max(0.05, Math.min(1, (Number(videoPercent) || 82) / 100));
    return Math.min(0.9, Math.max(0.18, v * 0.72 + 0.16));
  }

  function applyWatermarkAndVideoBlend() {
    var wrap = document.getElementById('wrap');
    var pl = document.getElementById('pl');
    var wm = document.getElementById('wm');
    var effTone = getEffectiveTone();
    var dark = effTone === 'dark';
    var appMeta = global.AZ5OfficePresets ? global.AZ5OfficePresets.getApp(state.app) : { bgColor: '#ffffff' };

    var videoOp = Math.max(0.05, Math.min(1, (state.opacity || 82) / 100));
    var sat = Math.max(0, Math.min(1, (typeof state.saturation === 'number' ? state.saturation : 100) / 100));
    var desat = 1 - sat;
    var wmOp = computeWatermarkOpacity(state.opacity);

    if (chromeEl) {
      chromeEl.classList.toggle('az5-om-dark-box', dark);
      chromeEl.setAttribute('data-overlay', state.overlay || 'normal');
    }

    if (toneVeilEl) {
      if (!state.enabled || state.bossHidden) {
        toneVeilEl.style.opacity = '0';
      } else if (dark) {
        var darkBg = isDarkApp(state.app) ? (appMeta.bgColor || '#212830') : '#212830';
        toneVeilEl.style.background = darkBg;
        toneVeilEl.style.opacity = (desat * 0.34).toFixed(3);
      } else {
        var lightBg = !isDarkApp(state.app) ? (appMeta.bgColor || '#ffffff') : '#ffffff';
        toneVeilEl.style.background = lightBg;
        toneVeilEl.style.opacity = (desat * 0.24).toFixed(3);
      }
    }

    if (pl) {
      if (!state.enabled) {
        pl.style.removeProperty('opacity');
        pl.style.removeProperty('filter');
        pl.style.removeProperty('mix-blend-mode');
        pl.style.removeProperty('background');
      } else {
        var filters = [];
        var blendStr = 'normal';
        var effOp = videoOp;

        if (state.overlay === 'grayscale') {
          filters.push('grayscale(100%)');
        } else {
          filters.push('saturate(' + sat.toFixed(2) + ')');
        }

        if (dark) {
          filters.push('brightness(' + (1 - desat * 0.28).toFixed(2) + ')');
          filters.push('contrast(' + (1 + desat * 0.06).toFixed(2) + ')');
        } else {
          filters.push('brightness(' + (1 + desat * 0.18).toFixed(2) + ')');
          filters.push('contrast(' + (1 - desat * 0.08).toFixed(2) + ')');
        }

        if (state.overlay === 'softblend') {
          blendStr = dark ? 'screen' : 'multiply';
          effOp = Math.max(0.05, videoOp * 0.92);
        } else if (state.overlay === 'blueprint') {
          filters.push('hue-rotate(175deg)');
        }

        pl.style.setProperty('background', 'transparent', 'important');
        pl.style.setProperty('opacity', effOp.toFixed(3), 'important');
        pl.style.setProperty('filter', filters.join(' '), 'important');
        pl.style.setProperty('mix-blend-mode', blendStr, 'important');
      }
    }

    if (wm) {
      if (!state.enabled) {
        wm.style.removeProperty('opacity');
        wm.style.removeProperty('color');
        wm.style.removeProperty('text-shadow');
      } else {
        wm.style.setProperty('opacity', wmOp.toFixed(3), 'important');
        wm.style.setProperty('pointer-events', 'none', 'important');
        if (dark) {
          wm.style.setProperty('color', '#cbd5e1', 'important');
          wm.style.setProperty('text-shadow', '0 1px 2px rgba(0, 0, 0, 0.85)', 'important');
        } else {
          wm.style.setProperty('color', '#334155', 'important');
          wm.style.setProperty('text-shadow', '0 0 3px rgba(255, 255, 255, 0.9)', 'important');
        }
      }
    }

    if (wrap && !state.enabled) {
      wrap.style.removeProperty('position');
      wrap.style.removeProperty('left');
      wrap.style.removeProperty('top');
      wrap.style.removeProperty('width');
      wrap.style.removeProperty('height');
      wrap.style.removeProperty('transform');
      wrap.style.removeProperty('margin');
      wrap.style.removeProperty('background');
      wrap.style.removeProperty('border-radius');
      wrap.style.removeProperty('clip-path');
      wrap.style.removeProperty('pointer-events');
      wrap.style.removeProperty('z-index');
    }
  }

  /* ========================================================================
     AUTO-SNAP SLOTS, DELETABLE DEFAULT SLOTS & PERSISTED CUSTOM REGIONS
     ======================================================================== */

  function isElementVisible(el) {
    if (!el || !document.body.contains(el)) return false;
    var r = el.getBoundingClientRect();
    return r.width >= 40 && r.height >= 40;
  }

  function getVisibleSlots() {
    if (!rootEl) return [];
    var all = rootEl.querySelectorAll('[data-video-slot]');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (isElementVisible(all[i])) out.push(all[i]);
    }
    return out;
  }

  function findSlotById(slotId) {
    if (!rootEl || !slotId) return null;
    var all = rootEl.querySelectorAll('[data-video-slot]');
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute('data-slot-id') === slotId) return all[i];
    }
    return null;
  }

  function findScrollAncestor(el) {
    var cur = el ? el.parentElement : null;
    while (cur && cur !== rootEl && cur !== document.body) {
      var st = global.getComputedStyle(cur);
      var oy = st ? st.overflowY : '';
      if (oy === 'auto' || oy === 'scroll') return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function observeActiveSlot(slotEl) {
    if (slotObserver) slotObserver.disconnect();
    if (!slotEl || typeof ResizeObserver === 'undefined') return;
    slotObserver = new ResizeObserver(function () { scheduleSyncRect(); });
    slotObserver.observe(slotEl);
  }

  function clearAllSlotActiveMarkers() {
    if (!rootEl) return;
    var marked = rootEl.querySelectorAll('.az5-slot-active');
    for (var i = 0; i < marked.length; i++) marked[i].classList.remove('az5-slot-active');
  }

  function parkWrapOffscreen() {
    var wrap = document.getElementById('wrap');
    if (wrap) {
      wrap.style.setProperty('position', 'fixed', 'important');
      wrap.style.setProperty('left', '-99999px', 'important');
      wrap.style.setProperty('top', '-99999px', 'important');
      wrap.style.setProperty('width', '280px', 'important');
      wrap.style.setProperty('height', '160px', 'important');
      wrap.style.setProperty('transform', 'none', 'important');
      wrap.style.setProperty('clip-path', 'inset(100%)', 'important');
      wrap.style.setProperty('pointer-events', 'none', 'important');
      wrap.style.setProperty('background', 'transparent', 'important');
    }
    if (chromeEl) chromeEl.style.display = 'none';
  }

  function applyFixedRect(rect, clipBounds, borderRadius, titleLabel) {
    var wrap = document.getElementById('wrap');
    if (!wrap || !chromeEl) return;

    var left = Math.round(rect.left);
    var top = Math.round(rect.top);
    var width = Math.max(160, Math.round(rect.width));
    var height = Math.max(96, Math.round(rect.height));
    var radius = borderRadius || '3px';

    var clipStr = 'none';
    var pointerAuto = 'auto';
    if (clipBounds) {
      var cTop = Math.max(0, Math.round(clipBounds.top - top));
      var cLeft = Math.max(0, Math.round(clipBounds.left - left));
      var cBottom = Math.max(0, Math.round((top + height) - clipBounds.bottom));
      var cRight = Math.max(0, Math.round((left + width) - clipBounds.right));
      if (cTop + cBottom >= height - 6 || cLeft + cRight >= width - 6) {
        clipStr = 'inset(100% 0 0 0)';
        pointerAuto = 'none';
      } else if (cTop > 0 || cRight > 0 || cBottom > 0 || cLeft > 0) {
        clipStr = 'inset(' + cTop + 'px ' + cRight + 'px ' + cBottom + 'px ' + cLeft + 'px)';
      }
    }

    wrap.style.setProperty('position', 'fixed', 'important');
    wrap.style.setProperty('left', left + 'px', 'important');
    wrap.style.setProperty('top', top + 'px', 'important');
    wrap.style.setProperty('width', width + 'px', 'important');
    wrap.style.setProperty('height', height + 'px', 'important');
    wrap.style.setProperty('transform', 'none', 'important');
    wrap.style.setProperty('margin', '0', 'important');
    wrap.style.setProperty('border-radius', radius, 'important');
    wrap.style.setProperty('clip-path', clipStr, 'important');
    wrap.style.setProperty('pointer-events', pointerAuto, 'important');
    wrap.style.setProperty('background', 'transparent', 'important');

    chromeEl.style.display = pointerAuto === 'none' ? 'none' : 'block';
    chromeEl.style.left = left + 'px';
    chromeEl.style.top = top + 'px';
    chromeEl.style.width = width + 'px';
    chromeEl.style.height = height + 'px';
    chromeEl.style.borderRadius = radius;
    chromeEl.style.clipPath = clipStr === 'none' ? 'none' : clipStr;

    if (dragTitleEl && titleLabel) {
      dragTitleEl.textContent = titleLabel;
    }
    if (delSlotBtnEl) {
      delSlotBtnEl.style.display = activeSlotEl ? 'inline-flex' : 'none';
    }
  }

  function resolvePreferredSlot() {
    var pref = state.slotPrefs && state.slotPrefs[state.app];
    var visible = getVisibleSlots();

    if (pref && pref.mode === 'free') {
      activeSlotEl = null;
      activeSlotId = '';
      clearAllSlotActiveMarkers();
      return null;
    }

    var targetId = (pref && pref.slotId) || activeSlotId;
    var candidate = targetId ? findSlotById(targetId) : null;
    if (!isElementVisible(candidate)) {
      candidate = visible.length ? visible[0] : null;
    }

    if (candidate !== activeSlotEl) {
      clearAllSlotActiveMarkers();
      activeSlotEl = candidate;
      activeSlotId = candidate ? (candidate.getAttribute('data-slot-id') || '') : '';
      if (candidate) {
        candidate.classList.add('az5-slot-active');
        observeActiveSlot(candidate);
      }
    }
    return activeSlotEl;
  }

  function syncVideoRect() {
    if (!state.enabled) return;
    if (state.bossHidden) {
      parkWrapOffscreen();
      return;
    }

    var slotEl = resolvePreferredSlot();
    var pref = state.slotPrefs && state.slotPrefs[state.app];

    if (slotEl) {
      var r = slotEl.getBoundingClientRect();
      var pad = parseFloat(slotEl.getAttribute('data-slot-pad') || '0') || 0;
      var rad = slotEl.getAttribute('data-slot-radius') || '3px';
      var lbl = slotEl.getAttribute('data-slot-label') || (activeSkinInstance && activeSkinInstance.dragBarTitle) || 'Khung nhúng';

      var rect = {
        left: r.left + pad,
        top: r.top + pad,
        width: Math.max(160, r.width - pad * 2),
        height: Math.max(96, r.height - pad * 2)
      };

      var scrollParent = findScrollAncestor(slotEl);
      var clipBounds = scrollParent ? scrollParent.getBoundingClientRect() : null;
      applyFixedRect(rect, clipBounds, rad, lbl);
      return;
    }

    if ((!pref || pref.mode !== 'free') && activeSkinInstance && activeSkinInstance.hideWhenNoSlot) {
      parkWrapOffscreen();
      return;
    }

    var sw = window.innerWidth;
    var sh = window.innerHeight;
    var isMobile = sw <= 680;
    var free = (pref && pref.mode === 'free') ? pref : (state.boxRects && state.boxRects[state.app]);
    var w = (free && free.w) || (isMobile ? Math.min(sw - 16, 360) : 460);
    var h = (free && free.h) || Math.round(w * 9 / 16);
    w = Math.max(180, Math.min(w, sw - 16));
    h = Math.max(110, Math.min(h, sh - 60));
    var x = (free && typeof free.x === 'number') ? free.x : Math.max(8, sw - w - 24);
    var y = (free && typeof free.y === 'number') ? free.y : Math.max(48, sh - h - 48);
    x = Math.max(4, Math.min(x, sw - w - 4));
    y = Math.max(28, Math.min(y, sh - h - 28));

    applyFixedRect({ left: x, top: y, width: w, height: h }, null, '4px', 'Khung tự do');
  }

  function scheduleSyncRect() {
    if (syncRafId) return;
    syncRafId = global.requestAnimationFrame(function () {
      syncRafId = 0;
      syncVideoRect();
    });
  }

  function snapToSlot(slotOrId) {
    var target = typeof slotOrId === 'string' ? findSlotById(slotOrId) : slotOrId;
    if (!target) return false;
    var id = target.getAttribute('data-slot-id') || '';
    state.slotPrefs[state.app] = { mode: 'slot', slotId: id };
    activeSlotEl = target;
    activeSlotId = id;
    clearAllSlotActiveMarkers();
    target.classList.add('az5-slot-active');
    observeActiveSlot(target);

    saveState();
    applyWatermarkAndVideoBlend();
    syncVideoRect();
    notifySkinState();
    return true;
  }

  function cycleSlot() {
    var visible = getVisibleSlots();
    if (!visible.length) return;
    var idx = -1;
    for (var i = 0; i < visible.length; i++) {
      if (visible[i] === activeSlotEl || visible[i].getAttribute('data-slot-id') === activeSlotId) {
        idx = i;
        break;
      }
    }
    var next = visible[(idx + 1) % visible.length];
    snapToSlot(next);
  }

  function removeSavedCustomSlotById(slotId) {
    var list = state.customSlots[state.app];
    if (!Array.isArray(list)) return;
    state.customSlots[state.app] = list.filter(function (item) {
      return item && item.id !== slotId;
    });
  }

  function deleteSlotElement(targetEl) {
    if (!targetEl) return false;
    var isDefault = targetEl.getAttribute('data-default-slot') === 'true';
    var slotId = targetEl.getAttribute('data-slot-id') || '';

    if (isDefault) {
      state.deletedDefaultSlots[state.app] = true;
      targetEl.remove();
      showToast('Đã xóa khung mặc định. Bạn có thể vẽ khung mới hoặc khôi phục trong Cài đặt.');
    } else {
      removeSavedCustomSlotById(slotId);
      targetEl.remove();
      showToast('Đã xóa vùng nhúng tùy chọn.');
    }

    if (activeSlotEl === targetEl || activeSlotId === slotId) {
      activeSlotEl = null;
      activeSlotId = '';
      var remaining = getVisibleSlots();
      if (remaining.length) {
        state.slotPrefs[state.app] = { mode: 'slot', slotId: remaining[0].getAttribute('data-slot-id') || '' };
      } else {
        var r = targetEl.getBoundingClientRect();
        state.slotPrefs[state.app] = {
          mode: 'free',
          x: Math.max(12, Math.round(r.left || 80)),
          y: Math.max(48, Math.round(r.top || 120)),
          w: Math.max(240, Math.round(r.width || 440)),
          h: Math.max(140, Math.round(r.height || 248))
        };
      }
    }

    saveState();
    syncVideoRect();
    renderModalContent();
    return true;
  }

  function deleteActiveSlot() {
    if (activeSlotEl && document.body.contains(activeSlotEl)) {
      return deleteSlotElement(activeSlotEl);
    }
    return deleteDefaultSlot();
  }

  function deleteDefaultSlot() {
    if (!rootEl) return false;
    var defs = rootEl.querySelectorAll('[data-default-slot="true"]');
    state.deletedDefaultSlots[state.app] = true;
    for (var i = 0; i < defs.length; i++) {
      if (activeSlotEl === defs[i]) {
        activeSlotEl = null;
        activeSlotId = '';
      }
      defs[i].remove();
    }
    if (!getVisibleSlots().length) {
      state.slotPrefs[state.app] = { mode: 'free', x: 180, y: 180, w: 460, h: 259 };
    }
    saveState();
    syncVideoRect();
    renderModalContent();
    showToast('Đã xóa khung mặc định. Bạn có thể vẽ khung mới hoặc khôi phục trong Cài đặt.');
    return true;
  }

  function restoreDefaultSlots() {
    delete state.deletedDefaultSlots[state.app];
    delete state.slotPrefs[state.app];
    saveState();
    if (state.enabled) {
      mountCurrentSkin();
    }
    renderModalContent();
    showToast('Đã khôi phục khung mặc định cho ứng dụng này.');
  }

  function attachDeletePillToDefaultSlots() {
    if (!rootEl) return;
    var defs = rootEl.querySelectorAll('[data-default-slot="true"]');
    for (var i = 0; i < defs.length; i++) {
      (function (el) {
        if (state.deletedDefaultSlots[state.app]) {
          el.remove();
          return;
        }
        var cs = global.getComputedStyle(el);
        if (cs && cs.position === 'static') el.style.position = 'relative';
        if (!el.querySelector('.az5-default-del-btn')) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'az5-default-del-btn';
          btn.title = 'Xóa khung mặc định này';
          btn.innerHTML = ico('close', 11);
          btn.addEventListener('click', function (e) {
            e.stopPropagation();
            deleteSlotElement(el);
          });
          el.appendChild(btn);
        }
      })(defs[i]);
    }
  }

  /* ========================================================================
     MAGNETIC DRAG & RESIZE ON #az5-om-chrome
     ======================================================================== */

  function showSnapBadge(text, rect) {
    if (!snapBadgeEl) {
      snapBadgeEl = document.createElement('div');
      snapBadgeEl.className = 'az5-snap-badge';
      document.body.appendChild(snapBadgeEl);
    }
    snapBadgeEl.textContent = text;
    snapBadgeEl.style.display = 'block';
    snapBadgeEl.style.left = Math.max(8, Math.round(rect.left + 8)) + 'px';
    snapBadgeEl.style.top = Math.max(8, Math.round(rect.top + 8)) + 'px';
  }

  function hideSnapBadge() {
    if (snapBadgeEl) snapBadgeEl.style.display = 'none';
  }

  function findBestMagneticSlot(dragRect) {
    var slots = getVisibleSlots();
    var best = null;
    var bestScore = 0;
    var cx = dragRect.left + dragRect.width / 2;
    var cy = dragRect.top + dragRect.height / 2;

    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      var sr = s.getBoundingClientRect();
      var ox = Math.max(0, Math.min(dragRect.left + dragRect.width, sr.right) - Math.max(dragRect.left, sr.left));
      var oy = Math.max(0, Math.min(dragRect.top + dragRect.height, sr.bottom) - Math.max(dragRect.top, sr.top));
      var overlap = ox * oy;
      var scx = sr.left + sr.width / 2;
      var scy = sr.top + sr.height / 2;
      var dist = Math.hypot(cx - scx, cy - scy);
      var minArea = Math.max(1, Math.min(dragRect.width * dragRect.height, sr.width * sr.height));
      var ratio = overlap / minArea;

      if (dist <= 65 || ratio >= 0.32) {
        var score = ratio * 1000 - dist;
        if (score > bestScore) {
          bestScore = score;
          best = s;
        }
      }
    }
    return best;
  }

  function setupDragAndResize(dragBar, resizeHandle) {
    var mode = null;
    var startX = 0, startY = 0, startLeft = 0, startTop = 0, startW = 0, startH = 0;
    var curRect = null;
    var magneticCandidate = null;

    function startOp(kind, e) {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      if (!chromeEl) return;
      mode = kind;
      var pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX;
      startY = pt.clientY;
      var r = chromeEl.getBoundingClientRect();
      startLeft = r.left;
      startTop = r.top;
      startW = r.width;
      startH = r.height;
      curRect = { left: startLeft, top: startTop, width: startW, height: startH };
      chromeEl.classList.add(kind === 'drag' ? 'dragging' : 'resizing');
      document.body.classList.add('az5-om-dragging');

      if (kind === 'drag') {
        var slots = getVisibleSlots();
        for (var i = 0; i < slots.length; i++) slots[i].classList.add('az5-slot-candidate');
      }
      if (e.cancelable) e.preventDefault();
    }

    function moveOp(e) {
      if (!mode) return;
      var pt = e.touches ? e.touches[0] : e;
      var dx = pt.clientX - startX;
      var dy = pt.clientY - startY;
      var sw = window.innerWidth;
      var sh = window.innerHeight;
      var minW = sw <= 680 ? 180 : 220;
      var minH = sw <= 680 ? 110 : 135;

      if (mode === 'drag') {
        var nx = Math.max(4, Math.min(startLeft + dx, sw - startW - 4));
        var ny = Math.max(24, Math.min(startTop + dy, sh - startH - 4));
        curRect = { left: nx, top: ny, width: startW, height: startH };
        applyFixedRect(curRect, null, '4px', null);

        var prevMag = magneticCandidate;
        magneticCandidate = findBestMagneticSlot(curRect);
        if (prevMag && prevMag !== magneticCandidate) prevMag.classList.remove('az5-slot-magnetic');
        if (magneticCandidate) {
          magneticCandidate.classList.add('az5-slot-magnetic');
          var lbl = magneticCandidate.getAttribute('data-slot-label') || 'Khung nhúng';
          showSnapBadge('Khớp vào: ' + lbl, magneticCandidate.getBoundingClientRect());
        } else {
          hideSnapBadge();
        }
      } else if (mode === 'resize') {
        var nw = Math.max(minW, Math.min(startW + dx, sw - startLeft - 4));
        var nh = Math.max(minH, Math.min(startH + dy, sh - startTop - 4));
        curRect = { left: startLeft, top: startTop, width: nw, height: nh };
        applyFixedRect(curRect, null, '4px', null);
      }
    }

    function endOp() {
      if (!mode) return;
      chromeEl.classList.remove('dragging', 'resizing');
      document.body.classList.remove('az5-om-dragging');
      hideSnapBadge();

      if (rootEl) {
        var cands = rootEl.querySelectorAll('.az5-slot-candidate, .az5-slot-magnetic');
        for (var i = 0; i < cands.length; i++) {
          cands[i].classList.remove('az5-slot-candidate', 'az5-slot-magnetic');
        }
      }

      if (mode === 'drag' && magneticCandidate) {
        var target = magneticCandidate;
        magneticCandidate = null;
        mode = null;
        snapToSlot(target);
        return;
      }

      if (curRect) {
        clearAllSlotActiveMarkers();
        activeSlotEl = null;
        activeSlotId = '';
        state.slotPrefs[state.app] = {
          mode: 'free',
          x: Math.round(curRect.left),
          y: Math.round(curRect.top),
          w: Math.round(curRect.width),
          h: Math.round(curRect.height)
        };
        saveState();
      }
      magneticCandidate = null;
      mode = null;
    }

    dragBar.addEventListener('mousedown', function (e) { startOp('drag', e); });
    dragBar.addEventListener('touchstart', function (e) { startOp('drag', e); }, { passive: false });

    var edges = chromeEl.querySelectorAll('.az5-om-edge');
    for (var i = 0; i < edges.length; i++) {
      edges[i].addEventListener('mousedown', function (e) { startOp('drag', e); });
      edges[i].addEventListener('touchstart', function (e) { startOp('drag', e); }, { passive: false });
    }

    resizeHandle.addEventListener('mousedown', function (e) { startOp('resize', e); });
    resizeHandle.addEventListener('touchstart', function (e) { startOp('resize', e); }, { passive: false });

    window.addEventListener('mousemove', moveOp);
    window.addEventListener('touchmove', moveOp, { passive: true });
    window.addEventListener('mouseup', endOp);
    window.addEventListener('touchend', endOp);
  }

  /* ========================================================================
     USER-DRAWN CUSTOM EMBED REGION (Persisted per app)
     ======================================================================== */

  function createUniversalCustomSlot(relSpec, existingId) {
    var host = (activeSkinInstance && activeSkinInstance.customSlotHost) || rootEl;
    if (!host) return null;

    var slotId = existingId || ('custom-' + Date.now());
    var dark = isDarkApp(state.app);

    var box = document.createElement('div');
    box.className = 'az5-custom-slot-card' + (dark ? ' dark' : '');
    box.setAttribute('data-video-slot', 'chart');
    box.setAttribute('data-slot-id', slotId);
    box.setAttribute('data-slot-label', relSpec.label || 'Khung nhúng tự tạo');
    box.setAttribute('data-slot-radius', '4px');
    box.style.left = Math.round(relSpec.left) + 'px';
    box.style.top = Math.round(relSpec.top) + 'px';
    box.style.width = Math.round(relSpec.width) + 'px';
    box.style.height = Math.round(relSpec.height) + 'px';

    var stroke = dark ? '#38bdf8' : '#2563eb';
    var barFill = dark ? '#3b82f6' : '#10b981';
    var txtFill = dark ? '#94a3b8' : '#475569';
    box.innerHTML =
      '<div class="az5-custom-slot-head">' +
        '<span>Biểu đồ / Tài liệu minh họa</span>' +
        '<button type="button" class="az5-custom-slot-del" title="Xóa khung này">' + ico('close', 11) + '</button>' +
      '</div>' +
      '<svg viewBox="0 0 360 170" style="width:100%;flex:1;display:block">' +
        '<line x1="28" y1="140" x2="338" y2="140" stroke="' + txtFill + '" stroke-opacity="0.35" stroke-width="1"/>' +
        '<rect x="46" y="76" width="38" height="64" fill="' + barFill + '" rx="2" opacity="0.82"/>' +
        '<rect x="114" y="54" width="38" height="86" fill="' + stroke + '" rx="2" opacity="0.82"/>' +
        '<rect x="182" y="68" width="38" height="72" fill="' + barFill + '" rx="2" opacity="0.82"/>' +
        '<rect x="250" y="34" width="38" height="106" fill="' + stroke + '" rx="2" opacity="0.85"/>' +
        '<polyline fill="none" stroke="#f59e0b" stroke-width="2" points="65,68 133,46 201,56 269,28"/>' +
      '</svg>';

    var hostPos = global.getComputedStyle(host).position;
    if (hostPos === 'static') host.style.position = 'relative';
    host.appendChild(box);

    box.querySelector('.az5-custom-slot-del').addEventListener('click', function (e) {
      e.stopPropagation();
      deleteSlotElement(box);
    });
    return box;
  }

  function restorePersistedCustomSlots() {
    var list = state.customSlots && state.customSlots[state.app];
    if (!Array.isArray(list) || !list.length) return;
    for (var i = 0; i < list.length; i++) {
      var spec = list[i];
      if (!spec || !spec.id) continue;
      createUniversalCustomSlot(spec, spec.id);
    }
  }

  function finishDrawRegion(clientRect) {
    var created = null;
    var host = (activeSkinInstance && activeSkinInstance.customSlotHost) || rootEl;
    var hostRect = host ? host.getBoundingClientRect() : { left: 0, top: 0 };
    var relSpec = {
      id: 'custom-' + Date.now(),
      left: Math.max(8, Math.round(clientRect.left - hostRect.left + (host ? host.scrollLeft || 0 : 0))),
      top: Math.max(8, Math.round(clientRect.top - hostRect.top + (host ? host.scrollTop || 0 : 0))),
      width: Math.round(clientRect.width),
      height: Math.round(clientRect.height),
      label: 'Khung nhúng tự tạo'
    };

    if (activeSkinInstance && typeof activeSkinInstance.createCustomSlot === 'function') {
      try { created = activeSkinInstance.createCustomSlot(clientRect, relSpec); } catch (e) {}
    }

    if (!created) {
      created = createUniversalCustomSlot(relSpec, relSpec.id);
      if (created) {
        if (!Array.isArray(state.customSlots[state.app])) state.customSlots[state.app] = [];
        state.customSlots[state.app].push(relSpec);
        saveState();
      }
    }

    if (created) {
      snapToSlot(created);
    }
  }

  function closeDrawLayer() {
    isDrawingRegion = false;
    if (drawLayerEl) drawLayerEl.style.display = 'none';
  }

  function startDrawRegion() {
    if (!state.enabled) return;
    if (state.bossHidden) toggleBossKey(false);

    if (!drawLayerEl) {
      drawLayerEl = document.createElement('div');
      drawLayerEl.id = 'az5-om-draw-layer';
      drawLayerEl.innerHTML =
        '<div class="az5-draw-banner">' +
          '<span>' + ico('drawBox', 14, '#60a5fa') + ' Kéo chuột tạo khung chữ nhật để nhúng và hòa trộn video</span>' +
          '<button type="button" id="az5-draw-cancel">Hủy (Esc)</button>' +
        '</div>' +
        '<div class="az5-draw-marquee" id="az5-draw-marquee"></div>';
      document.body.appendChild(drawLayerEl);

      drawLayerEl.querySelector('#az5-draw-cancel').addEventListener('click', function (e) {
        e.stopPropagation();
        closeDrawLayer();
      });

      var marquee = drawLayerEl.querySelector('#az5-draw-marquee');
      var drawing = false;
      var sx = 0, sy = 0;

      function onDown(e) {
        if (e.target && e.target.closest && e.target.closest('#az5-draw-cancel')) return;
        drawing = true;
        var pt = e.touches ? e.touches[0] : e;
        sx = pt.clientX;
        sy = pt.clientY;
        marquee.style.display = 'block';
        marquee.style.left = sx + 'px';
        marquee.style.top = sy + 'px';
        marquee.style.width = '0px';
        marquee.style.height = '0px';
        if (e.cancelable) e.preventDefault();
      }

      function onMove(e) {
        if (!drawing) return;
        var pt = e.touches ? e.touches[0] : e;
        var x = Math.min(sx, pt.clientX);
        var y = Math.min(sy, pt.clientY);
        var w = Math.abs(pt.clientX - sx);
        var h = Math.abs(pt.clientY - sy);
        marquee.style.left = x + 'px';
        marquee.style.top = y + 'px';
        marquee.style.width = w + 'px';
        marquee.style.height = h + 'px';
      }

      function onUp(e) {
        if (!drawing) return;
        drawing = false;
        marquee.style.display = 'none';
        var pt = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : e;
        var x = Math.min(sx, pt.clientX);
        var y = Math.min(sy, pt.clientY);
        var w = Math.abs(pt.clientX - sx);
        var h = Math.abs(pt.clientY - sy);
        closeDrawLayer();

        if (w >= 140 && h >= 90) {
          finishDrawRegion({ left: x, top: y, width: w, height: h });
        }
      }

      drawLayerEl.addEventListener('mousedown', onDown);
      drawLayerEl.addEventListener('touchstart', onDown, { passive: false });
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchend', onUp);
    }

    isDrawingRegion = true;
    drawLayerEl.style.display = 'block';
  }

  /* ========================================================================
     SKIN LOADING & API
     ======================================================================== */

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
    s.src = getAssetBase() + 'skins/' + encodeURIComponent(appId) + '.js?v=5';
    s.onload = function () { cb(skins[appId] || null); };
    s.onerror = function () {
      loadedSkinScripts[appId] = false;
      cb(null);
    };
    document.head.appendChild(s);
  }

  function flushPackCallbacks(id, pack) {
    var list = pendingPackCallbacks[id] || [];
    delete pendingPackCallbacks[id];
    for (var i = 0; i < list.length; i++) {
      try { list[i](pack); } catch (e) {}
    }
  }

  function loadContentPack(packId, cb) {
    var id = isValidIndustryId(packId) ? packId : 'accounting';
    if (contentPacks[id]) {
      cb(contentPacks[id]);
      return;
    }
    if (!pendingPackCallbacks[id]) pendingPackCallbacks[id] = [];
    pendingPackCallbacks[id].push(cb);
    if (loadingPacks[id]) return;
    loadingPacks[id] = true;

    function finishWithFallback() {
      loadingPacks[id] = false;
      if (id !== 'accounting') {
        loadContentPack('accounting', function (accPack) {
          flushPackCallbacks(id, accPack);
        });
      } else {
        flushPackCallbacks(id, null);
      }
    }

    function injectPackScript(baseUrl, isRetry) {
      var s = document.createElement('script');
      s.src = baseUrl + 'content-packs/' + encodeURIComponent(id) + '.js?v=5';
      s.onload = function () {
        loadingPacks[id] = false;
        if (contentPacks[id]) {
          flushPackCallbacks(id, contentPacks[id]);
        } else if (!isRetry && getFallbackBase() !== baseUrl) {
          injectPackScript(getFallbackBase(), true);
        } else {
          finishWithFallback();
        }
      };
      s.onerror = function () {
        if (!isRetry && getFallbackBase() !== baseUrl) {
          injectPackScript(getFallbackBase(), true);
        } else {
          finishWithFallback();
        }
      };
      document.head.appendChild(s);
    }

    injectPackScript(getAssetBase(), false);
  }

  function setIndustry(nextId) {
    var validPref = nextId === 'random' ? 'random' : (isValidIndustryId(nextId) ? nextId : 'accounting');
    state.industry = validPref;
    activeIndustryId = resolveActiveIndustryId(validPref);
    randomNameCache = {};
    saveState();

    loadContentPack(activeIndustryId, function () {
      if (state.enabled) {
        mountCurrentSkin();
      } else {
        syncBrowserAndElectronDisguise();
      }
      renderModalContent();
      var meta = global.AZ5OfficePresets ? global.AZ5OfficePresets.getIndustry(activeIndustryId) : null;
      if (meta) showToast('Đã chuyển bộ nội dung: ' + meta.name);
    });
  }

  function getAvailableAppIds() {
    if (!global.AZ5OfficePresets) return ['excel', 'misa', 'autocad', 'photoshop', 'word', 'powerpoint', 'canva', 'gdocs', 'gsheets', 'gforms'];
    var out = [];
    var apps = global.AZ5OfficePresets.APPS;
    for (var i = 0; i < apps.length; i++) out.push(apps[i].id);
    return out;
  }

  function buildSkinApi() {
    return {
      getState: function () { return state; },
      getFilename: function () { return getFilename(state.app); },
      getIndustry: function () { return activeIndustryId; },
      getContentPack: function () { return contentPacks[activeIndustryId] || null; },
      setIndustry: setIndustry,
      getAppIconSvg: function (id) {
        return global.AZ5OfficePresets ? global.AZ5OfficePresets.getAppIconSvg(id || state.app) : '';
      },
      icon: ico,
      setOpacity: setOpacity,
      setSaturation: setSaturation,
      setToneMode: setToneMode,
      setOverlay: setOverlay,
      toggleBossKey: toggleBossKey,
      openSettings: openSettings,
      exitOfficeMode: function () { setEnabled(false); },
      switchApp: switchApp,
      cycleApp: cycleApp,
      snapToSlot: snapToSlot,
      cycleSlot: cycleSlot,
      syncSlots: function () {
        attachDeletePillToDefaultSlots();
        scheduleSyncRect();
      },
      startDrawRegion: startDrawRegion,
      deleteDefaultSlot: deleteDefaultSlot,
      restoreDefaultSlots: restoreDefaultSlots,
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
          sel.title = 'Lớp phủ và hòa trộn';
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
          slider.min = '5';
          slider.max = '100';
          slider.step = '1';
          slider.value = String(state.opacity);
          slider.className = 'az5-stealth-slider';
          slider.title = 'Độ rõ khung hiển thị (5% - 100%)';

          var pct = document.createElement('span');
          pct.className = 'az5-stealth-pct';
          pct.textContent = state.opacity + '%';

          slider.addEventListener('input', function () {
            setOpacity(Number(slider.value));
          });
          grp.appendChild(slider);
          grp.appendChild(pct);
        }

        if (!o.hideDrawBtn) {
          var drawBtn = document.createElement('button');
          drawBtn.type = 'button';
          drawBtn.className = 'az5-stealth-btn az5-hide-sm';
          drawBtn.title = 'Vẽ khung chèn biểu đồ mới';
          drawBtn.innerHTML = ico('drawBox', 12);
          drawBtn.addEventListener('click', function () { startDrawRegion(); });
          grp.appendChild(drawBtn);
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
        cfgBtn.innerHTML = ico('settings', 12);
        cfgBtn.addEventListener('click', function () { openSettings(); });
        grp.appendChild(cfgBtn);

        return grp;
      }
    };
  }

  function notifySkinState() {
    applyWatermarkAndVideoBlend();
    syncVideoRect();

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
    syncBrowserAndElectronDisguise();
  }

  function mountCurrentSkin() {
    ensureRoot();
    var targetApp = state.app;
    var targetIndustry = activeIndustryId;
    var skinResult = null;
    var packDone = false;
    var skinDone = false;

    function maybeMount() {
      if (!skinDone || !packDone) return;
      if (state.app !== targetApp || activeIndustryId !== targetIndustry) return;
      if (!skinResult) {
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
      if (slotObserver) {
        slotObserver.disconnect();
        slotObserver = null;
      }
      activeSlotEl = null;
      activeSlotId = '';
      rootEl.innerHTML = '';

      var api = buildSkinApi();
      activeSkinInstance = skinResult.mount(rootEl, api) || {};

      attachDeletePillToDefaultSlots();
      restorePersistedCustomSlots();
      notifySkinState();

      global.requestAnimationFrame(function () {
        syncVideoRect();
      });
    }

    loadSkinScript(targetApp, function (skinDef) {
      skinResult = skinDef;
      skinDone = true;
      maybeMount();
    });

    loadContentPack(targetIndustry, function () {
      packDone = true;
      maybeMount();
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
      closeDrawLayer();
      if (chromeEl) chromeEl.style.display = 'none';
      if (activeSkinInstance && typeof activeSkinInstance.unmount === 'function') {
        try { activeSkinInstance.unmount(); } catch (e) {}
      }
      activeSkinInstance = null;
      activeSlotEl = null;
      activeSlotId = '';
      rootEl.innerHTML = '';
      applyWatermarkAndVideoBlend();
      syncBrowserAndElectronDisguise();
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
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
    var num = Math.max(5, Math.min(100, Math.round(Number(val) || 82)));
    state.opacity = num;
    saveState();
    notifySkinState();
  }

  function setSaturation(val) {
    var num = Math.max(0, Math.min(100, Math.round(Number(val))));
    if (isNaN(num)) num = 100;
    state.saturation = num;
    saveState();
    notifySkinState();
  }

  function setToneMode(mode) {
    if (mode !== 'auto' && mode !== 'light' && mode !== 'dark') return;
    state.toneMode = mode;
    saveState();
    notifySkinState();
    renderModalContent();
  }

  function stepOpacity(delta) {
    setOpacity((state.opacity || 82) + delta);
  }

  function setOverlay(mode) {
    state.overlay = mode || 'normal';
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
      syncBrowserAndElectronDisguise();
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
    else if (action === 'opacityUp') stepOpacity(5);
    else if (action === 'opacityDown') stepOpacity(-5);
    else if (action === 'switchApp') cycleApp();
    else if (action === 'settings') {
      if (modalEl && modalEl.classList.contains('open')) closeSettings();
      else openSettings();
    }
  }

  /* ========================================================================
     SETTINGS MODAL (Clean UI, Zero Technical Jargon, Zero Emojis)
     ======================================================================== */

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement('div');
    modalEl.id = 'az5-om-modal-backdrop';
    modalEl.innerHTML =
      '<div class="az5-om-modal" role="dialog" aria-modal="true">' +
        '<div class="az5-om-modal-head">' +
          '<h3>Cài đặt Chế độ Văn phòng</h3>' +
          '<button type="button" class="az5-om-modal-close" id="az5-om-close-btn">' + ico('close', 14) + '</button>' +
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
            '<button type="button" class="az5-om-btn-secondary" id="az5-om-draw-slot-btn">' + ico('drawBox', 13) + ' Vẽ khung mới</button>' +
            '<button type="button" class="az5-om-btn-secondary" id="az5-om-reset-box">' + ico('restore', 13) + ' Khôi phục vùng mặc định</button>' +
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
    modalEl.querySelector('#az5-om-draw-slot-btn').addEventListener('click', function () {
      closeSettings();
      startDrawRegion();
    });
    modalEl.querySelector('#az5-om-reset-box').addEventListener('click', function () {
      restoreDefaultSlots();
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

    var secApps = modalEl.querySelector('#az5-om-sec-apps');
    secApps.innerHTML = '';

    var indWrap = document.createElement('div');
    indWrap.className = 'az5-om-field';
    indWrap.innerHTML =
      '<label style="display:flex;align-items:center;gap:6px">' + ico('briefcase', 13, '#2563eb') + ' Ngành nghề / Loại tài liệu</label>' +
      '<div class="az5-om-row">' +
        '<select class="az5-om-select-lg" id="az5-m-industry-sel"></select>' +
        '<button type="button" class="az5-om-btn-secondary" id="az5-m-industry-rnd" title="Đổi ngẫu nhiên sang ngành khác">' + ico('dice', 13) + ' Ngẫu nhiên</button>' +
      '</div>' +
      '<p class="az5-om-hint">Chọn ngành nghề để đồng bộ nội dung tài liệu, bảng số liệu và tên file gợi ý cho mọi ứng dụng.</p>';
    secApps.appendChild(indWrap);

    var indSel = indWrap.querySelector('#az5-m-industry-sel');
    var industries = global.AZ5OfficePresets.INDUSTRIES || [];
    for (var ii = 0; ii < industries.length; ii++) {
      var iOpt = document.createElement('option');
      iOpt.value = industries[ii].id;
      iOpt.textContent = industries[ii].name;
      if (state.industry === industries[ii].id) iOpt.selected = true;
      indSel.appendChild(iOpt);
    }
    var rndOpt = document.createElement('option');
    rndOpt.value = 'random';
    rndOpt.textContent = 'Ngẫu nhiên mỗi lần mở';
    if (state.industry === 'random') rndOpt.selected = true;
    indSel.appendChild(rndOpt);

    indSel.addEventListener('change', function () {
      setIndustry(indSel.value);
    });
    indWrap.querySelector('#az5-m-industry-rnd').addEventListener('click', function () {
      var pool = industries.filter(function (x) { return x.id !== activeIndustryId; });
      var picked = pool.length ? pool[Math.floor(Math.random() * pool.length)].id : 'accounting';
      setIndustry(picked);
    });

    var grid = document.createElement('div');
    grid.className = 'az5-om-app-grid';
    var apps = global.AZ5OfficePresets.APPS;
    for (var i = 0; i < apps.length; i++) {
      (function (a) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'az5-om-app-card' + (state.app === a.id ? ' active' : '');
        card.innerHTML =
          '<span class="az5-om-app-svg">' + (a.iconSvg || a.badge) + '</span>' +
          '<span><strong style="display:block;font-size:12.5px">' + a.shortName + '</strong>' +
          '<small style="color:#64748b;font-size:11px">Sẵn sàng</small></span>';
        card.addEventListener('click', function () { switchApp(a.id, true); });
        grid.appendChild(card);
      })(apps[i]);
    }
    secApps.appendChild(grid);

    var slots = getVisibleSlots();
    var hasDefaultSlot = Boolean(rootEl && rootEl.querySelector('[data-default-slot="true"]'));
    var slotHtml =
      '<div class="az5-om-field">' +
        '<label>Vùng hiển thị video trên giao diện hiện tại</label>' +
        '<div class="az5-om-row" id="az5-m-slot-list">' +
          (slots.length === 0 ? '<span style="font-size:12px;color:#64748b">Đang ở chế độ tự do. Nhấn "Vẽ khung mới" để gắn vào vị trí tùy ý.</span>' : '') +
        '</div>' +
      '</div>';

    var wmOp = computeWatermarkOpacity(state.opacity);
    var dispWrap = document.createElement('div');
    dispWrap.innerHTML =
      slotHtml +
      '<div class="az5-om-field">' +
        '<label>Độ rõ video (5% – 100%): <strong id="az5-m-op-val">' + state.opacity + '%</strong> <small style="color:#64748b">(Mã bảo vệ: ' + Math.round(wmOp * 100) + '%)</small></label>' +
        '<input type="range" id="az5-m-op-range" min="5" max="100" step="1" value="' + state.opacity + '" style="width:100%">' +
      '</div>' +
      '<div class="az5-om-field">' +
        '<label>Độ bão hòa màu (Saturation): <strong id="az5-m-sat-val">' + state.saturation + '%</strong></label>' +
        '<input type="range" id="az5-m-sat-range" min="0" max="100" step="5" value="' + state.saturation + '" style="width:100%">' +
      '</div>' +
      '<div class="az5-om-field">' +
        '<label>Hòa màu theo tông nền ứng dụng</label>' +
        '<div class="az5-om-row" id="az5-m-tone-row">' +
          '<button type="button" class="' + (state.toneMode === 'auto' ? 'az5-om-btn-primary' : 'az5-om-btn-secondary') + '" data-tone="auto">Tự động theo app</button>' +
          '<button type="button" class="' + (state.toneMode === 'light' ? 'az5-om-btn-primary' : 'az5-om-btn-secondary') + '" data-tone="light">Tông Sáng (Light)</button>' +
          '<button type="button" class="' + (state.toneMode === 'dark' ? 'az5-om-btn-primary' : 'az5-om-btn-secondary') + '" data-tone="dark">Tông Tối (Dark)</button>' +
        '</div>' +
      '</div>' +
      '<div class="az5-om-field">' +
        '<label>Lớp phủ hòa trộn</label>' +
        '<select class="az5-om-select-lg" id="az5-m-ov-sel" style="width:100%"></select>' +
      '</div>';
    secApps.appendChild(dispWrap);

    var slotListEl = dispWrap.querySelector('#az5-m-slot-list');
    if (slotListEl) {
      for (var sIdx = 0; sIdx < slots.length; sIdx++) {
        (function (sEl) {
          var sId = sEl.getAttribute('data-slot-id') || '';
          var sLbl = sEl.getAttribute('data-slot-label') || sId;
          var sBtn = document.createElement('button');
          sBtn.type = 'button';
          sBtn.className = sId === activeSlotId ? 'az5-om-btn-primary' : 'az5-om-btn-secondary';
          sBtn.style.height = '28px';
          sBtn.style.fontSize = '11.5px';
          sBtn.innerHTML = ico('snap', 12) + ' ' + sLbl;
          sBtn.addEventListener('click', function () {
            snapToSlot(sEl);
            renderModalContent();
          });
          slotListEl.appendChild(sBtn);
        })(slots[sIdx]);
      }
      if (hasDefaultSlot) {
        var delDefBtn = document.createElement('button');
        delDefBtn.type = 'button';
        delDefBtn.className = 'az5-om-btn-secondary';
        delDefBtn.style.height = '28px';
        delDefBtn.style.fontSize = '11.5px';
        delDefBtn.style.color = '#dc2626';
        delDefBtn.innerHTML = ico('trash', 12) + ' Xóa vùng mặc định';
        delDefBtn.addEventListener('click', function () {
          deleteDefaultSlot();
        });
        slotListEl.appendChild(delDefBtn);
      }
    }

    var opRange = dispWrap.querySelector('#az5-m-op-range');
    var opVal = dispWrap.querySelector('#az5-m-op-val');
    opRange.addEventListener('input', function () {
      opVal.textContent = opRange.value + '%';
      setOpacity(Number(opRange.value));
    });

    var satRange = dispWrap.querySelector('#az5-m-sat-range');
    var satVal = dispWrap.querySelector('#az5-m-sat-val');
    satRange.addEventListener('input', function () {
      satVal.textContent = satRange.value + '%';
      setSaturation(Number(satRange.value));
    });

    var toneBtns = dispWrap.querySelectorAll('[data-tone]');
    for (var tb = 0; tb < toneBtns.length; tb++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          setToneMode(btn.getAttribute('data-tone'));
        });
      })(toneBtns[tb]);
    }

    var ovSel = dispWrap.querySelector('#az5-m-ov-sel');
    for (var o = 0; o < OVERLAY_OPTIONS.length; o++) {
      var opt = document.createElement('option');
      opt.value = OVERLAY_OPTIONS[o].id;
      opt.textContent = OVERLAY_OPTIONS[o].label;
      if (state.overlay === OVERLAY_OPTIONS[o].id) opt.selected = true;
      ovSel.appendChild(opt);
    }
    ovSel.addEventListener('change', function () { setOverlay(ovSel.value); });

    var secFn = modalEl.querySelector('#az5-om-sec-filenames');
    secFn.innerHTML = '<p class="az5-om-hint" style="margin-top:0;margin-bottom:12px">Để trống để hệ thống tự chọn ngẫu nhiên từ danh sách tên tài liệu văn phòng cho từng ứng dụng.</p>';
    for (var f = 0; f < apps.length; f++) {
      (function (a) {
        var field = document.createElement('div');
        field.className = 'az5-om-field';
        var curCustom = (state.customFilenames && state.customFilenames[a.id]) || '';
        var sample = getFilename(a.id);
        field.innerHTML =
          '<label>' + a.name + '</label>' +
          '<div class="az5-om-row">' +
            '<input type="text" class="az5-om-input" placeholder="Mặc định: ' + sample + '" value="' + curCustom.replace(/"/g, '&quot;') + '">' +
            '<button type="button" class="az5-om-btn-secondary">' + ico('dice', 13) + ' Ngẫu nhiên</button>' +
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
          inp.placeholder = 'Mặc định: ' + getFilename(a.id);
          saveState();
          notifySkinState();
        });
        secFn.appendChild(field);
      })(apps[f]);
    }

    var secSc = modalEl.querySelector('#az5-om-sec-shortcuts');
    secSc.innerHTML = '<p class="az5-om-hint" style="margin-top:0;margin-bottom:12px">Bấm vào ô phím tắt rồi nhấn tổ hợp phím mới bạn muốn dùng (VD: Alt+Q, Shift+Space, F2) để thay đổi.</p>';
    var items = [
      { key: 'boss', label: 'Boss Key — Ẩn/hiện khung video tức thì' },
      { key: 'opacityUp', label: 'Tăng độ rõ nhanh (+5%)' },
      { key: 'opacityDown', label: 'Giảm độ rõ nhanh (-5%)' },
      { key: 'switchApp', label: 'Đổi nhanh sang ứng dụng văn phòng khác' },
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

  document.addEventListener('keydown', function (e) {
    if (isDrawingRegion && e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeDrawLayer();
      return;
    }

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

    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    var isEditing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);

    // Pressing Delete when hovering/selecting active slot (and not editing text) removes that slot
    if ((e.key === 'Delete' || e.key === 'Backspace') && !isEditing && activeSlotEl && chromeEl && chromeEl.classList.contains('hovered')) {
      e.preventDefault();
      deleteActiveSlot();
      return;
    }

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

  window.addEventListener('resize', scheduleSyncRect);

  if (global.az5Electron && typeof global.az5Electron.onShortcutAction === 'function') {
    global.az5Electron.onShortcutAction(function (action) {
      executeAction(action);
    });
  }

  global.AZ5Office = {
    registerSkin: function (id, def) {
      skins[id] = def;
    },
    registerContentPack: function (id, pack) {
      if (id && pack) contentPacks[id] = pack;
    },
    enable: function () { setEnabled(true); },
    disable: function () { setEnabled(false); },
    toggle: function () { setEnabled(!state.enabled); },
    toggleBossKey: toggleBossKey,
    setOpacity: setOpacity,
    setSaturation: setSaturation,
    setToneMode: setToneMode,
    setOverlay: setOverlay,
    setIndustry: setIndustry,
    getContentPack: function () { return contentPacks[activeIndustryId] || null; },
    openSettings: openSettings,
    switchApp: switchApp,
    snapToSlot: snapToSlot,
    cycleSlot: cycleSlot,
    startDrawRegion: startDrawRegion,
    deleteDefaultSlot: deleteDefaultSlot,
    restoreDefaultSlots: restoreDefaultSlots,
    getState: function () { return state; },
    getDebugInfo: function () {
      var wm = document.getElementById('wm');
      var wrap = document.getElementById('wrap');
      var wmCs = wm ? global.getComputedStyle(wm) : null;
      var wrapR = wrap ? wrap.getBoundingClientRect() : null;
      return {
        app: state.app,
        industry: activeIndustryId,
        industryPref: state.industry,
        loadedPacks: Object.keys(contentPacks),
        enabled: state.enabled,
        bossHidden: state.bossHidden,
        videoOpacity: state.opacity,
        saturation: state.saturation,
        toneMode: state.toneMode,
        effectiveTone: getEffectiveTone(),
        wmOpacityComputed: wmCs ? parseFloat(wmCs.opacity) : 0,
        wmFormulaExpected: computeWatermarkOpacity(state.opacity),
        activeSlotId: activeSlotId,
        isSnapped: Boolean(activeSlotEl),
        defaultSlotDeleted: Boolean(state.deletedDefaultSlots[state.app]),
        customSlotCount: Array.isArray(state.customSlots[state.app]) ? state.customSlots[state.app].length : 0,
        wrapRect: wrapR ? { left: Math.round(wrapR.left), top: Math.round(wrapR.top), width: Math.round(wrapR.width), height: Math.round(wrapR.height) } : null
      };
    }
  };

  function init() {
    ensureRoot();
    var params = new URLSearchParams(window.location.search || '');
    var modeParam = params.get('mode');
    var appParam = params.get('app');
    var indParam = params.get('industry');
    if (appParam && global.AZ5OfficePresets && global.AZ5OfficePresets.APPS_MAP[appParam]) {
      state.app = appParam;
    }
    if (indParam && (indParam === 'random' || isValidIndustryId(indParam))) {
      state.industry = indParam;
      activeIndustryId = resolveActiveIndustryId(indParam);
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
