// puzzles.js — the two-step chain of Coral Tide Market.
// Step 1: bait (from the stall, in Mara's pack) on the pier hook -> a fish.
// Step 2: the fish offered to Old Bram -> the brass key, and the hut opens.
// Nothing here is a random combination: each step follows the story.
(function () {
  'use strict';

  function freshState() {
    return {
      inventory: ['net', 'bait'],
      selected: -1,
      dialogue: CoralDialogue.LINES.opening,
      showChoices: false,
      solved: false,
      splash: 0,          // 0..1 splash-ring strength at the pier
      fishLeap: 0,        // 0..1 leaping-fish animation progress
      flags: {
        tookBait: false,
        caughtFish: false,
        metBram: false,
        metBramAfterCatch: false,
        traded: false,
      },
    };
  }

  function hasItem(state, id) { return state.inventory.indexOf(id) !== -1; }

  function replaceItem(state, oldId, newId) {
    var i = state.inventory.indexOf(oldId);
    if (i !== -1) state.inventory[i] = newId;
  }

  // Clicking the bait stall: the first visit teaches, the second hands over bait.
  function useStall(state) {
    var L = CoralDialogue.LINES;
    if (!state.flags.tookBait) {
      state.flags.tookBait = true;
      state.dialogue = L.stallBait;
      return;
    }
    state.dialogue = L.stall;
  }

  // Clicking the pier: with bait selected, the line is cast and a fish bites.
  function usePier(state) {
    var L = CoralDialogue.LINES;
    if (state.solved) { state.dialogue = L.solved; return; }
    if (state.flags.caughtFish) { state.dialogue = L.pierCatch; return; }
    var sel = state.selected >= 0 ? state.inventory[state.selected] : null;
    if (sel === 'bait' && hasItem(state, 'bait')) {
      state.flags.caughtFish = true;
      state.splash = 1;
      state.fishLeap = 0.001;
      replaceItem(state, 'bait', 'fish');
      state.selected = state.inventory.indexOf('fish');
      state.dialogue = L.pierCatch;
      state.showChoices = true;
      CoralAudio.blip(660, 0.12);
      CoralAudio.blip(880, 0.18);
      return;
    }
    state.dialogue = hasItem(state, 'bait') ? L.pierIdle : L.pierNoBait;
  }

  // Clicking Old Bram: talk, or trade the fish if it is selected.
  function useFisher(state) {
    var L = CoralDialogue.LINES;
    if (state.solved) { state.dialogue = L.solved; return; }
    var sel = state.selected >= 0 ? state.inventory[state.selected] : null;
    if (sel === 'fish' && hasItem(state, 'fish')) {
      state.dialogue = CoralNpc.offerFish(state);
      replaceItem(state, 'fish', 'key');
      state.selected = state.inventory.indexOf('key');
      state.solved = true;
      state.showChoices = false;
      CoralAudio.blip(523, 0.12);
      CoralAudio.blip(784, 0.22);
      return;
    }
    state.dialogue = CoralNpc.talkToBram(state);
    if (state.flags.caughtFish) state.showChoices = true;
  }

  // A dialogue choice (1/2/3 or a click on the choice row).
  function choose(state, id) {
    var L = CoralDialogue.LINES;
    if (id === 'trade') {
      if (hasItem(state, 'fish')) {
        state.selected = state.inventory.indexOf('fish');
        useFisher(state);
      } else {
        state.dialogue = L.fisherNoFish;
      }
    } else if (id === 'ask') {
      state.dialogue = L.choiceAsk;
    } else if (id === 'leave') {
      state.dialogue = L.choiceLeave;
      state.showChoices = false;
    }
  }

  // One click on a hotspot, routed by id.
  function clickHotspot(state, id) {
    if (id === 'stall') useStall(state);
    else if (id === 'pier') usePier(state);
    else if (id === 'fisher') useFisher(state);
  }

  window.CoralPuzzles = {
    freshState: freshState, hasItem: hasItem, replaceItem: replaceItem,
    clickHotspot: clickHotspot, choose: choose, useStall: useStall,
    usePier: usePier, useFisher: useFisher,
  };
})();
