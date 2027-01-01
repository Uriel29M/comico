/* CÔMICO 5.2 — som sintetizado (WebAudio, sem arquivos) */
const SFX = (() => {
  let ctx = null, master = null;
  let enabled = localStorage.getItem('comico52-sound') !== 'off';
  let volume = parseFloat(localStorage.getItem('comico52-volume') || '0.8');
  function ensure() {
    if (!enabled) return false;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = volume; master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    } catch (e) { return false; }
  }
  function tone(freq, dur, type, gain, delay, slideTo) {
    if (!ensure()) return;
    const t = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain || 0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, gain, delay, freq) {
    if (!ensure()) return;
    const t = ctx.currentTime + (delay || 0);
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1200;
    const g = ctx.createGain(); g.gain.value = gain || 0.05;
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  }
  const api = {
    get enabled() { return enabled; },
    get volume() { return volume; },
    toggle() { enabled = !enabled; localStorage.setItem('comico52-sound', enabled ? 'on' : 'off'); if (enabled) api.click(); return enabled; },
    setVolume(v) { volume = Math.max(0, Math.min(1, v)); localStorage.setItem('comico52-volume', String(volume)); if (master) master.gain.value = volume; },
    click()   { tone(620, .05, 'sine', .025); },
    page()    { noise(.12, .035, 0, 2400); },
    create()  { tone(523,.12,'triangle',.06); tone(659,.12,'triangle',.06,.09); tone(784,.2,'triangle',.07,.18); },
    hire()    { tone(440,.1,'triangle',.06); tone(554,.1,'triangle',.06,.08); tone(659,.18,'triangle',.06,.16); },
    publish() { noise(.18,.05,0,900); tone(660,.12,'triangle',.07,.05); tone(880,.14,'triangle',.07,.15); tone(1320,.22,'sine',.05,.26); },
    cash()    { tone(1568,.09,'square',.028); tone(2093,.16,'square',.028,.07); tone(2637,.2,'sine',.03,.15); },
    flop()    { tone(392,.25,'sawtooth',.04,0,196); tone(147,.35,'triangle',.05,.18); },
    soldout() { [784,988,1175,1568].forEach((f,i)=>tone(f,.16,'triangle',.07,i*.09)); noise(.3,.04,.1,3000); },
    event()   { tone(880,.14,'sine',.06); tone(880,.14,'sine',.06,.2); },
    month()   { tone(392,.16,'triangle',.05); tone(523,.16,'triangle',.05,.13); tone(659,.24,'triangle',.05,.26); },
    error()   { tone(196,.22,'sawtooth',.05); tone(185,.28,'sawtooth',.05,.14); },
    milestone(){ [523,659,784,1047,1319].forEach((f,i)=>tone(f,.2,'triangle',.07,i*.1)); },
    cancel()  { tone(330,.2,'triangle',.06,0,220); noise(.2,.04,.05,600); },
    quest()   { tone(1047,.12,'sine',.06); tone(1319,.2,'sine',.06,.1); },
    rival()   { tone(233,.2,'sawtooth',.04); tone(220,.3,'sawtooth',.04,.16); },
  };
  return api;
})();
