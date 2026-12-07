// sprites.js — the two people of Coral Tide Market, drawn in canvas:
// Mara the young trader (the player) and Old Bram the fisher (the NPC).
// Strong silhouettes, big shapes: they must read at a glance in a small cover shot.
(function () {
  'use strict';

  // Mara: teal headscarf, coral tunic, basket on her back, standing by the stall.
  function drawPlayer(ctx, x, y, s, facing) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s * facing, s);
    // Legs and sandals.
    ctx.fillStyle = '#3d2b1f';
    ctx.fillRect(-14, 66, 12, 34);
    ctx.fillRect(4, 66, 12, 34);
    ctx.fillStyle = '#8a5a33';
    ctx.fillRect(-18, 98, 20, 8);
    ctx.fillRect(2, 98, 20, 8);
    // Coral tunic.
    ctx.fillStyle = '#ff7a5c';
    ctx.beginPath();
    ctx.moveTo(-26, 8); ctx.lineTo(26, 8); ctx.lineTo(20, 70); ctx.lineTo(-20, 70);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd65a';
    ctx.fillRect(-26, 8, 52, 8);
    ctx.fillRect(-26, 56, 52, 6);
    // Belt with a little shell buckle.
    ctx.fillStyle = '#2ec4b6';
    ctx.fillRect(-22, 40, 44, 10);
    ctx.fillStyle = '#fff2d8';
    ctx.beginPath(); ctx.arc(0, 45, 6, 0, Math.PI * 2); ctx.fill();
    // Arms: one resting, one gesturing toward the market.
    ctx.strokeStyle = '#f2c29a'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20, 16); ctx.lineTo(-30, 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 16); ctx.lineTo(44, 2); ctx.stroke();
    // Head with teal scarf.
    ctx.fillStyle = '#f2c29a';
    ctx.beginPath(); ctx.arc(0, -14, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f7a72';
    ctx.beginPath(); ctx.arc(0, -18, 22, Math.PI, 0); ctx.fill();
    ctx.fillRect(-22, -18, 44, 10);
    ctx.beginPath(); ctx.moveTo(-20, -12); ctx.lineTo(-34, 22); ctx.lineTo(-18, 18); ctx.closePath(); ctx.fill();
    // Face: two eyes, a smile.
    ctx.fillStyle = '#1e2a24';
    ctx.beginPath(); ctx.arc(-7, -14, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -14, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a4a2b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(1, -6, 6, 0.15, Math.PI - 0.15); ctx.stroke();
    // Woven basket on her back.
    ctx.fillStyle = '#c99700';
    ctx.beginPath(); ctx.ellipse(-30, 34, 12, 18, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-38, 26); ctx.lineTo(-22, 30); ctx.moveTo(-38, 38); ctx.lineTo(-22, 42); ctx.stroke();
    ctx.restore();
  }

  // Old Bram: wide straw hat, white beard, aqua smock, leaning on his fishing rod.
  function drawFisher(ctx, x, y, s, facing) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s * facing, s);
    // Boots.
    ctx.fillStyle = '#3d2b1f';
    ctx.fillRect(-16, 82, 14, 22);
    ctx.fillRect(4, 82, 14, 22);
    // Aqua smock over a striped shirt.
    ctx.fillStyle = '#2ec4b6';
    ctx.beginPath();
    ctx.moveTo(-30, 10); ctx.lineTo(30, 10); ctx.lineTo(24, 86); ctx.lineTo(-24, 86);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff2d8';
    ctx.fillRect(-30, 10, 60, 6);
    ctx.fillRect(-30, 30, 60, 5);
    ctx.fillRect(-30, 46, 60, 5);
    // Apron pocket with a spare hook.
    ctx.fillStyle = '#0f7a72';
    ctx.fillRect(-14, 56, 28, 22);
    // Arms, one holding the rod.
    ctx.strokeStyle = '#d8a077'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-24, 18); ctx.lineTo(-36, 56); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 18); ctx.lineTo(46, 46); ctx.stroke();
    // Fishing rod, leaning across his shoulder.
    ctx.strokeStyle = '#7a4a2b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(40, 96); ctx.lineTo(72, -52); ctx.stroke();
    ctx.strokeStyle = '#e8e0c8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(72, -52); ctx.quadraticCurveTo(84, -10, 66, 34); ctx.stroke();
    // Head: weathered face, big white beard, straw hat.
    ctx.fillStyle = '#d8a077';
    ctx.beginPath(); ctx.arc(0, -12, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4f0e4';
    ctx.beginPath();
    ctx.moveTo(-18, -6); ctx.quadraticCurveTo(-14, 26, 0, 28);
    ctx.quadraticCurveTo(14, 26, 18, -6); ctx.quadraticCurveTo(0, 4, -18, -6);
    ctx.fill();
    ctx.fillStyle = '#1e2a24';
    ctx.beginPath(); ctx.arc(-8, -14, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -14, 2.5, 0, Math.PI * 2); ctx.fill();
    // Straw hat.
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.ellipse(0, -26, 38, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -28, 18, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ff7a5c';
    ctx.fillRect(-18, -30, 36, 6);
    ctx.restore();
  }

  window.CoralSprites = { drawPlayer: drawPlayer, drawFisher: drawFisher };
})();
