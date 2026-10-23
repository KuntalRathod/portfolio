/**
 * Interface sounds, synthesized on the fly with the Web Audio API, so there
 * are no audio files to ship or license. Each one is a soft, rounded note or
 * two (a sine wave with a gentle attack, a quick decay and a low-pass filter
 * to take the edge off), like a wooden marimba or a muted bell, instead of
 * the sharp noise crackles this file used to make.
 *
 * Browsers only allow audio after a user gesture, so these are triggered
 * exclusively from clicks (see installClickSounds), never on scroll/load.
 *
 * The one exception is "message" (Pixel's speech bubble), which plays a real
 * audio file from /public/sounds and falls back to a synthesized tone.
 *
 * The names ("rustle", "fold", ...) are kept so every data-sound attribute
 * in the app keeps working unchanged.
 */

export type SoundName = "rustle" | "fold" | "unfold" | "flip" | "tear" | "message";

const SOUND_NAMES: readonly SoundName[] = [
  "rustle",
  "fold",
  "unfold",
  "flip",
  "tear",
  "message",
];
const STORAGE_KEY = "portfolio-paper-sound";

/** whether sound is on for a first-time visitor */
export const DEFAULT_ENABLED = false;
/** overall loudness, 0 to 1. Kept low: these are a hint, not a notification */
const MASTER_VOLUME = 0.22;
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
  // switching sound on is a click, so it is safe to create the audio context
  // now and start loading the message sample, ready for the first bubble
  if (value && typeof window !== "undefined") getContext();
}

/* --------------------------------------------------------------- audio */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let lastPlayed = 0;

/* A real audio file for the "message" sound (Pixel's speech bubble). It is
   decoded once and kept; until it has loaded, or if it fails to load, the
   synthesized "message" recipe below plays instead, so there is always a sound. */
const MESSAGE_SRC = "/sounds/discord-notification.mp3";
/** loudness of the sample alone, 0 to 1 (it skips the quiet master gain meant for the soft synth tones) */
const MESSAGE_VOLUME = 1;
let messageBuffer: AudioBuffer | null = null;
let messageRequested = false;

function loadMessageSound(c: AudioContext) {
  if (messageRequested) return;
  messageRequested = true; // one attempt only; on failure the synth tone stays
  fetch(MESSAGE_SRC)
    .then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.arrayBuffer();
    })
    .then((data) => c.decodeAudioData(data))
    .then((buffer) => {
      messageBuffer = buffer;
    })
    .catch(() => {
      // missing or undecodable file: keep using the synthesized tone
    });
}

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

  loadMessageSound(ctx);

  return ctx;
}

type ToneOptions = {
  /** pitch in Hz */
  freq: number;
  /** seconds from now before this note starts */
  at?: number;
  /** how long the note rings */
  dur: number;
  gain: number;
  /** seconds of fade-in; a few ms keeps it free of clicks */
  attack?: number;
};

/**
 * One soft note: a sine plus a faint octave overtone (for a woody, bell-like
 * body), low-passed and shaped with a smooth attack and an exponential decay.
 */
function tone(c: AudioContext, t: number, o: ToneOptions) {
  if (!master) return;
  const start = t + (o.at ?? 0);
  const attack = o.attack ?? 0.012;

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(o.gain, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + o.dur);

  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;
  lp.Q.value = 0.4;

  lp.connect(g);
  g.connect(master);

  const partials: [number, number][] = [
    [1, 1],
    [2, 0.14],
  ];
  for (const [mult, level] of partials) {
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.value = o.freq * mult;
    const pg = c.createGain();
    pg.gain.value = level;
    osc.connect(pg);
    pg.connect(lp);
    osc.start(start);
    osc.stop(start + o.dur + 0.05);
  }
}

// a pentatonic set (C major pentatonic), so any two notes sound fine together
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const G5 = 783.99;
const A5 = 880;

const RECIPES: Record<SoundName, (c: AudioContext, t: number) => void> = {
  /** buttons: one soft, short tap */
  rustle(c, t) {
    tone(c, t, { freq: E5, dur: 0.18, gain: 0.5 });
  },

  /** closing: two falling notes */
  fold(c, t) {
    tone(c, t, { freq: G5, dur: 0.16, gain: 0.4 });
    tone(c, t, { freq: D5, at: 0.07, dur: 0.24, gain: 0.45 });
  },

  /** opening: two rising notes */
  unfold(c, t) {
    tone(c, t, { freq: D5, dur: 0.16, gain: 0.4 });
    tone(c, t, { freq: G5, at: 0.07, dur: 0.24, gain: 0.45 });
  },

  /** navigation: a light, quick blip, the one you'll hear most, so the quietest */
  flip(c, t) {
    tone(c, t, { freq: A5, dur: 0.13, gain: 0.3, attack: 0.008 });
  },

  /** downloads: a small three-note rising chime */
  tear(c, t) {
    tone(c, t, { freq: C5, dur: 0.2, gain: 0.4 });
    tone(c, t, { freq: E5, at: 0.09, dur: 0.2, gain: 0.4 });
    tone(c, t, { freq: G5, at: 0.18, dur: 0.38, gain: 0.45 });
  },

  /** Pixel's speech bubble has appeared: a bright two-note "ding-dong" in
   *  the shape of the familiar iOS text tone (higher note, then lower),
   *  built from this file's own synthesized tone — no sampled/ripped audio */
  message(c, t) {
    tone(c, t, { freq: 1318.5, dur: 0.16, gain: 0.45, attack: 0.004 });
    tone(c, t, { freq: 987.77, at: 0.1, dur: 0.22, gain: 0.4, attack: 0.004 });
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

  if (name === "message" && messageBuffer) {
    const src = c.createBufferSource();
    src.buffer = messageBuffer;
    const gain = c.createGain();
    gain.gain.value = MESSAGE_VOLUME;
    src.connect(gain);
    gain.connect(c.destination);
    src.start();
    return;
  }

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
