// Lyd og video i prototypen. Oplæsningen bruger browserens danske stemme, så intet skal produceres eller hostes.
window.Media = (() => {
  let stopCurrent = null;
  const stop = () => { if (stopCurrent) stopCurrent(); stopCurrent = null; };
  // scenes: [{ say, show }]. Uden stemme (eller uden start af tale) går scenerne videre på tid.
  function player({ scenes, button, bar, onScene }) {
    let i = 0, timer = null, run = 0;
    const synth = window.speechSynthesis;
    const paint = playing => { button.textContent = playing ? '❚❚' : '▶'; button.setAttribute('aria-label', playing ? 'Stop' : 'Afspil'); };
    function halt() { run++; clearTimeout(timer); if (synth) synth.cancel(); paint(false); }
    function step(mine) {
      if (mine !== run) return;
      if (i >= scenes.length) { i = 0; halt(); if (bar) bar.style.width = '100%'; return; }
      const s = scenes[i];
      if (onScene) onScene(s, i);
      if (bar) bar.style.width = (100 * (i + 1) / scenes.length) + '%';
      let done = false;
      const next = () => { if (done || mine !== run) return; done = true; clearTimeout(timer); i++; step(mine); };
      const est = 1200 + s.say.length * 75;
      const voice = synth && synth.getVoices().find(v => v.lang.replace('_', '-').startsWith('da'));
      if (voice) {
        const u = new SpeechSynthesisUtterance(s.say); u.voice = voice; u.lang = 'da-DK'; u.onend = next;
        synth.speak(u); timer = setTimeout(next, est * 2);
      } else timer = setTimeout(next, est);
    }
    button.addEventListener('click', () => {
      if (button.textContent === '❚❚') { halt(); return; }
      stop(); stopCurrent = halt; run++; paint(true); step(run);
    });
    paint(false);
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  return { player, stop };
})();
