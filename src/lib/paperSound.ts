/**
 * Paper sounds, synthesized on the fly with the Web Audio API — no audio
 * files to ship or license. Everything is built from short bursts of
 * band-passed white noise, which is what a crinkle, a crease and a page
 * turn actually are: bright, papery crackles plus a swish of filtered air.
 *
 * Browsers only allow audio after a user gesture, so these are triggered
 * exclusively from clicks (see installClickSounds) — never on scroll/load.
 */

export type SoundName = "rustle" | "fold" | "unfold" | "flip" | "tear";

const SOUND_NAMES: readonly SoundName[] = ["rustle", "fold", "unfold", "flip", "tear"];
const STORAGE_KEY = "portfolio-paper-sound";

/** whether sound is on for a first-time visitor */
export const DEFAULT_ENABLED = true;
/** overall loudness, 0–1 — kept low, these are texture not notifications */
const MASTER_VOLUME = 0.35;
/** ignore triggers closer together than this, so rapid clicks don't pile up */
const MIN_GAP_MS = 70;

/* ---------------------------------------------------------- preference */

let enabled: boolean | null = null;
const listeners = new Set<() => void>();

function readEnabled(): boolean {
  if (enabled !== null) return enabled;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    enabled = stored === null ? DEFAULT_ENABLED : stored === "on";
  } catch {
    enabled = DEFAULT_ENABLED;
  }
  return enabled;
}

/* useSyncExternalStore plumbing, so the toggle stays in sync everywhere */
export const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};
export const getSnapshot = () => readEnabled();
export const getServerSnapshot = () => DEFAULT_ENABLED;

export function setSoundEnabled(value: boolean) {
  enabled = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
  } catch {
    // private mode etc. — the preference just won't persist
  }
  listeners.forEach((l) => l());
}

/* --------------------------------------------------------------- audio */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let lastPlayed = 0;

function getContext(): AudioContext | null {
  if (ctx) return ctx;

  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;

  ctx = new Ctor();

  master = ctx.createGain();
  master.gain.value = MASTER_VOLUME;
  master.connect(ctx.destination);

  // one second of white noise, reused by every burst
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  return ctx;
}

type BurstOptions = {
  freq: number;
  /** if set, the filter sweeps from `freq` to this over the burst */
  sweepTo?: number;
  q?: number;
  dur: number;
  gain: number;
  /** seconds of fade-in; short = a crackle, long = a swish */
  attack?: number;
};

/** one enveloped slice of band-passed noise */
function burst(c: AudioContext, t: number, o: BurstOptions) {
  if (!noise || !master) return;

  const src = c.createBufferSource();
  src.buffer = noise;

  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = o.q ?? 1;
  filter.frequency.setValueAtTime(o.freq, t);
  if (o.sweepTo) {
    filter.frequency.exponentialRampToValueAtTime(o.sweepTo, t + o.dur);
  }

  const attack = Math.min(o.attack ?? 0.004, o.dur / 2);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(o.gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);

  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  // random start point so no two crackles are the same slice of noise
  src.start(t, Math.random() * 0.45, o.dur + 0.02);
}

/** a scatter of tiny, bright crackles — the crinkly part of paper */
function crackles(
  c: AudioContext,
  t: number,
  count: number,
  spread: number,
  loudness: number,
) {
  let at = t;
  for (let i = 0; i < count; i++) {
    at += 0.008 + Math.random() * spread;
    burst(c, at, {
      freq: 2500 + Math.random() * 4200,
      q: 1 + Math.random() * 1.6,
      dur: 0.01 + Math.random() * 0.025,
      // fade out across the run, with per-crackle variation
      gain: loudness * (0.35 + Math.random() * 0.65) * (1 - (i / count) * 0.55),
    });
  }
}

const RECIPES: Record<SoundName, (c: AudioContext, t: number) => void> = {
  /** quick crumple — for buttons */
  rustle(c, t) {
    crackles(c, t, 8, 0.03, 0.75);
  },

  /** a crease being pressed flat: airy sweep down, crackles, soft pat */
  fold(c, t) {
    burst(c, t, { freq: 4800, sweepTo: 1500, q: 0.7, dur: 0.17, gain: 0.3, attack: 0.02 });
    crackles(c, t + 0.01, 6, 0.025, 0.7);
    burst(c, t + 0.17, { freq: 220, q: 0.8, dur: 0.07, gain: 0.45 });
  },

  /** the reverse: crackles of the crease letting go, sweep opening up */
  unfold(c, t) {
    crackles(c, t, 7, 0.02, 0.7);
    burst(c, t + 0.03, { freq: 1600, sweepTo: 5000, q: 0.7, dur: 0.2, gain: 0.28, attack: 0.05 });
  },

  /** a page turning: one long swish with a couple of edge crackles */
  flip(c, t) {
    burst(c, t, { freq: 1400, sweepTo: 4200, q: 0.6, dur: 0.24, gain: 0.3, attack: 0.07 });
    crackles(c, t + 0.02, 3, 0.04, 0.5);
  },

  /** ripping along a perforation: a rising rasp of dense crackles, then a snap */
  tear(c, t) {
    burst(c, t, { freq: 900, sweepTo: 3800, q: 0.5, dur: 0.34, gain: 0.22, attack: 0.04 });
    crackles(c, t, 24, 0.012, 0.8);
    burst(c, t + 0.34, { freq: 200, q: 0.8, dur: 0.06, gain: 0.35 });
  },
};

export function play(name: SoundName) {
  if (typeof window === "undefined" || !readEnabled()) return;

  const now = performance.now();
  if (now - lastPlayed < MIN_GAP_MS) return;
  lastPlayed = now;

  const c = getContext();
  if (!c) return;
  if (c.state === "suspended") void c.resume();

  RECIPES[name](c, c.currentTime + 0.005);
}

/* ------------------------------------------------------ click wiring */

/**
 * One delegated listener: any element carrying data-sound="…" plays that
 * sound when clicked. Registered in the *capture* phase so it reads the
 * element before React's own handlers re-render it — which lets a single
 * toggle button say "unfold" while closed and "fold" while open.
 */
export function installClickSounds(): () => void {
  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest?.("[data-sound]");
    if (!el || el.getAttribute("aria-disabled") === "true") return;

    const name = el.getAttribute("data-sound") as SoundName;
    if (SOUND_NAMES.includes(name)) play(name);
  };

  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
