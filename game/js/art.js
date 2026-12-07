// art.js — Coral Tide Market: the whole painted scene, drawn procedurally.
// Palette: coral (#ff7a5c), aqua (#2ec4b6), deep sea (#06222b), sand (#ffd9a0),
// sun gold (#ffc94d). No images, no network: every pixel comes from canvas calls.
// A tiny seeded generator keeps the speckle texture identical on every load.
(function () {
  'use strict';

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Sky: dawn gradient, low sun, drifting cloud bands.
  function drawSky(ctx, W) {
    var g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#ff9e7d');
    g.addColorStop(0.45, '#ffb98a');
    g.addColorStop(0.8, '#ffe3b3');
    g.addColorStop(1, '#cdeee6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 300);
    // Sun with halo.
    var halo = ctx.createRadialGradient(1060, 96, 8, 1060, 96, 120);
    halo.addColorStop(0, 'rgba(255, 214, 90, 0.95)');
    halo.addColorStop(0.4, 'rgba(255, 190, 90, 0.45)');
    halo.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(920, 0, 280, 240);
    ctx.fillStyle = '#ffd65a';
    ctx.beginPath(); ctx.arc(1060, 96, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(1060, 96, 32, 0, Math.PI * 2); ctx.fill();
    // Clouds.
    ctx.fillStyle = 'rgba(255, 250, 240, 0.85)';
    var clouds = [[150, 70, 150], [430, 46, 110], [760, 84, 130], [210, 150, 90], [980, 180, 120]];
    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      ctx.beginPath();
      ctx.ellipse(c[0], c[1], c[2], 20, 0, 0, Math.PI * 2);
      ctx.ellipse(c[0] + 52, c[1] + 8, c[2] * 0.6, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Distant headland, boats and gulls on the horizon.
  function drawHorizon(ctx, W) {
    ctx.fillStyle = '#3d8f8a';
    ctx.beginPath();
    ctx.moveTo(0, 262); ctx.lineTo(180, 210); ctx.lineTo(330, 256);
    ctx.lineTo(520, 232); ctx.lineTo(700, 264); ctx.lineTo(1280, 238);
    ctx.lineTo(1280, 300); ctx.lineTo(0, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a6f6b';
    ctx.beginPath();
    ctx.moveTo(0, 282); ctx.lineTo(240, 252); ctx.lineTo(560, 282);
    ctx.lineTo(900, 258); ctx.lineTo(1280, 284); ctx.lineTo(1280, 300);
    ctx.lineTo(0, 300); ctx.closePath(); ctx.fill();
    // Two little sailboats.
    drawBoat(ctx, 420, 268, 0.7);
    drawBoat(ctx, 1130, 262, 0.55);
    // Gulls.
    ctx.strokeStyle = '#1e4a48'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    var gulls = [[300, 90], [352, 116], [620, 70], [700, 104]];
    for (var i = 0; i < gulls.length; i++) {
      var x = gulls[i][0], y = gulls[i][1];
      ctx.beginPath();
      ctx.moveTo(x - 12, y); ctx.quadraticCurveTo(x - 4, y - 9, x, y);
      ctx.quadraticCurveTo(x + 4, y - 9, x + 12, y);
      ctx.stroke();
    }
  }

  function drawBoat(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#7a4a2b';
    ctx.beginPath();
    ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, 14); ctx.lineTo(-22, 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5d3419'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.stroke();
    ctx.fillStyle = '#fff2d8';
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -4); ctx.lineTo(24, -4); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // The sea: layered aqua bands, sparkle, gentle wave lines.
  function drawSea(ctx, W, t) {
    var g = ctx.createLinearGradient(0, 300, 0, 560);
    g.addColorStop(0, '#37c8bb');
    g.addColorStop(0.5, '#1d9aa0');
    g.addColorStop(1, '#0a5e74');
    ctx.fillStyle = g;
    ctx.fillRect(0, 300, W, 260);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 3;
    for (var r = 0; r < 5; r++) {
      var y = 322 + r * 46;
      ctx.beginPath();
      for (var x = 0; x <= W; x += 16) {
        var yy = y + Math.sin((x + t * 40) / 90 + r * 1.7) * 5;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    // Sparkles, seeded so the shot is identical every time.
    var rnd = mulberry32(20261207);
    for (var i = 0; i < 90; i++) {
      var sx = rnd() * W, sy = 306 + rnd() * 240;
      ctx.fillStyle = 'rgba(255, 255, 255,' + (0.15 + rnd() * 0.35).toFixed(2) + ')';
      ctx.fillRect(sx, sy, 3 + rnd() * 5, 2);
    }
  }

  // Wooden boardwalk along the bottom of the scene.
  function drawBoardwalk(ctx, W) {
    ctx.fillStyle = '#8a5a33';
    ctx.fillRect(0, 470, W, 90);
    ctx.fillStyle = '#a9743f';
    for (var x = 0; x < W; x += 64) ctx.fillRect(x, 470, 58, 90);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    for (var x = 0; x < W; x += 64) ctx.fillRect(x + 58, 470, 6, 90);
    ctx.fillStyle = '#6e4525';
    ctx.fillRect(0, 470, W, 8);
    ctx.fillRect(0, 552, W, 8);
  }

  // The bait stall: striped awning, crates, jars, hanging sign.
  function drawBaitStall(ctx, x, y) {
    // Posts.
    ctx.fillStyle = '#6e4525';
    ctx.fillRect(x - 118, y - 8, 12, 150);
    ctx.fillRect(x + 106, y - 8, 12, 150);
    // Counter.
    ctx.fillStyle = '#9c6a38';
    rr(ctx, x - 128, y + 96, 256, 52, 8); ctx.fill();
    ctx.fillStyle = '#7a4e26';
    ctx.fillRect(x - 128, y + 96, 256, 10);
    // Striped awning.
    var stripes = ['#ff7a5c', '#fff2d8'];
    for (var i = 0; i < 8; i++) {
      ctx.fillStyle = stripes[i % 2];
      ctx.beginPath();
      ctx.moveTo(x - 140 + i * 35, y - 66);
      ctx.lineTo(x - 105 + i * 35, y - 66);
      ctx.lineTo(x - 105 + i * 35, y - 8);
      ctx.lineTo(x - 140 + i * 35, y - 8);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#e85d43';
    ctx.fillRect(x - 140, y - 72, 280, 10);
    // Jars of bait on the counter.
    var jars = ['#ffb347', '#7dd8c3', '#ff8fa3'];
    for (var j = 0; j < 3; j++) {
      ctx.fillStyle = jars[j];
      rr(ctx, x - 96 + j * 62, y + 52, 40, 44, 8); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(x - 90 + j * 62, y + 58, 8, 30);
      ctx.fillStyle = '#5d3419';
      ctx.fillRect(x - 96 + j * 62, y + 44, 40, 10);
    }
    // Hanging sign.
    ctx.fillStyle = '#3d2b1f';
    rr(ctx, x - 62, y - 34, 124, 34, 8); ctx.fill();
    ctx.fillStyle = '#ffd65a';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('BAIT', x, y - 16);
  }

  // The fisher's hut: coral walls, thatch roof, a door that swings open when solved.
  function drawHut(ctx, x, y, doorOpen, solvedGlow) {
    ctx.fillStyle = '#ff8a6b';
    ctx.beginPath();
    ctx.moveTo(x - 150, y + 120); ctx.lineTo(x - 150, y - 40);
    ctx.lineTo(x, y - 120); ctx.lineTo(x + 150, y - 40); ctx.lineTo(x + 150, y + 120);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e56a4e';
    ctx.beginPath();
    ctx.moveTo(x - 150, y - 40); ctx.lineTo(x, y - 120); ctx.lineTo(x + 150, y - 40);
    ctx.lineTo(x + 150, y - 18); ctx.lineTo(x, y - 98); ctx.lineTo(x - 150, y - 18);
    ctx.closePath(); ctx.fill();
    // Thatch roof.
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.moveTo(x - 178, y - 34); ctx.lineTo(x, y - 148); ctx.lineTo(x + 178, y - 34);
    ctx.lineTo(x + 158, y - 22); ctx.lineTo(x, y - 122); ctx.lineTo(x - 158, y - 22);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b98a2e'; ctx.lineWidth = 2;
    for (var i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 44, y - 132 + Math.abs(i) * 16);
      ctx.lineTo(x + i * 44, y - 40); ctx.stroke();
    }
    // Round window with coral frame.
    ctx.fillStyle = '#fff2d8';
    ctx.beginPath(); ctx.arc(x + 92, y + 8, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2ec4b6';
    ctx.beginPath(); ctx.arc(x + 92, y + 8, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff2d8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 70, y + 8); ctx.lineTo(x + 114, y + 8);
    ctx.moveTo(x + 92, y - 14); ctx.lineTo(x + 92, y + 30); ctx.stroke();
    // Door: closed brown planks, or open with warm gold light spilling out.
    if (doorOpen) {
      var glow = ctx.createRadialGradient(x - 40, y + 70, 6, x - 40, y + 70, 130);
      glow.addColorStop(0, 'rgba(255, 214, 90, 0.95)');
      glow.addColorStop(1, 'rgba(255, 214, 90, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 170, y - 60, 260, 200);
      ctx.fillStyle = '#ffd65a';
      rr(ctx, x - 78, y + 6, 76, 114, 6); ctx.fill();
      ctx.fillStyle = '#fff3c4';
      rr(ctx, x - 68, y + 16, 56, 94, 4); ctx.fill();
      // The brass key, hanging in the doorway light.
      ctx.fillStyle = '#c99700';
      ctx.beginPath(); ctx.arc(x - 40, y + 46, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd65a';
      ctx.beginPath(); ctx.arc(x - 40, y + 46, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - 46, y + 52, 12, 34);
      ctx.fillRect(x - 46, y + 72, 22, 7);
      ctx.fillRect(x - 46, y + 82, 18, 7);
    } else {
      ctx.fillStyle = '#5d3419';
      rr(ctx, x - 78, y + 6, 76, 114, 6); ctx.fill();
      ctx.fillStyle = '#7a4a2b';
      ctx.fillRect(x - 70, y + 14, 60, 98);
      ctx.strokeStyle = '#4a2a12'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 50, y + 14); ctx.lineTo(x - 50, y + 112);
      ctx.moveTo(x - 30, y + 14); ctx.lineTo(x - 30, y + 112); ctx.stroke();
      ctx.fillStyle = '#ffd65a';
      ctx.beginPath(); ctx.arc(x - 14, y + 64, 7, 0, Math.PI * 2); ctx.fill();
    }
    if (solvedGlow) {
      ctx.fillStyle = 'rgba(255, 214, 90, 0.25)';
      ctx.beginPath(); ctx.arc(x, y, 170, 0, Math.PI * 2); ctx.fill();
    }
  }

  // The pier: planks jutting into the sea on the right, with a bobber and rope.
  function drawPier(ctx, x, y, bobbing, splash) {
    ctx.fillStyle = '#6e4525';
    ctx.fillRect(x - 8, y - 6, 14, 130);
    ctx.fillRect(x + 96, y - 6, 14, 130);
    ctx.fillStyle = '#8a5a33';
    for (var i = 0; i < 5; i++) ctx.fillRect(x - 26 + i * 34, y - 14, 30, 132);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    for (var j = 0; j < 5; j++) ctx.fillRect(x - 26 + j * 34 + 28, y - 14, 4, 132);
    // Rope coil.
    ctx.strokeStyle = '#d8b98a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x + 30, y + 8, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 30, y + 8, 12, 0, Math.PI * 2); ctx.stroke();
    // Bobber in the water, bobbing with time.
    var by = y + 128 + Math.sin(bobbing) * 4;
    ctx.strokeStyle = '#3d2b1f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 60, y + 20); ctx.lineTo(x + 60, by); ctx.stroke();
    ctx.fillStyle = '#ff5a3c';
    ctx.beginPath(); ctx.arc(x + 60, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff2d8';
    ctx.fillRect(x + 50, by - 3, 20, 6);
    // Splash rings when a fish is being caught.
    if (splash > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,' + Math.min(0.9, splash).toFixed(2) + ')';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(x + 60, by + 6, 18 + (1 - splash) * 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 60, by + 6, 8 + (1 - splash) * 26, 0, Math.PI * 2); ctx.stroke();
    }
  }

  // A leaping fish, drawn mid-arc above the pier when the catch lands.
  function drawLeapingFish(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5);
    ctx.fillStyle = '#ff8a5c';
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(28, 0); ctx.lineTo(52, -16); ctx.lineTo(52, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd65a';
    ctx.beginPath(); ctx.ellipse(-6, -8, 12, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e2a24';
    ctx.beginPath(); ctx.arc(-20, -4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0.4, 2.2); ctx.stroke();
    ctx.restore();
  }

  // Coral clusters and shells scattered on the sand strip.
  function drawCorals(ctx) {
    var spots = [[60, 520, 1], [1180, 528, 0.8], [700, 540, 0.7], [420, 548, 0.6]];
    for (var i = 0; i < spots.length; i++) {
      var x = spots[i][0], y = spots[i][1], s = spots[i][2];
      ctx.strokeStyle = '#ff6b8a'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 14 * s, y - 26 * s, x - 8 * s, y - 44 * s);
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 4 * s, y - 30 * s, x + 12 * s, y - 48 * s);
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 18 * s, y - 20 * s, x + 24 * s, y - 34 * s);
      ctx.stroke();
    }
    ctx.fillStyle = '#fff2d8';
    var shells = [[240, 545], [980, 550], [560, 552]];
    for (var j = 0; j < shells.length; j++) {
      ctx.beginPath(); ctx.arc(shells[j][0], shells[j][1], 9, Math.PI, 0); ctx.fill();
    }
  }

  window.CoralArt = {
    drawSky: drawSky, drawHorizon: drawHorizon, drawSea: drawSea,
    drawBoardwalk: drawBoardwalk, drawBaitStall: drawBaitStall,
    drawHut: drawHut, drawPier: drawPier, drawLeapingFish: drawLeapingFish,
    drawCorals: drawCorals, rr: rr,
  };
})();
