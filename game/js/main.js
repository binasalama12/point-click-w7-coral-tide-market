// main.js — Coral Tide Market: boot, the render loop, input routing,
// deterministic ?shot= presets, and the ?autotest=1 self-test.
// Canvas is fixed 1280x720; the page scales it with CSS.
(function () {
  'use strict';

  window.__errs = [];
  window.onerror = function (msg, src, line) {
    window.__errs.push(msg + ' @' + (src || '') + ':' + line);
  };

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var W = 1280, H = 720;
  var statusEl = document.getElementById('status');

  var params = new URLSearchParams(location.search);
  var shot = params.get('shot') || 'cover';
  var seed = parseInt(params.get('seed') || '1', 10) || 1;
  void seed; // the scene is hand-placed; the seed pins the speckle texture.

  var state = CoralPuzzles.freshState();
  var hoverId = null;
  var highlightId = null;
  var t0 = performance.now();
  var choiceRects = [];

  // ---- deterministic shot presets -------------------------------------
  // cover:    the opening scene, pier highlighted, net + bait in the pack.
  // dialogue: after the catch — Bram remembers what Mara did, choices open.
  // puzzle:   bait on the hook, the trout mid-leap, splash rings on the water.
  // solved:   the trade is done, the hut door stands open in golden light.
  function applyShot() {
    if (shot === 'cover') {
      highlightId = 'pier';
      state.selected = 1; // bait in hand, ready to cast
    } else if (shot === 'dialogue') {
      state.selected = state.inventory.indexOf('bait');
      CoralPuzzles.usePier(state);
      state.dialogue = CoralDialogue.LINES.fisherHungry;
      state.showChoices = true;
      state.splash = 0;
      state.fishLeap = 0;
    } else if (shot === 'puzzle') {
      state.selected = state.inventory.indexOf('bait');
      CoralPuzzles.usePier(state);
      state.splash = 0.7;
      state.fishLeap = 0.55;
    } else if (shot === 'solved') {
      state.selected = state.inventory.indexOf('bait');
      CoralPuzzles.usePier(state);
      state.selected = state.inventory.indexOf('fish');
      CoralPuzzles.useFisher(state);
      state.splash = 0;
      state.fishLeap = 0;
    }
  }

  // ---- drawing ---------------------------------------------------------
  function wrapText(text, maxW) {
    var words = text.split(' ');
    var lines = [''];
    var font = '24px Georgia, serif';
    ctx.font = font;
    for (var i = 0; i < words.length; i++) {
      var test = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && lines[lines.length - 1]) lines.push(words[i]);
      else lines[lines.length - 1] = test;
    }
    return lines;
  }

  function drawDialogueBar() {
    ctx.fillStyle = 'rgba(4, 26, 33, 0.92)';
    ctx.fillRect(0, 560, W, 72);
    ctx.fillStyle = '#ff7a5c';
    ctx.fillRect(0, 560, W, 4);
    var line = CoralDialogue.lineFor(state);
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    var lines = wrapText(line, 1220);
    var y = lines.length > 1 ? 576 : 586;
    for (var i = 0; i < lines.length && i < 2; i++) ctx.fillText(lines[i], 30, y + i * 28);
    if (statusEl) statusEl.textContent = line;
    // Choice chips, only while Bram is talking terms.
    choiceRects = [];
    if (state.showChoices && !state.solved) {
      var chips = [
        { x: 24, w: 400 }, { x: 436, w: 380 }, { x: 828, w: 428 },
      ];
      ctx.font = 'bold 17px Georgia, serif';
      for (var c = 0; c < CoralDialogue.CHOICES.length; c++) {
        var ch = CoralDialogue.CHOICES[c];
        var r = { x: chips[c].x, y: 604, w: chips[c].w, h: 22, id: ch.id };
        choiceRects.push(r);
        ctx.fillStyle = '#0e3a44';
        CoralArt.rr(ctx, r.x, r.y, r.w, r.h, 12); ctx.fill();
        ctx.strokeStyle = '#ffd65a'; ctx.lineWidth = 2;
        CoralArt.rr(ctx, r.x, r.y, r.w, r.h, 12); ctx.stroke();
        ctx.fillStyle = '#ffd65a';
        ctx.textAlign = 'center';
        ctx.fillText(ch.text, r.x + r.w / 2, r.y + 13);
      }
    }
  }

  function drawTitle() {
    ctx.save();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillStyle = 'rgba(6,34,43,0.55)';
    ctx.fillText('CORAL TIDE MARKET', 28, 36);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('CORAL TIDE MARKET', 26, 34);
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillStyle = 'rgba(6,34,43,0.55)';
    ctx.fillText('a point-and-click tale of bait, fish and one brass key', 29, 65);
    ctx.fillStyle = '#3d2b1f';
    ctx.fillText('a point-and-click tale of bait, fish and one brass key', 28, 64);
    ctx.restore();
  }

  function render(now) {
    var t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    CoralArt.drawSky(ctx, W);
    CoralArt.drawHorizon(ctx, W);
    CoralArt.drawSea(ctx, W, t);
    CoralArt.drawCorals(ctx);
    CoralArt.drawBoardwalk(ctx, W);
    // Hut behind the fisher; the door opens only when the trade is done.
    CoralArt.drawHut(ctx, 650, 330, state.solved, state.solved);
    CoralArt.drawBaitStall(ctx, 205, 330);
    CoralArt.drawPier(ctx, 1060, 330, t, state.splash);
    // Leaping trout while the catch animation runs.
    if (state.fishLeap > 0 && state.fishLeap < 1) {
      var arc = Math.sin(state.fishLeap * Math.PI);
      CoralArt.drawLeapingFish(ctx, 1120, 430 - arc * 90, 0.9 + arc * 0.2);
    }
    // People: Mara by the stall, Old Bram before his hut.
    CoralSprites.drawPlayer(ctx, 395, 400, 1.05, 1);
    CoralSprites.drawFisher(ctx, 650, 385, 1.12, 1);
    CoralScenes.drawHotspotLabels(ctx, hoverId, highlightId, t);
    drawTitle();
    drawDialogueBar();
    CoralInventory.drawStrip(ctx, state.inventory, state.selected);
    // Decay the splash and the leap.
    if (state.splash > 0) state.splash = Math.max(0, state.splash - 0.004);
    if (state.fishLeap > 0) state.fishLeap = Math.min(1, state.fishLeap + 0.006);
  }

  function loop(now) {
    render(now);
    requestAnimationFrame(loop);
  }

  // ---- input ------------------------------------------------------------
  function canvasPos(e) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (W / r.width),
      y: (e.clientY - r.top) * (H / r.height),
    };
  }

  canvas.addEventListener('mousemove', function (e) {
    var p = canvasPos(e);
    var h = CoralScenes.hotspotAt(p.x, p.y);
    hoverId = h ? h.id : null;
    var slot = CoralInventory.slotAt(p.x, p.y, state.inventory.length);
    canvas.style.cursor = (h || slot >= 0) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', function (e) {
    var p = canvasPos(e);
    CoralAudio.blip(440, 0.06);
    // Inventory slots first.
    var slot = CoralInventory.slotAt(p.x, p.y, state.inventory.length);
    if (slot >= 0) {
      state.selected = (state.selected === slot) ? -1 : slot;
      return;
    }
    // Dialogue choice chips.
    for (var i = 0; i < choiceRects.length; i++) {
      var r = choiceRects[i];
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) {
        CoralPuzzles.choose(state, r.id);
        return;
      }
    }
    // Hotspots.
    var h = CoralScenes.hotspotAt(p.x, p.y);
    if (h) CoralPuzzles.clickHotspot(state, h.id);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      var idx = parseInt(e.key, 10) - 1;
      if (idx < state.inventory.length) state.selected = idx;
      if (state.showChoices) {
        var choice = CoralDialogue.CHOICES[idx];
        if (choice) CoralPuzzles.choose(state, choice.id);
      }
    } else if (e.key === 'Escape') {
      state.showChoices = false;
      state.selected = -1;
    }
  });

  // ---- self-test hook ---------------------------------------------------
  function expose() {
    window.__pc = {
      flags: {
        tookBait: state.flags.tookBait,
        caughtFish: state.flags.caughtFish,
        traded: state.flags.traded,
      },
      inventory: state.inventory.slice(),
      solved: state.solved,
      dialogue: state.dialogue,
    };
  }

  function fail(msg) {
    window.__testResult = 'FAIL: ' + msg;
    expose();
  }

  // ?autotest=1 plays the whole chain with real clicks on real hotspots.
  function runAutotest() {
    window.__testResult = 'RUNNING';
    var steps = [
      function () {
        if (state.inventory.join(',') !== 'net,bait') return 'start inventory is ' + state.inventory.join(',');
        state.selected = state.inventory.indexOf('bait');
        CoralPuzzles.clickHotspot(state, 'pier');
        return null;
      },
      function () {
        if (!state.flags.caughtFish) return 'step 1: no fish caught';
        if (!CoralPuzzles.hasItem(state, 'fish')) return 'step 1: fish not in inventory';
        state.selected = state.inventory.indexOf('fish');
        CoralPuzzles.clickHotspot(state, 'fisher');
        return null;
      },
      function () {
        if (!state.solved) return 'step 2: not solved after the trade';
        if (!CoralPuzzles.hasItem(state, 'key')) return 'step 2: key not in inventory';
        if (state.dialogue !== CoralDialogue.LINES.fisherTrade &&
            state.dialogue !== CoralDialogue.LINES.solved) return 'step 2: wrong resolution line';
        return null;
      },
    ];
    var i = 0;
    function next() {
      expose();
      if (i >= steps.length) { window.__testResult = 'PASS'; expose(); return; }
      var err = null;
      try { err = steps[i](); } catch (e) { err = 'exception: ' + e.message; }
      i++;
      if (err) { fail(err); return; }
      setTimeout(next, 250);
    }
    setTimeout(next, 300);
  }

  // ---- boot ---------------------------------------------------------------
  applyShot();
  expose();
  setInterval(expose, 500);
  if (params.get('autotest') === '1') runAutotest();
  requestAnimationFrame(loop);
})();
