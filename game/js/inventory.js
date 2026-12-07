// inventory.js — the strip at the bottom of the screen: what Mara carries,
// which slot is selected, and the little pictures for each item.
(function () {
  'use strict';

  var ITEMS = {
    net: { name: 'Fishing Net', color: '#2ec4b6' },
    bait: { name: 'Bait', color: '#ffb347' },
    fish: { name: 'Coral Trout', color: '#ff8a5c' },
    key: { name: 'Brass Key', color: '#ffd65a' },
  };

  // Slots are laid out left to right in the inventory strip (y 656..712).
  function slotRect(i) {
    return { x: 24 + i * 190, y: 656, w: 176, h: 56 };
  }

  function slotAt(px, py, count) {
    for (var i = 0; i < count; i++) {
      var r = slotRect(i);
      if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return i;
    }
    return -1;
  }

  function drawItemIcon(ctx, id, x, y) {
    if (id === 'net') {
      ctx.strokeStyle = '#0f7a72'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 16, y); ctx.lineTo(x + 16, y);
      ctx.moveTo(x, y - 16); ctx.lineTo(x, y + 16);
      ctx.moveTo(x - 11, y - 11); ctx.lineTo(x + 11, y + 11);
      ctx.moveTo(x - 11, y + 11); ctx.lineTo(x + 11, y - 11);
      ctx.stroke();
      ctx.strokeStyle = '#0f7a72'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x + 12, y + 12); ctx.lineTo(x + 22, y + 22); ctx.stroke();
    } else if (id === 'bait') {
      ctx.fillStyle = '#ffb347';
      ctx.beginPath(); ctx.ellipse(x, y, 14, 8, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e85d43';
      ctx.beginPath(); ctx.arc(x - 8, y - 4, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x + 2, y, 10, 0.3, 2.4); ctx.stroke();
    } else if (id === 'fish') {
      ctx.fillStyle = '#ff8a5c';
      ctx.beginPath(); ctx.ellipse(x, y, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x + 28, y - 8); ctx.lineTo(x + 28, y + 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1e2a24';
      ctx.beginPath(); ctx.arc(x - 10, y - 2, 2, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'key') {
      ctx.fillStyle = '#c99700';
      ctx.beginPath(); ctx.arc(x - 6, y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd65a';
      ctx.beginPath(); ctx.arc(x - 6, y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x, y - 3, 22, 6);
      ctx.fillRect(x + 14, y + 3, 4, 8);
      ctx.fillRect(x + 20, y + 3, 4, 8);
    }
  }

  function drawStrip(ctx, items, selected) {
    ctx.fillStyle = '#06222b';
    ctx.fillRect(0, 632, 1280, 88);
    ctx.fillStyle = '#ff7a5c';
    ctx.fillRect(0, 632, 1280, 4);
    ctx.fillStyle = '#8fd8cf';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('INVENTORY — click an item, then click where to use it  (keys 1/2)', 24, 646);
    for (var i = 0; i < items.length; i++) {
      var r = slotRect(i);
      var sel = (i === selected);
      ctx.fillStyle = sel ? '#ffd65a' : '#0e3a44';
      CoralArt.rr(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
      ctx.strokeStyle = sel ? '#ff7a5c' : '#2ec4b6';
      ctx.lineWidth = sel ? 4 : 2;
      CoralArt.rr(ctx, r.x, r.y, r.w, r.h, 10); ctx.stroke();
      drawItemIcon(ctx, items[i], r.x + 32, r.y + 28);
      ctx.fillStyle = sel ? '#06222b' : '#ffffff';
      ctx.font = 'bold 19px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(ITEMS[items[i]].name, r.x + 58, r.y + 29);
    }
    if (selected >= 0 && items[selected]) {
      ctx.fillStyle = '#ffd65a';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('Selected: ' + ITEMS[items[selected]].name, 1256, 684);
    }
  }

  window.CoralInventory = { ITEMS: ITEMS, slotRect: slotRect, slotAt: slotAt, drawStrip: drawStrip };
})();
