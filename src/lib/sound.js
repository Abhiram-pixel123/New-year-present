// Every sound is made in the browser with Web Audio, so there are no files to go missing.
// Nothing starts until she turns a switch on.
let ctx;
let sfxOn = false;
let music = null;

const audio = () => {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
};

function note(freq, at, length, volume, out, type = "sine") {
  const c = ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(volume, at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, at + length);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + length + 0.05);
}

function paper() {
  const c = ctx, len = c.sampleRate * 0.35, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / len) * (0.5 + 0.5 * Math.random());
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = buf;
  f.type = "bandpass";
  f.frequency.value = 3200;
  g.gain.value = 0.16;
  s.connect(f).connect(g).connect(c.destination);
  s.start();
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
const run = (notes, gap, vol = 0.09) => notes.forEach((n, i) => note(SCALE[n], ctx.currentTime + i * gap, 1.2, vol, ctx.destination));

const EFFECTS = {
  tap: () => run([4], 0),
  star: (i = 0) => run([i % 10, Math.min(9, (i % 10) + 2)], 0.09),
  paper,
  open: () => { paper(); run([0, 2, 4, 5], 0.08); },
  done: () => run([0, 2, 3, 5, 7, 8], 0.11),
};

export const setSfx = (on) => {
  sfxOn = on;
  if (on) { try { audio(); EFFECTS.tap(); } catch { /* no audio on this device */ } }
};

export const play = (name, arg) => {
  if (!sfxOn) return;
  try { audio(); EFFECTS[name]?.(arg); } catch { /* no audio on this device */ }
};

// A small original music-box loop, used until a music file is added.
function musicBox() {
  const c = audio(), out = c.createGain(), echo = c.createDelay(1), back = c.createGain();
  out.gain.value = 0.55;
  echo.delayTime.value = 0.42;
  back.gain.value = 0.32;
  out.connect(c.destination);
  out.connect(echo);
  echo.connect(back).connect(echo);
  back.connect(c.destination);
  const chords = [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 261.63, 349.23, 440], [196, 293.66, 392, 440]];
  const tune = [4, 2, 5, 3, 7, 5, 4, 2, 3, 5, 4, 1, 2, 4, 3, 0];
  let step = 0, next = c.currentTime + 0.1;
  const tick = () => {
    while (next < c.currentTime + 0.6) {
      const chord = chords[Math.floor(step / 8) % 4];
      note(chord[[0, 2, 1, 3, 2, 1, 3, 2][step % 8]], next, 1.8, 0.07, out);
      if (step % 8 === 0) note(chord[0] / 2, next, 3.4, 0.09, out, "triangle");
      if (step % 2 === 0) note(SCALE[tune[(step / 2) % 16]], next, 1.6, 0.05, out);
      step++;
      next += 0.42;
    }
  };
  tick();
  const id = setInterval(tick, 200);
  return () => { clearInterval(id); out.gain.setTargetAtTime(0, c.currentTime, 0.15); setTimeout(() => { out.disconnect(); back.disconnect(); }, 900); };
}

export function setMusic(on, file) {
  music?.();
  music = null;
  if (!on) return;
  const fallback = () => { try { music = musicBox(); } catch { /* no audio on this device */ } };
  if (!file) return fallback();
  const el = new Audio(file);
  let live = true;
  el.loop = true;
  el.volume = 0.5;
  music = () => { live = false; el.pause(); };
  el.play().catch(() => { if (live) fallback(); });
}

document.addEventListener("visibilitychange", () => {
  if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
});
