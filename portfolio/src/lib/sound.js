/* ─────────────────────────────────────────────────────────────
   Typing click sound, generated with Web Audio: no audio files.
   Always on, starting from the visitor's first interaction.
   ───────────────────────────────────────────────────────────── */

let ctx = null, sfxGain = null;
let enabled = false, lastTick = 0;

const SFX_VOL = 0.035;

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  sfxGain = ctx.createGain();
  sfxGain.gain.value = SFX_VOL;
  sfxGain.connect(ctx.destination);
  return ctx;
}

function setSound(on) {
  enabled = on;
  if (on) {
    if (!ensureCtx()) return;
    ctx.resume();
  } else if (ctx) {
    ctx.suspend();
  }
}

/** Soft key click for typing. Throttled, so many lines typing at once stay quiet. */
export function typeTick() {
  if (!enabled || !ctx || ctx.state !== "running") return;
  const now = performance.now();
  if (now - lastTick < 55) return;
  lastTick = now;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "square";
  o.frequency.value = 1400 + Math.random() * 900;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(1, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
  o.connect(g).connect(sfxGain);
  o.start(t);
  o.stop(t + 0.045);
}

/**
 * Sound is always on. Browsers keep audio muted until the visitor clicks,
 * taps or presses a key (scrolling does not count), so we try right away
 * and then on every interaction until the audio is actually running.
 */
export function initSound() {
  if (typeof window === "undefined") return;
  setSound(true); // works immediately where the browser allows autoplay
  const events = ["pointerdown", "keydown", "touchend", "click"];
  const unlock = () => {
    if (!ctx) ensureCtx();
    ctx?.resume().then(() => {
      if (ctx.state === "running") events.forEach((e) => window.removeEventListener(e, unlock, true));
    });
  };
  events.forEach((e) => window.addEventListener(e, unlock, true));
}
