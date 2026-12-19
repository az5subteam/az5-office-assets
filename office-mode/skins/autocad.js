/* ==========================================================================
   AZ5 Office Mode — Skin: Autodesk AutoCAD 2024 (1650x1050 Expanded Blueprint)
   ========================================================================== */
(function (global) {
  'use strict';

  var LAYERS = [
    { name: '0', color: '#ffffff' },
    { name: 'A-WALL', color: '#e2e8f0' },
    { name: 'A-DOOR', color: '#facc15' },
    { name: 'A-DIM', color: '#4ade80' },
    { name: 'A-AXIS', color: '#ef4444' }
  ];

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mount(rootEl, api) {
    var pack = api.getContentPack ? api.getContentPack() : null;
    var cadPack = (pack && pack.cad) ? pack.cad : {
      projectTitle: 'TRỤ SỞ VĂN PHÒNG ĐIỀU HÀNH MINH ANH (2026)',
      drawingName: 'MẶT BẰNG BỐ TRÍ CÔNG NĂNG TỔNG THỂ (TRỤC 1–7 / A–E)',
      drawingCode: 'KT-MB01 / REV.03',
      designer: 'KTS. NGUYỄN ĐỨC MINH',
      checker: 'KS. TRẦN VĂN LONG',
      scale: '1:100',
      rooms: [
        'SẢNH ĐÓN TIẾP CHÍNH', 'PHÒNG HỌP ĐIỀU HÀNH', 'KHU LÀM VIỆC MỞ A', 'KHU LÀM VIỆC MỞ B',
        'PHÒNG KẾ TOÁN TÀI CHÍNH', 'PHÒNG KỸ THUẬT & IT', 'KHU LƯU TRỮ HỒ SƠ', 'PHÒNG GIÁM ĐỐC',
        'KHU VỰC PANTRY & NGHỈ', 'SẢNH THANG MÁY', 'CẦU THANG BỘ THOÁT HIỂM', 'KHU WC NAM / NỮ'
      ],
      scheduleTitle: 'BẢNG THỐNG KÊ HẠNG MỤC CỬA & VẬT LIỆU KỸ THUẬT',
      scheduleRows: [
        ['D1', 'Cửa kính cường lực 12mm bản lề sàn', '2200×2400', '02', 'Sảnh chính'],
        ['D2', 'Cửa gỗ công nghiệp chống ẩm MDF', '900×2200', '10', 'Các phòng chức năng'],
        ['W1', 'Vách kính khung nhôm hệ Xingfa 65', '2800×2400', '08', 'Mặt đứng trục A']
      ]
    };

    var orgName = (pack && pack.orgName) || 'CÔNG TY CỔ PHẦN MINH ANH';
    var docDate = (pack && pack.docDate) || '17/12/2026';

    var gridOn = true;
    var activeLayer = '0';
    var activeTool = 'select';
    var camX = 35;
    var camY = 8;
    var camScale = 0.56;
    var mouseX = 820;
    var mouseY = 520;
    var isPanning = false;
    var panStartX = 0;
    var panStartY = 0;
    var spaceHeld = false;
    var lineDrawing = false;
    var lineStart = null;
    var userLines = [];

    var layerOpts = '';
    for (var l = 0; l < LAYERS.length; l++) {
      layerOpts += '<option value="' + LAYERS[l].name + '">' + LAYERS[l].name + '</option>';
    }

    rootEl.innerHTML =
      '<div class="cad-titlebar">' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          '<button class="cad-app-a" id="cad-home-a" title="AutoCAD (Chạm đúp ẩn nhanh)">' + api.getAppIconSvg('autocad') + '</button>' +
          '<div class="cad-qat">' +
            '<button class="cad-qat-btn" title="Mới">' + api.icon('cadNew', 13, '#cbd5e1') + '</button>' +
            '<button class="cad-qat-btn" id="cad-save-btn" title="Lưu DWG (Chạm đúp ẩn nhanh)">' + api.icon('save', 13, '#cbd5e1') + '</button>' +
            '<button class="cad-qat-btn" title="Hoàn tác">' + api.icon('undo', 13, '#cbd5e1') + '</button>' +
            '<button class="cad-qat-btn" title="Làm lại">' + api.icon('redo', 13, '#cbd5e1') + '</button>' +
            '<button class="cad-qat-btn" title="In">' + api.icon('print', 13, '#cbd5e1') + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="font-size:11px;color:#cbd5e1;">Autodesk AutoCAD 2024 — <strong id="cad-doc-title" style="color:#ffffff;">' + escHtml(api.getFilename()) + '</strong></div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="font-size:10.5px;color:#94a3b8;background:#1e232a;padding:2px 10px;border-radius:3px;">Nhập từ khóa hoặc lệnh</span>' +
        '</div>' +
      '</div>' +
      '<div class="cad-ribbon-tabs">' +
        '<button class="cad-rtab active">Home</button>' +
        '<button class="cad-rtab">Insert</button>' +
        '<button class="cad-rtab">Annotate</button>' +
        '<button class="cad-rtab">Parametric</button>' +
        '<button class="cad-rtab">View</button>' +
        '<button class="cad-rtab">Manage</button>' +
        '<button class="cad-rtab">Output</button>' +
      '</div>' +
      '<div class="cad-ribbon">' +
        '<div class="cad-rgroup"><div class="cad-rgroup-body">' +
          '<button class="cad-tool" id="cad-tool-line" data-tool="line">' + api.icon('cadLine', 18, '#38bdf8') + '<span>Line</span></button>' +
          '<button class="cad-tool" data-tool="poly">' + api.icon('cadPline', 18, '#38bdf8') + '<span>Polyline</span></button>' +
          '<button class="cad-tool" data-tool="circle">' + api.icon('cadCircle', 18, '#38bdf8') + '<span>Circle</span></button>' +
          '<button class="cad-tool" data-tool="pan">' + api.icon('cadPan', 18, '#facc15') + '<span>Pan</span></button>' +
        '</div><div class="cad-rgroup-label">Draw &amp; Nav</div></div>' +
        '<div class="cad-rgroup"><div class="cad-rgroup-body">' +
          '<button class="cad-tool" id="cad-zoom-ext-btn" title="Zoom Toàn bộ bản vẽ">' + api.icon('cadZoomExt', 18, '#4ade80') + '<span>Extents</span></button>' +
          '<button class="cad-tool" id="cad-insert-slot-btn" title="Vẽ khung chi tiết mới">' + api.icon('drawBox', 18, '#f59e0b') + '<span>Detail</span></button>' +
          '<div style="display:flex;flex-direction:column;gap:2px;">' +
            '<button class="cad-tool-sm">Trim / Extend</button>' +
            '<button class="cad-tool-sm">Offset / Mirror</button>' +
          '</div>' +
        '</div><div class="cad-rgroup-label">Modify</div></div>' +
        '<div class="cad-rgroup"><div class="cad-rgroup-body">' +
          '<div style="display:flex;flex-direction:column;gap:4px;">' +
            '<select id="cad-layer-select" style="background:#212830;color:#fff;border:1px solid #4b5563;font-size:11px;padding:2px 6px;width:132px;">' + layerOpts + '</select>' +
            '<span style="font-size:10px;color:#94a3b8;">ByLayer • ISO-25 • Scale ' + escHtml(cadPack.scale || '1:100') + '</span>' +
          '</div>' +
        '</div><div class="cad-rgroup-label">Layers &amp; Properties</div></div>' +
      '</div>' +
      '<div class="cad-file-tabs">' +
        '<span class="cad-file-tab">Start</span>' +
        '<span class="cad-file-tab active" id="cad-file-tab-name">' + escHtml(api.getFilename()) + '*</span>' +
      '</div>' +
      '<div class="cad-viewport" id="cad-viewport">' +
        '<canvas class="cad-canvas" id="cad-canvas"></canvas>' +
        '<div class="cad-viewcube">TOP</div>' +
        '<div class="cad-navbar">' +
          '<button class="cad-nav-btn" id="cad-nav-pan" title="Di chuyển bản vẽ (Pan)">' + api.icon('cadPan', 13, '#cbd5e1') + '</button>' +
          '<button class="cad-nav-btn" id="cad-nav-zin" title="Phóng to">' + api.icon('plus', 13, '#cbd5e1') + '</button>' +
          '<button class="cad-nav-btn" id="cad-nav-zout" title="Thu nhỏ">' + api.icon('minus', 13, '#cbd5e1') + '</button>' +
        '</div>' +
        '<div class="cad-ucs">Y ↑<br/>└→ X</div>' +
        '<div class="cad-slot-frame az5-slot" id="cad-detail-slot" data-slot-id="cad-viewport-slot" data-slot-label="Trích đoạn chi tiết CAD" data-video-slot="canvas" style="left:60px;top:76px;width:390px;height:220px;">' +
          '<span class="cad-slot-tag">TRÍCH CHI TIẾT MẶT BẰNG (A-DETAIL)</span>' +
        '</div>' +
        '<div class="cad-activity-palette">' +
          '<div class="cad-pal-head"><span>THÔNG TIN DỰ ÁN &amp; LỊCH SỬ</span></div>' +
          '<div class="cad-pal-search">' + escHtml(cadPack.drawingCode) + ' • ' + escHtml(cadPack.designer) + '</div>' +
          '<div class="cad-pal-list">' +
            '<div class="cad-pal-day">Hôm nay</div>' +
            '<div class="cad-pal-row"><span class="cad-pal-ava">KT</span><div>Cập nhật mặt bằng 12 phân khu</div></div>' +
            '<div class="cad-pal-row"><span class="cad-pal-ava">GS</span><div>Đã rà soát khung tên TCVN</div></div>' +
            '<div class="az5-slot" data-slot-id="cad-activity-slot" data-slot-label="Xem trước CAD Palette" data-video-slot="preview" style="height:125px;border:1px dashed #475569;margin-top:8px;background:#212830;"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cad-cmdline">' +
        '<div class="cad-cmd-log" id="cad-cmd-log">Mở bản vẽ: ' + escHtml(cadPack.drawingName) + ' — Nhập lệnh (L, GRID, ZOOM, E)...</div>' +
        '<div class="cad-cmd-input-row">' +
          '<span style="color:#94a3b8;font-size:11px;">Command:</span>' +
          '<input type="text" class="cad-cmd-input" id="cad-cmd-input" placeholder="Gõ L (Line), GRID, ZOOM, E rồi Enter..."/>' +
        '</div>' +
      '</div>' +
      '<div class="cad-statusbar">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<span id="cad-coords" style="font-family:monospace;color:#cbd5e1;min-width:140px;">1240.0, 680.0, 0.0</span>' +
          '<button class="cad-toggle-pill active" id="cad-btn-grid">GRID</button>' +
          '<button class="cad-toggle-pill active">ORTHO</button>' +
          '<button class="cad-toggle-pill active">OSNAP</button>' +
          '<button class="cad-toggle-pill">LWT</button>' +
        '</div>' +
        '<div id="cad-status-right" style="display:flex;align-items:center;gap:10px;"><span id="cad-zoom-readout">56%</span></div>' +
      '</div>';

    var viewport = document.getElementById('cad-viewport');
    var canvas = document.getElementById('cad-canvas');
    var ctx = canvas.getContext('2d');
    var coordsEl = document.getElementById('cad-coords');
    var zoomEl = document.getElementById('cad-zoom-readout');
    var cmdLog = document.getElementById('cad-cmd-log');
    var cmdInput = document.getElementById('cad-cmd-input');
    var statusRight = document.getElementById('cad-status-right');

    statusRight.insertBefore(api.createStealthBar({ hideOverlaySelect: false }), statusRight.firstChild);
    api.bindTouchBoss(document.getElementById('cad-home-a'));
    api.bindTouchBoss(document.getElementById('cad-save-btn'));

    function toWorld(sx, sy) {
      return { x: (sx - camX) / camScale, y: (sy - camY) / camScale };
    }

    function drawScene() {
      if (!viewport || !canvas) return;
      var w = viewport.clientWidth || 960;
      var h = viewport.clientHeight || 540;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.fillStyle = '#212830';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(camX, camY);
      ctx.scale(camScale, camScale);

      // 1. Engineering Grid (1650 x 1050 world bounds)
      if (gridOn) {
        ctx.lineWidth = 0.8 / camScale;
        for (var gx = 0; gx <= 1700; gx += 50) {
          ctx.strokeStyle = (gx % 250 === 0) ? '#313d4b' : '#26303b';
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 1080); ctx.stroke();
        }
        for (var gy = 0; gy <= 1080; gy += 50) {
          ctx.strokeStyle = (gy % 250 === 0) ? '#313d4b' : '#26303b';
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(1700, gy); ctx.stroke();
        }
      }

      // 2. Axes 1-7 (vertical) & A-E (horizontal)
      var axesX = [120, 340, 560, 780, 1020, 1260, 1500];
      var axesY = [110, 310, 530, 750, 940];
      var axisYLabels = ['A', 'B', 'C', 'D', 'E'];

      ctx.setLineDash([12, 6, 3, 6]);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1 / camScale;
      ctx.font = '11px monospace';
      for (var ax = 0; ax < axesX.length; ax++) {
        ctx.beginPath(); ctx.moveTo(axesX[ax], 65); ctx.lineTo(axesX[ax], 985); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(axesX[ax], 48, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#f87171';
        ctx.textAlign = 'center';
        ctx.fillText(String(ax + 1), axesX[ax], 52);
        ctx.setLineDash([12, 6, 3, 6]);
      }
      for (var ay = 0; ay < axesY.length; ay++) {
        ctx.beginPath(); ctx.moveTo(75, axesY[ay]); ctx.lineTo(1545, axesY[ay]); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(54, axesY[ay], 13, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#f87171';
        ctx.textAlign = 'center';
        ctx.fillText(axisYLabels[ay], 54, axesY[ay] + 4);
        ctx.setLineDash([12, 6, 3, 6]);
      }
      ctx.setLineDash([]);

      // 3. Outer & Interior Architectural Double Walls
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.4 / camScale;
      ctx.strokeRect(120, 110, 1380, 830);
      ctx.lineWidth = 1.4 / camScale;
      ctx.strokeRect(130, 120, 1360, 810);

      // Partition grid dividing 12 functional rooms (4 cols x 3 rows)
      var colBounds = [120, 460, 780, 1140, 1500];
      var rowBounds = [110, 380, 660, 940];
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5 / camScale;
      for (var cb = 1; cb < colBounds.length - 1; cb++) {
        ctx.beginPath(); ctx.moveTo(colBounds[cb], 110); ctx.lineTo(colBounds[cb], 940); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(colBounds[cb] + 6, 110); ctx.lineTo(colBounds[cb] + 6, 940); ctx.stroke();
      }
      for (var rb = 1; rb < rowBounds.length - 1; rb++) {
        ctx.beginPath(); ctx.moveTo(120, rowBounds[rb]); ctx.lineTo(1500, rowBounds[rb]); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(120, rowBounds[rb] + 6); ctx.lineTo(1500, rowBounds[rb] + 6); ctx.stroke();
      }

      // Swing doors (yellow arcs) & structural columns
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.1 / camScale;
      for (var dc = 0; dc < 3; dc++) {
        for (var dr = 0; dr < 2; dr++) {
          var dx = colBounds[dc + 1];
          var dy = rowBounds[dr] + 130;
          ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + 38, dy); ctx.stroke();
          ctx.beginPath(); ctx.arc(dx, dy, 38, 0, Math.PI / 2); ctx.stroke();
        }
      }

      // Columns at axis intersections
      ctx.fillStyle = '#94a3b8';
      for (var cxI = 0; cxI < axesX.length; cxI++) {
        for (var cyI = 0; cyI < axesY.length; cyI++) {
          ctx.fillRect(axesX[cxI] - 7, axesY[cyI] - 7, 14, 14);
        }
      }

      // Staircase block inside center corridor zone
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1 / camScale;
      ctx.strokeRect(800, 410, 140, 210);
      for (var st = 0; st < 12; st++) {
        ctx.beginPath(); ctx.moveTo(800, 425 + st * 15); ctx.lineTo(940, 425 + st * 15); ctx.stroke();
      }

      // 4. 12 Room Labels + Area tags from pack.cad.rooms
      var rooms = cadPack.rooms || [];
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      var rIdx = 0;
      for (var rRow = 0; rRow < 3; rRow++) {
        for (var rCol = 0; rCol < 4; rCol++) {
          var rx = (colBounds[rCol] + colBounds[rCol + 1]) / 2;
          var ry = (rowBounds[rRow] + rowBounds[rRow + 1]) / 2;
          var rLabel = rooms[rIdx] || ('KHU CHỨC NĂNG ' + (rIdx + 1));
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(rLabel, rx, ry - 4);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px monospace';
          ctx.fillText('S=' + (42 + rIdx * 6) + '.5m2 | COS +0.000', rx, ry + 14);
          ctx.font = 'bold 12px monospace';
          rIdx++;
        }
      }

      // 5. Dimensions (A-DIM green)
      ctx.strokeStyle = '#4ade80';
      ctx.fillStyle = '#4ade80';
      ctx.lineWidth = 1 / camScale;
      ctx.font = '11px monospace';
      ctx.beginPath(); ctx.moveTo(120, 975); ctx.lineTo(1500, 975); ctx.stroke();
      var dimVals = ['3600', '4200', '4800', '4200'];
      for (var dm = 0; dm < dimVals.length; dm++) {
        var mx = (colBounds[dm] + colBounds[dm + 1]) / 2;
        ctx.fillText(dimVals[dm], mx, 970);
      }

      // 6. Schedule Table (Bottom-Left outside perimeter)
      var schedRows = cadPack.scheduleRows || [];
      var tblX = 120, tblY = 1005, tblW = 760, rowH = 24;
      ctx.strokeStyle = '#60a5fa';
      ctx.fillStyle = '#93c5fd';
      ctx.textAlign = 'left';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(cadPack.scheduleTitle || 'BẢNG THỐNG KÊ HẠNG MỤC', tblX, tblY - 6);
      ctx.strokeRect(tblX, tblY, tblW, (schedRows.length + 1) * rowH);
      ctx.font = '10px monospace';
      for (var sr = 0; sr < schedRows.length; sr++) {
        var yPos = tblY + (sr + 1) * rowH;
        ctx.beginPath(); ctx.moveTo(tblX, yPos); ctx.lineTo(tblX + tblW, yPos); ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(schedRows[sr].join('  |  '), tblX + 10, yPos + 16);
      }

      // 7. Standard TCVN Title Block (Bottom-Right)
      var tbX = 1030, tbY = 1005, tbW = 470, tbH = 148;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.8 / camScale;
      ctx.strokeRect(tbX, tbY, tbW, tbH);
      ctx.lineWidth = 1 / camScale;
      ctx.beginPath(); ctx.moveTo(tbX, tbY + 34); ctx.lineTo(tbX + tbW, tbY + 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tbX, tbY + 78); ctx.lineTo(tbX + tbW, tbY + 78); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tbX, tbY + 114); ctx.lineTo(tbX + tbW, tbY + 114); ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('ĐƠN VỊ: ' + orgName, tbX + 10, tbY + 21);
      ctx.fillStyle = '#facc15';
      ctx.fillText('DỰ ÁN: ' + (cadPack.projectTitle || '').slice(0, 46), tbX + 10, tbY + 56);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '10.5px monospace';
      ctx.fillText('BẢN VẼ: ' + (cadPack.drawingName || '').slice(0, 48), tbX + 10, tbY + 99);
      ctx.fillText('MÃ: ' + (cadPack.drawingCode || '') + '  |  TK: ' + (cadPack.designer || '') + '  |  TL ' + (cadPack.scale || '1:100') + '  |  ' + docDate, tbX + 10, tbY + 135);

      // 8. User drawn lines
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6 / camScale;
      for (var ul = 0; ul < userLines.length; ul++) {
        var ln = userLines[ul];
        ctx.beginPath(); ctx.moveTo(ln.x1, ln.y1); ctx.lineTo(ln.x2, ln.y2); ctx.stroke();
      }
      if (lineDrawing && lineStart) {
        var wp = toWorld(mouseX, mouseY);
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(lineStart.x, lineStart.y); ctx.lineTo(wp.x, wp.y); ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.restore();

      // 9. Crosshair cursor in viewport space
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(mouseX, 0); ctx.lineTo(mouseX, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, mouseY); ctx.lineTo(w, mouseY); ctx.stroke();
      ctx.strokeRect(mouseX - 4, mouseY - 4, 8, 8);
    }

    function runCommand(cmd) {
      var c = String(cmd || '').trim().toUpperCase();
      if (!c) return;
      if (c === 'L' || c === 'LINE') {
        activeTool = 'line';
        cmdLog.textContent = 'LINE: Bấm điểm đầu trên vùng bản vẽ để vẽ đoạn thẳng (ESC để hủy).';
      } else if (c === 'GRID') {
        gridOn = !gridOn;
        document.getElementById('cad-btn-grid').classList.toggle('active', gridOn);
        cmdLog.textContent = 'GRID: ' + (gridOn ? 'ON' : 'OFF');
        drawScene();
      } else if (c === 'E' || c === 'ZOOM' || c === 'Z') {
        camX = 20; camY = 10; camScale = 0.56;
        if (zoomEl) zoomEl.textContent = Math.round(camScale * 100) + '%';
        cmdLog.textContent = 'ZOOM Extents: Đã căn toàn bộ mặt bằng 12 khu & khung tên.';
        drawScene();
      } else {
        cmdLog.textContent = 'Lệnh "' + c + '" đã thực thi — Sẵn sàng.';
      }
    }

    viewport.addEventListener('mousemove', function (e) {
      var rect = viewport.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      if (isPanning) {
        camX = e.clientX - panStartX;
        camY = e.clientY - panStartY;
      }
      var wp = toWorld(mouseX, mouseY);
      if (coordsEl) coordsEl.textContent = wp.x.toFixed(1) + ', ' + wp.y.toFixed(1) + ', 0.0';
      drawScene();
    });

    viewport.addEventListener('mousedown', function (e) {
      if (e.button === 1 || spaceHeld || activeTool === 'pan') {
        isPanning = true;
        panStartX = e.clientX - camX;
        panStartY = e.clientY - camY;
        return;
      }
      if (activeTool === 'line' && e.button === 0) {
        var rect = viewport.getBoundingClientRect();
        var wp = toWorld(e.clientX - rect.left, e.clientY - rect.top);
        if (!lineDrawing) {
          lineDrawing = true;
          lineStart = wp;
        } else {
          userLines.push({ x1: lineStart.x, y1: lineStart.y, x2: wp.x, y2: wp.y });
          lineDrawing = false;
          lineStart = null;
          drawScene();
        }
      }
    });

    global.addEventListener('mouseup', function () { isPanning = false; });

    viewport.addEventListener('wheel', function (e) {
      e.preventDefault();
      var rect = viewport.getBoundingClientRect();
      var sx = e.clientX - rect.left;
      var sy = e.clientY - rect.top;
      var wx = (sx - camX) / camScale;
      var wy = (sy - camY) / camScale;
      var factor = e.deltaY < 0 ? 1.12 : 0.89;
      camScale = Math.max(0.32, Math.min(3.2, camScale * factor));
      camX = sx - wx * camScale;
      camY = sy - wy * camScale;
      if (zoomEl) zoomEl.textContent = Math.round(camScale * 100) + '%';
      drawScene();
    }, { passive: false });

    document.getElementById('cad-btn-grid').addEventListener('click', function () { runCommand('GRID'); });
    document.getElementById('cad-zoom-ext-btn').addEventListener('click', function () { runCommand('E'); });
    document.getElementById('cad-insert-slot-btn').addEventListener('click', function () { api.startDrawRegion(); });
    document.getElementById('cad-nav-pan').addEventListener('click', function () { activeTool = 'pan'; });
    document.getElementById('cad-nav-zin').addEventListener('click', function () { camScale = Math.min(3.2, camScale * 1.18); drawScene(); });
    document.getElementById('cad-nav-zout').addEventListener('click', function () { camScale = Math.max(0.32, camScale * 0.85); drawScene(); });

    var toolBtns = rootEl.querySelectorAll('.cad-tool[data-tool]');
    for (var tb = 0; tb < toolBtns.length; tb++) {
      toolBtns[tb].addEventListener('click', function () {
        activeTool = this.getAttribute('data-tool');
        lineDrawing = false;
      });
    }

    if (cmdInput) {
      cmdInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          runCommand(cmdInput.value);
          cmdInput.value = '';
        }
      });
    }

    setTimeout(drawScene, 30);
    api.syncSlots();

    return {
      customSlotHost: viewport,
      dragBarTitle: 'Khung trích bản vẽ CAD',
      createCustomSlot: function () { return null; },
      onStateChange: function () {
        var dt = document.getElementById('cad-doc-title');
        var ft = document.getElementById('cad-file-tab-name');
        if (dt) dt.textContent = api.getFilename();
        if (ft) ft.textContent = api.getFilename() + '*';
      },
      unmount: function () {}
    };
  }

  global.AZ5Office.registerSkin('autocad', {
    id: 'autocad',
    name: 'Autodesk AutoCAD',
    themeTone: 'dark',
    defaultBg: '#212830',
    mount: mount
  });
})(window);
