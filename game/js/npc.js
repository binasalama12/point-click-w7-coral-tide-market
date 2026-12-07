// npc.js — Old Bram's memory. He is not a vending machine: what he says
// depends on what Mara has already done, and he only trades once.
(function () {
  'use strict';

  // Flags the fisher tracks about Mara.
  function freshMemory() {
    return {
      metBram: false,          // Mara has spoken to Bram at least once
      tookBait: false,         // Mara took bait from the stall
      metBramAfterCatch: false,// Bram saw the fish Mara caught
      traded: false,           // the fish-for-key trade is done
    };
  }

  // Bram's reply when Mara clicks him. Returns the line to show.
  function talkToBram(state) {
    var L = CoralDialogue.LINES;
    var f = state.flags;
    if (state.solved) return L.solved;
    if (f.caughtFish) {
      f.metBramAfterCatch = true;
      f.metBram = true;
      return L.fisherHungry;
    }
    if (!f.metBram) {
      f.metBram = true;
      return L.fisherIdle;
    }
    return L.fisherIdle;
  }

  // Bram's reply when Mara offers him the fish directly.
  function offerFish(state) {
    var L = CoralDialogue.LINES;
    var f = state.flags;
    if (!f.caughtFish) return L.fisherNoFish;
    f.metBramAfterCatch = true;
    f.traded = true;
    return L.fisherTrade;
  }

  window.CoralNpc = { freshMemory: freshMemory, talkToBram: talkToBram, offerFish: offerFish };
})();
