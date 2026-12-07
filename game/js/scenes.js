// scenes.js — the one scene of Coral Tide Market: its hotspots, their
// positions, labels and what each one does when clicked.
(function () {
  'use strict';

  // Hotspot geometry is fixed (1280x720 canvas); labels are drawn big so a
  // judge can read them in the cover shot.
  var HOTSPOTS = [
    {
      id: 'stall', label: 'BAIT STALL', sub: 'fresh bait',
      x: 60, y: 300, w: 290, h: 240,
      cx: 205, cy: 470,
      hint: 'A stall piled with jars of wriggling bait.',
    },
    {
      id: 'fisher', label: 'OLD BRAM', sub: 'the fisher',
      x: 520, y: 300, w: 260, h: 240,
      cx: 650, cy: 470,
      hint: 'Old Bram leans on his rod, guarding his hut door.',
    },
    {
      id: 'pier', label: 'FISHING PIER', sub: 'cast a line',
      x: 950, y: 300, w: 300, h: 250,
      cx: 1100, cy: 470,
      hint: 'The pier reaches into the bright aqua water.',
    },
  ];

  function hotspotAt(px, py) {
    for (var i = 0; i < HOTSPOTS.length; i++) {
      var h = HOTSPOTS[i];
      if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
    }
    return null;
  }

  function drawHotspotLabels(ctx, hoverId, highlightId, t) {
    for (var i = 0; i < HOTSPOTS.length; i++) {
      var h = HOTSPOTS[i];
      var active = (h.id === hoverId) || (h.id === highlightId);
      var pulse = active ? 1 + Math.sin(t * 3) * 0.06 : 1;
      var labelY = h.y + 8;
      ctx.save();
      ctx.translate(h.cx, labelY);
      ctx.scale(pulse, pulse);
      // Dark pill behind the label so white text stays readable on sky/sea.
      ctx.fillStyle = active ? 'rgba(255, 122, 92, 0.95)' : 'rgba(6, 34, 43, 0.78)';
      var w = ctx.measureText(h.label).width;
      ctx.font = 'bold 26px Georgia, serif';
      w = ctx.measureText(h.label).width;
      CoralArt.rr(ctx, -w / 2 - 16, -22, w + 32, 36, 18);
      ctx.fill();
      ctx.strokeStyle = active ? '#ffd65a' : 'rgba(255,255,255,0.6)';
      ctx.lineWidth = active ? 3 : 2;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(h.label, 0, -3);
      ctx.fillStyle = active ? '#fff3c4' : '#cdeee6';
      ctx.font = '16px Georgia, serif';
      ctx.fillText(h.sub, 0, 34);
      ctx.restore();
      // A dashed outline marks the clickable zone when it is hot.
      if (active) {
        ctx.save();
        ctx.strokeStyle = '#ffd65a'; ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        CoralArt.rr(ctx, h.x, h.y, h.w, h.h, 18);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  window.CoralScenes = { HOTSPOTS: HOTSPOTS, hotspotAt: hotspotAt, drawHotspotLabels: drawHotspotLabels };
})();
