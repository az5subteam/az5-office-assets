(function (global) {
  'use strict';

  global.AZ5Office.registerSkin('autocad', {
    mount: function (container, api) {
      var gridOn = true;
      var snapOn = true;
      var orthoOn = false;

      var el = document.createElement('div');
      el.className = 'skin-autocad';
      el.innerHTML =
        '<div class="cad-titlebar">' +
          '<div style="display:flex;align-items:center;gap:8px">' +
            '<span class="cad-app-a" id="cad-boss-btn" title="AutoCAD Menu (Chạm để ẩn video nhanh)">A</span>' +
            '<span style="font-size:12px;color:#e2e8f0;font-weight:600;cursor:pointer" data-az5-filename title="Nhấn đúp để ẩn video nhanh"></span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<span class="az5-hide-sm" style="font-size:11px;color:#94a3b8">Drafting &amp; Annotation</span>' +
            '<button type="button" class="az5-stealth-btn" id="cad-switch-btn" title="Đổi ứng dụng">⇄</button>' +
            '<button type="button" class="az5-stealth-btn" id="cad-cfg-btn" title="Cài đặt">⚙</button>' +
          '</div>' +
        '</div>' +
        '<div class="cad-ribbon">' +
          '<button type="button" class="cad-tool active" data-cmd="LINE">╱ Line</button>' +
          '<button type="button" class="cad-tool" data-cmd="PLINE">⌇ Polyline</button>' +
          '<button type="button" class="cad-tool" data-cmd="CIRCLE">◯ Circle</button>' +
          '<button type="button" class="cad-tool" data-cmd="ARC">⌒ Arc</button>' +
          '<button type="button" class="cad-tool" data-cmd="MOVE">✥ Move</button>' +
          '<button type="button" class="cad-tool" data-cmd="COPY">⧉ Copy</button>' +
          '<button type="button" class="cad-tool" data-cmd="TRIM">✂ Trim</button>' +
          '<button type="button" class="cad-tool" data-cmd="DIM">↔ Dimension</button>' +
          '<button type="button" class="cad-tool" data-cmd="ZOOM">🔍 Zoom Extents</button>' +
        '</div>' +
        '<div class="cad-viewport grid-on" id="cad-viewport">' +
          '<svg class="cad-drawing-svg" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice">' +
            '<g stroke="#38bdf8" stroke-width="1.2" fill="none">' +
              '<rect x="70" y="60" width="380" height="270"/>' +
              '<rect x="78" y="68" width="364" height="254" stroke-opacity="0.5"/>' +
              '<line x1="250" y1="60" x2="250" y2="330"/>' +
              '<line x1="70" y1="195" x2="250" y2="195"/>' +
              '<circle cx="160" cy="128" r="34" stroke="#facc15" stroke-dasharray="5,3"/>' +
              '<path d="M 250 165 A 42 42 0 0 1 292 123" stroke="#4ade80"/>' +
            '</g>' +
            '<g stroke="#94a3b8" stroke-width="0.8" fill="#94a3b8" font-family="Consolas,monospace" font-size="11">' +
              '<line x1="70" y1="42" x2="450" y2="42"/>' +
              '<text x="260" y="36" text-anchor="middle">12,400 mm</text>' +
              '<line x1="48" y1="60" x2="48" y2="330"/>' +
              '<text x="38" y="200" text-anchor="middle" transform="rotate(-90 38 200)">8,800 mm</text>' +
              '<text x="90" y="365" fill="#64748b">UCS: WORLD  |  SCALE 1:100  |  LAYER: A-WALL-INT</text>' +
            '</g>' +
          '</svg>' +
        '</div>' +
        '<div class="cad-cmdline">' +
          '<div class="cad-cmd-log" id="cad-cmd-log">' +
            '<div>AutoCAD 2026 — Regenerating model... Done.</div>' +
            '<div>Command: _OPEN Drawing loaded. Type HELP, LINE, CIRCLE, GRID, ZOOM, CLEAR.</div>' +
          '</div>' +
          '<div class="cad-cmd-input-row">' +
            '<span style="color:#60a5fa;font-weight:700">Command:</span>' +
            '<input type="text" class="cad-cmd-input" id="cad-cmd-input" placeholder="Nhập lệnh CAD (VD: LINE, GRID, ZOOM, HELP) rồi nhấn Enter...">' +
          '</div>' +
        '</div>' +
        '<div class="cad-statusbar">' +
          '<div style="display:flex;align-items:center;gap:6px">' +
            '<span class="az5-hide-sm" style="font-family:Consolas,monospace" id="cad-coords">1240.50, 860.00, 0.00</span>' +
            '<button type="button" class="cad-toggle-pill on" id="cad-pill-model">MODEL</button>' +
            '<button type="button" class="cad-toggle-pill on" id="cad-pill-grid">GRID</button>' +
            '<button type="button" class="cad-toggle-pill on az5-hide-sm" id="cad-pill-snap">SNAP</button>' +
            '<button type="button" class="cad-toggle-pill az5-hide-sm" id="cad-pill-ortho">ORTHO</button>' +
          '</div>' +
          '<div id="cad-status-right"></div>' +
        '</div>';

      container.appendChild(el);

      var viewportEl = el.querySelector('#cad-viewport');
      var cmdLogEl = el.querySelector('#cad-cmd-log');
      var cmdInputEl = el.querySelector('#cad-cmd-input');
      var coordsEl = el.querySelector('#cad-coords');
      var gridPill = el.querySelector('#cad-pill-grid');
      var snapPill = el.querySelector('#cad-pill-snap');
      var orthoPill = el.querySelector('#cad-pill-ortho');
      var statusRightEl = el.querySelector('#cad-status-right');

      statusRightEl.appendChild(api.createStealthBar({ bossLabel: 'VPORT' }));

      el.querySelector('#cad-boss-btn').addEventListener('click', function () { api.toggleBossKey(); });
      el.querySelector('#cad-cfg-btn').addEventListener('click', function () { api.openSettings(); });
      el.querySelector('#cad-switch-btn').addEventListener('click', function () { api.cycleApp(); });
      api.bindTouchBoss(el.querySelector('[data-az5-filename]'));

      function appendLog(line) {
        var d = document.createElement('div');
        d.textContent = line;
        cmdLogEl.appendChild(d);
        cmdLogEl.scrollTop = cmdLogEl.scrollHeight;
      }

      function toggleGrid(next) {
        gridOn = typeof next === 'boolean' ? next : !gridOn;
        viewportEl.classList.toggle('grid-on', gridOn);
        gridPill.classList.toggle('on', gridOn);
        appendLog('Command: _GRID -> ' + (gridOn ? '<Grid on>' : '<Grid off>'));
      }

      function runCadCommand(raw) {
        var cmd = String(raw || '').trim().toUpperCase();
        if (!cmd) return;
        appendLog('Command: ' + cmd);
        if (cmd === 'GRID') {
          toggleGrid();
        } else if (cmd === 'SNAP') {
          snapOn = !snapOn;
          snapPill.classList.toggle('on', snapOn);
          appendLog('SNAP -> ' + (snapOn ? '<Snap on>' : '<Snap off>'));
        } else if (cmd === 'ORTHO') {
          orthoOn = !orthoOn;
          orthoPill.classList.toggle('on', orthoOn);
          appendLog('ORTHO -> ' + (orthoOn ? '<Ortho on>' : '<Ortho off>'));
        } else if (cmd === 'LINE' || cmd === 'L') {
          appendLog('LINE Specify first point: 0,0 -> Specify next point or [Undo]:');
        } else if (cmd === 'CIRCLE' || cmd === 'C') {
          appendLog('CIRCLE Specify center point for circle or [3P/2P/Ttr]:');
        } else if (cmd === 'ZOOM' || cmd === 'Z') {
          appendLog('ZOOM All/Center/Dynamic/Extents/Previous/Scale -> Extents applied.');
        } else if (cmd === 'CLEAR' || cmd === 'CLS') {
          cmdLogEl.innerHTML = '';
        } else if (cmd === 'HELP') {
          appendLog('Supported: LINE, CIRCLE, PLINE, ARC, MOVE, COPY, TRIM, DIM, GRID, SNAP, ORTHO, ZOOM, CLEAR');
        } else {
          appendLog('_' + cmd + ' Specify object or press Enter to confirm.');
        }
      }

      cmdInputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          runCadCommand(cmdInputEl.value);
          cmdInputEl.value = '';
        }
      });

      var toolBtns = el.querySelectorAll('.cad-tool');
      for (var i = 0; i < toolBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            for (var j = 0; j < toolBtns.length; j++) toolBtns[j].classList.remove('active');
            btn.classList.add('active');
            runCadCommand(btn.getAttribute('data-cmd'));
          });
        })(toolBtns[i]);
      }

      gridPill.addEventListener('click', function () { toggleGrid(); });
      snapPill.addEventListener('click', function () { runCadCommand('SNAP'); });
      orthoPill.addEventListener('click', function () { runCadCommand('ORTHO'); });

      viewportEl.addEventListener('mousemove', function (e) {
        var r = viewportEl.getBoundingClientRect();
        var x = ((e.clientX - r.left) * 2.5).toFixed(2);
        var y = ((r.bottom - e.clientY) * 2.5).toFixed(2);
        coordsEl.textContent = x + ', ' + y + ', 0.00';
      });

      return {
        videoSlot: viewportEl,
        dragBarTitle: 'Viewport 1 — [Top] [2D Wireframe]',
        darkBox: true
      };
    }
  });
})(window);
