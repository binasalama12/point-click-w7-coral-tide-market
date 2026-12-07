// audio.js — tiny synthetic WebAudio blips. No audio files, no network.
// The game is fully playable silent; sound is a garnish that starts only
// after the first user gesture, so browsers never block the page.
(function () {
  'use strict';

  var ctx = null;
  var enabled = true;

  function ensure() {
    if (ctx) return ctx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) { ctx = null; }
    return ctx;
  }

  function blip(freq, dur) {
    if (!enabled) return;
    var ac = ensure();
    if (!ac) return;
    try {
      if (ac.state === 'suspended') ac.resume();
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + dur);
    } catch (e) { /* silent: audio never breaks the game */ }
  }

  // A soft two-note tide wash for scene changes.
  function tide() { blip(392, 0.25); setTimeout(function () { blip(523, 0.3); }, 120); }

  window.CoralAudio = { blip: blip, tide: tide };
})();
