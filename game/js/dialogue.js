// dialogue.js — every spoken line of Coral Tide Market.
// The bar at the bottom always shows exactly one line; choices appear after
// the first catch, when Old Bram starts talking back.
(function () {
  'use strict';

  var LINES = {
    opening: 'Mara: "Morning, Bram! I need the brass key to your hut — what will it take?"',
    stall: 'Stallkeeper: "Bait, fresh as dawn! A net and good bait — that is all a fisher needs."',
    stallBait: 'Mara takes a pinch of bait. "One fat worm for a fat fish."',
    pierIdle: 'Mara: "The water is clear today. Something big is down there — I can feel it."',
    pierNoBait: 'Mara: "No bait on the hook yet. I need bait before I cast."',
    pierCatch: 'SPLASH! The line goes taut — a coral trout leaps out of the water!',
    fisherIdle: 'Bram: "The key? Aye, it is mine. Bring me a fish worth my hunger and we shall talk."',
    fisherHungry: 'Bram: "You brought a net and bait, just as I taught you. Now — catch me that fish!"',
    fisherTrade: 'Bram: "A coral trout! Fair trade, Mara. The brass key is yours — the hut is open."',
    fisherNoFish: 'Bram: "No fish, no key. The sea decides, not me."',
    solved: 'Mara: "The brass key! The hut door swings open — the tide market is mine at last."',
    choiceAsk: 'Bram: "Ask away, girl. The tide waits for no one, but I will."',
    choiceLeave: 'Mara: "I will be back with a fish, Bram. The tide is turning my way."',
  };

  var CHOICES = [
    { id: 'trade', text: '1 — Trade the fish for the key' },
    { id: 'ask', text: '2 — Ask Bram about the market' },
    { id: 'leave', text: '3 — Step away for now' },
  ];

  // The line shown is the one the last action set; Bram's memory lives in
  // talkToBram (npc.js), which answers with the line that fits what Mara
  // already did — so the catch still reads "SPLASH!" on the puzzle shot.
  function lineFor(state) {
    if (state.solved) return LINES.solved;
    return state.dialogue;
  }

  window.CoralDialogue = { LINES: LINES, CHOICES: CHOICES, lineFor: lineFor };
})();
