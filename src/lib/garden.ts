/**
 * Type Garden engine: letters that grow stems, leaves and roses as you type.
 * Adapted from "Type Garden" by Akshat Agarwal (type-garden.vercel.app).
 * Canvas 2D, no dependencies. Only the typing view is ported; colours and the
 * typeface come from the site.
 */

type Pt = [number, number];
type Seg = { u0: number; u1: number; layer: number };
type Stem = { t: "stem"; id: number; pts: Pt[]; segs: Seg[]; d0: number; dur: number; w: number; thorns: { u: number; s: number }[] };
type Leaf = { t: "leaf"; id: number; x: number; y: number; a: number; L: number; bend: number; layer: number; d0: number };
type Rose = { t: "rose"; id: number; x: number; y: number; R: number; rot: number; ph1: number; ph2: number; turns: number; layer: number; d0: number };
type El = Stem | Leaf | Rose;
type Letter = {
  ch: string;
  id: number;
  birth: number;
  tb: number;
  ws: number;
  wi: number;
  prev: Letter | null;
  els: El[];
  endEls: El[] | null;
  tend: Stem[];
  cut: number | null;
  dead: number | null;
  x: number;
  y: number;
  tx: number;
  ty: number;
  tw: number;
  lean: Pt;
};
export type GardenColors = { red: string; blue: string; line: string; text: string; vein: string };
type Backend = {
  fill: (p: Pt[], col: string) => void;
  stroke: (p: Pt[], col: string, w: number) => void;
  rect: (x: number, y: number, w: number, h: number, col: string) => void;
  text: (ch: string, x: number, y: number, S: number, col: string) => void;
};
type Params = { roseP: number; leafy: number; dens: number; lean: number; big: number; curvy: number; bridgeP: number; w: number };
type Opts = { tip?: string | null; pts?: Pt[]; base?: Pt; dir?: number; len?: number; d0: number; depth?: number; layer0?: number };

const hash = (n: number) => {
  const x = Math.sin(n) * 43758.5453;
  return x - Math.floor(x);
};
const spr = (t: number, k = 7, w = 16) => (t <= 0 ? 0 : 1 - Math.exp(-t * k) * Math.cos(t * w));
const eo = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const rng = (seed: number) => {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const bez = (a: Pt, b: Pt, c: Pt, d: Pt, n: number): Pt[] => {
  const P: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    P.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]);
  }
  return P;
};
const at = (P: Pt[], u: number): [Pt, number] => {
  const n = P.length;
  const i = Math.min(n - 2, Math.max(1, Math.round(u * (n - 1))));
  return [P[i], Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0])];
};
const jit = (id: number, f: number, amp: number): [number, number, number] =>
  amp ? [(hash(id * 1.37 + f * 7.13) * 2 - 1) * amp, (hash(id * 2.71 + f * 3.11) * 2 - 1) * amp, (hash(id * 5.3 + f * 1.7) * 2 - 1) * 0.035] : [0, 0, 0];

const smoothPath = (c: CanvasRenderingContext2D, p: Pt[], closed: boolean) => {
  const n = p.length;
  if (n < 2) return;
  const m = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (closed) {
    const s = m(p[n - 1], p[0]);
    c.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) {
      const q = m(p[i], p[(i + 1) % n]);
      c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
    }
    c.closePath();
  } else {
    c.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const q = m(p[i], p[i + 1]);
      c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
    }
    c.lineTo(p[n - 1][0], p[n - 1][1]);
  }
};

const vine = (base: Pt, dir: number, len: number, amp: number, waves: number, ph: number, bend: number, n = 40): Pt[] => {
  const P: Pt[] = [[base[0], base[1]]], step = len / n;
  let x = base[0], y = base[1];
  for (let i = 1; i <= n; i++) {
    const u = i / n, a = dir + bend * u + amp * Math.sin(u * Math.PI * waves + ph) * Math.min(1, u * 3);
    x += Math.cos(a) * step;
    y += Math.sin(a) * step;
    P.push([x, y]);
  }
  return P;
};
const curl = (P: Pt[], sign: number, rad: number) => {
  const n = P.length, e = P[n - 1], a = Math.atan2(e[1] - P[n - 2][1], e[0] - P[n - 2][0]);
  const c: Pt = [e[0] - Math.sin(a) * sign * rad, e[1] + Math.cos(a) * sign * rad];
  const a0 = Math.atan2(e[1] - c[1], e[0] - c[0]);
  for (let i = 1; i <= 14; i++) {
    const u = i / 14, t = a0 + sign * u * Math.PI * 1.6, rr = rad * (1 - 0.5 * u);
    P.push([c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]);
  }
  return P;
};
const weave = (r: () => number, startLayer: number): Seg[] => {
  const cuts: number[] = [], nc = 1 + Math.floor(r() * 3);
  for (let i = 0; i < nc; i++) cuts.push(0.15 + r() * 0.7);
  cuts.sort((a, b) => a - b);
  const segs: Seg[] = [];
  let u0 = 0, layer = startLayer;
  for (const c of cuts) {
    if (c <= u0) continue;
    segs.push({ u0, u1: c, layer });
    if (r() < 0.3) u0 = Math.min(0.98, c + 0.02 + r() * 0.03);
    else u0 = c;
    layer = 1 - layer;
  }
  segs.push({ u0, u1: 1, layer });
  return segs;
};
const layerAt = (segs: Seg[], u: number) => {
  for (const s of segs) if (u >= s.u0 && u <= s.u1) return s.layer;
  return segs[segs.length - 1].layer;
};

export class Garden {
  letters: Letter[] = [];
  W = 0;
  H = 0;
  private dpr = 1;
  private g: CanvasRenderingContext2D;
  private uid = 1;
  private cache: Record<string, number> = {};
  private Sd = 0;
  private St = 0;
  private cx = 0;
  private cy = 0;
  private tcx = 0;
  private tcy = 0;
  private lt = 0;
  private lastKey = 0;
  private t0 = performance.now();
  private pointer: Pt | null = null;
  private fa: Record<number, Pt> = {};
  private cc: GardenColors;
  private now = 0;
  private boil: boolean;
  focused = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private font: string,
    private colors: () => GardenColors,
    opts: { reduced: boolean },
  ) {
    this.g = canvas.getContext("2d")!;
    this.cc = colors();
    this.boil = !opts.reduced;
  }

  resize(w: number, h: number, dpr: number) {
    this.W = w;
    this.H = h;
    this.dpr = Math.min(2, dpr);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.layout(true);
  }

  setFont(font: string) {
    this.font = font;
    this.cache = {};
    this.layout();
  }

  setPointer(p: Pt | null) {
    this.pointer = p;
  }

  private mw(ch: string) {
    if (this.cache[ch] != null) return this.cache[ch];
    this.g.font = `400 100px ${this.font}`;
    let w = this.g.measureText(ch).width / 100;
    if (ch === " ") w *= 1.4;
    return (this.cache[ch] = w);
  }

  private get alive() {
    return this.letters.filter((l) => !l.dead);
  }

  text() {
    return this.alive.map((l) => l.ch).join("");
  }

  /** instant: no growth animation, used for reduced motion */
  add(ch: string, instant = false) {
    const now = performance.now(), A = this.alive, last = A[A.length - 1];
    this.lastKey = now;
    const birth = instant ? now - 1e5 : now;
    if (ch === " ") {
      if (last && last.ch !== " ") {
        last.cut = birth;
        this.genEnd(last, birth - last.birth);
      }
      this.letters.push({ ch: " ", id: this.uid++, birth, tb: birth, ws: 0, wi: 0, prev: null, els: [], endEls: null, tend: [], cut: null, dead: null, x: 0, y: 0, tx: 0, ty: 0, tw: 0, lean: [0, 0] });
      this.layout();
      return;
    }
    const same = !!last && last.ch !== " ";
    const l: Letter = {
      ch, id: this.uid++, birth, tb: birth,
      ws: same ? last!.ws : Math.floor(Math.random() * 1e9), wi: same ? last!.wi + 1 : 0, prev: same ? last! : null,
      els: [], endEls: null, tend: [], cut: null, dead: null, x: 0, y: 0, tx: 0, ty: 0, tw: 0, lean: [0, 0],
    };
    this.gen(l);
    this.letters.push(l);
    this.layout();
  }

  backspace() {
    const now = performance.now(), A = this.alive, last = A[A.length - 1];
    this.lastKey = now;
    if (!last) return;
    last.dead = now;
    const pv = A[A.length - 2];
    if (pv && pv.ch !== " ") {
      pv.cut = null;
      pv.endEls = null;
      pv.tb = now;
    }
    this.layout();
  }

  /** every letter withers at once */
  witherAll() {
    const now = performance.now();
    for (const l of this.letters) if (!l.dead) l.dead = now;
    this.lastKey = now;
  }

  // ---------- layout ----------

  private layout(snap = false) {
    if (!this.W) return;
    const A = this.alive;
    const total = A.reduce((s, l) => s + this.mw(l.ch), 0);
    const S = total > 0 ? Math.min(this.H * 0.3, (this.W * 0.86) / total) : this.H * 0.3;
    let x = this.W / 2 - (total * S) / 2;
    const y = this.H * 0.72;
    for (const l of A) {
      const w = this.mw(l.ch) * S;
      l.tx = x + w / 2;
      l.ty = y;
      l.tw = w;
      x += w;
      if (snap || !l.x) {
        l.x = l.tx;
        l.y = l.ty;
      }
    }
    const last = A[A.length - 1];
    this.St = S;
    this.tcx = last ? last.tx + last.tw / 2 + 0.07 * S : this.W / 2;
    this.tcy = last ? last.ty - 0.33 * S : y - 0.33 * S;
    if (snap || !this.Sd) {
      this.Sd = S;
      this.cx = this.tcx;
      this.cy = this.tcy;
    }
  }

  // ---------- growth ----------

  private wordParams(ws: number): Params {
    const r = rng(ws * 7 + 13);
    return { roseP: 0.3 + r() * 0.3, leafy: 0.6 + r() * 0.8, dens: 1, lean: (r() - 0.5) * 0.6, big: 0.85 + r() * 0.45, curvy: 0.8 + r() * 0.6, bridgeP: Math.min(0.95, 0.45 + r() * 0.35), w: 0.5 };
  }

  private grow(r: () => number, E: El[], nid: () => number, p: Params, o: Opts) {
    const tip = o.tip || (r() < p.roseP ? "rose" : r() < 0.45 ? "fan" : r() < 0.6 ? "leaf" : "curl");
    let P = o.pts || vine(o.base!, o.dir!, o.len!, (0.35 + r() * 0.45) * p.curvy, 1 + r() * 1.6, r() * 6.28, (r() - 0.5) * 1.2, 40);
    if (tip === "curl") P = curl(P, r() < 0.5 ? -1 : 1, 0.05 + r() * 0.05);
    const segs = weave(r, o.layer0 != null ? o.layer0 : r() < 0.5 ? 0 : 1);
    const dur = Math.max(320, (o.len || 0.8) * 620);
    const thorns: { u: number; s: number }[] = [];
    const nt = Math.floor(r() * 2.5);
    for (let i = 0; i < nt; i++) thorns.push({ u: 0.15 + r() * 0.65, s: r() < 0.5 ? -1 : 1 });
    E.push({ t: "stem", id: nid(), pts: P, segs, d0: o.d0, dur, w: o.depth ? 0.82 : 1, thorns });
    const nl = Math.floor(r() * 2.8 * p.leafy);
    let sd = r() < 0.5 ? -1 : 1;
    for (let i = 0; i < nl; i++) {
      const u = 0.25 + r() * 0.6, [q, a] = at(P, u);
      sd = -sd;
      E.push({ t: "leaf", id: nid(), x: q[0], y: q[1], a: a + sd * (0.55 + r() * 0.5), L: (0.14 + r() * 0.2) * (o.depth ? 0.8 : 1), bend: (r() - 0.5) * 1.2, layer: layerAt(segs, u), d0: o.d0 + dur * u });
    }
    const [tp, ta] = at(P, 1), td = o.d0 + dur * 0.8, tl = layerAt(segs, 1);
    if (tip === "rose") {
      const R = (0.13 + r() * 0.15) * p.big * (o.depth ? 0.75 : 1);
      // a rose over the letter body mostly goes behind it, so the letter stays readable
      const over = tp[1] > -0.78 && tp[1] < 0.05 && Math.abs(tp[0]) < p.w * 0.5;
      const layer = over ? (r() < 0.22 ? 1 : 0) : r() < 0.6 ? 1 : tl;
      E.push({ t: "rose", id: nid(), x: tp[0], y: tp[1], R, rot: (r() - 0.5) * 1.0, ph1: r() * 6.28, ph2: r() * 6.28, turns: 1.8 + r() * 1, layer, d0: td });
      if (r() < 0.2) {
        const oo = ta + (r() < 0.5 ? 1 : -1) * 1.3;
        E.push({ t: "rose", id: nid(), x: tp[0] + Math.cos(oo) * R * 1.4, y: tp[1] + Math.sin(oo) * R * 1.4, R: R * (0.6 + r() * 0.3), rot: (r() - 0.5) * 1.2, ph1: r() * 6.28, ph2: r() * 6.28, turns: 1.8 + r(), layer, d0: td + 120 });
      }
    } else if (tip === "fan") {
      const spread = 0.6 + r() * 0.3;
      for (let j = 0; j < 2; j++) E.push({ t: "leaf", id: nid(), x: tp[0], y: tp[1], a: ta + (j - 0.5) * spread, L: 0.2 + r() * 0.2, bend: (j - 0.5) * 0.8, layer: tl, d0: td + j * 60 });
    } else if (tip === "leaf") {
      E.push({ t: "leaf", id: nid(), x: tp[0], y: tp[1], a: ta + (r() - 0.5) * 0.3, L: 0.16 + r() * 0.16, bend: r() - 0.5, layer: tl, d0: td });
    }
    if (!o.depth && r() < 0.3) {
      const u = 0.35 + r() * 0.35, [q, a] = at(P, u);
      this.grow(r, E, nid, p, { base: q, dir: a + (r() < 0.5 ? -1 : 1) * (0.7 + r() * 0.4), len: (o.len || 0.8) * (0.35 + r() * 0.2), d0: o.d0 + dur * u, depth: 1, layer0: layerAt(segs, u) });
    }
  }

  private gen(l: Letter) {
    const r = rng((l.ws ^ Math.imul(l.wi + 1, 2654435761)) + Math.floor(Math.random() * 1e6));
    const p = this.wordParams(l.ws), E: El[] = [];
    let k0 = 0;
    const nid = () => l.id * 100 + k0++;
    const w = this.mw(l.ch), inX = () => (r() - 0.5) * w * 0.7;
    p.w = w;
    const nUp = 1 + (r() < 0.45 ? 1 : 0);
    for (let i = 0; i < nUp; i++) {
      this.grow(r, E, nid, p, { base: [inX(), -r() * 0.3], dir: -Math.PI / 2 + p.lean * 0.5 + (r() - 0.5) * 0.7, len: 0.6 + r() * 0.5, d0: 40 + i * 130, tip: l.wi === 0 && i === 0 ? "rose" : null });
    }
    if (r() < 0.4) this.grow(r, E, nid, p, { base: [inX(), -0.1 - r() * 0.35], dir: Math.PI / 2 + (r() - 0.5) * 0.8, len: 0.35 + r() * 0.35, d0: 160 });
    if (l.prev && r() < p.bridgeP) {
      const px = -(this.mw(l.prev.ch) + w) / 2;
      const a: Pt = [inX(), -0.05 - r() * 0.55], b: Pt = [px + (r() - 0.5) * 0.25, -0.05 - r() * 0.55];
      const bulge = (r() < 0.55 ? -1 : 1) * (0.4 + r() * 0.4), dx = b[0] - a[0];
      let P = bez(a, [a[0] + dx * 0.15, a[1] + bulge], [b[0] - dx * 0.15, b[1] + bulge * 0.9], b, 40);
      if (r() < 0.45) P = P.slice(0, Math.floor(P.length * (0.7 + r() * 0.2)));
      this.grow(r, E, nid, p, { pts: P, len: Math.abs(dx) + Math.abs(bulge), d0: 90, tip: r() < 0.5 ? "curl" : r() < 0.5 ? "leaf" : "rose" });
    }
    if (l.wi === 0) this.grow(r, E, nid, p, { base: [-w * 0.3, -0.15 - r() * 0.4], dir: Math.PI + (r() - 0.5) * 1.2, len: 0.45 + r() * 0.3, d0: 120, tip: "curl" });
    l.els = E;
    l.endEls = null;
    // the short stem a word ends on until space cuts it
    const T: El[] = [], tr = rng(l.id * 977 + Math.floor(Math.random() * 1e6));
    this.grow(tr, T, () => l.id * 100 + 90 + T.length, p, { base: [w * 0.25, -0.1 - tr() * 0.45], dir: (tr() - 0.5) * 1.4, len: 0.45 + tr() * 0.25, d0: 0, tip: "curl", depth: 1 });
    l.tend = T.filter((e): e is Stem => e.t === "stem").slice(0, 1);
  }

  private genEnd(l: Letter, rel: number) {
    const r = rng(l.ws + l.wi * 31 + Math.floor(Math.random() * 1e6)), p = this.wordParams(l.ws), E: El[] = [];
    let k0 = 50;
    const nid = () => l.id * 100 + k0++;
    const w = this.mw(l.ch), n = 1 + Math.floor(r() * 2.5);
    p.w = w;
    for (let i = 0; i < n; i++) {
      const dir = -Math.PI / 2 + 0.6 + (i - (n - 1) / 2) * 0.9 + (r() - 0.5) * 0.4;
      this.grow(r, E, nid, p, { base: [(r() - 0.2) * w * 0.6, -r() * 0.5], dir, len: 0.4 + r() * 0.45, d0: rel + 40 + i * 90, depth: 1, tip: i === 0 || r() < 0.5 ? "rose" : "fan" });
    }
    l.endEls = E;
  }

  // ---------- drawing ----------

  private backend(): Backend {
    const g = this.g;
    return {
      fill: (p, col) => { g.beginPath(); smoothPath(g, p, true); g.fillStyle = col; g.fill(); },
      stroke: (p, col, w) => { g.beginPath(); smoothPath(g, p, false); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); },
      rect: (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); },
      text: (ch, x, y, S, col) => { g.font = `400 ${S}px ${this.font}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = col; g.fillText(ch, x, y); },
    };
  }

  private strokeRange(B: Backend, P: Pt[], a: number, b: number, col: string, w: number) {
    const n = P.length - 1, ia = a * n, ib = b * n;
    const lerp = (t: number): Pt => {
      const i = Math.min(n - 1, Math.floor(t)), f = t - i;
      return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
    };
    const pts: Pt[] = [lerp(ia)];
    for (let i = Math.floor(ia) + 1; i < ib; i++) pts.push(P[i]);
    pts.push(lerp(ib));
    if (pts.length >= 2) B.stroke(pts, col, w);
  }

  private thorn(B: Backend, P: Pt[], u: number, s: number, S: number) {
    const [p, a] = at(P, u), d = a + s * 2.3, L = S * 0.045;
    B.stroke([p, [p[0] + Math.cos(d) * L, p[1] + Math.sin(d) * L]], this.cc.blue, S * 0.022);
  }

  private drawLeaf(B: Backend, bx: number, by: number, a: number, L: number, bend: number) {
    if (L < 0.5) return;
    const ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
    const ax = (u: number): Pt => { const b = Math.sin(Math.PI * u) * bend * 0.15 * L; return [bx + ca * u * L + px * b, by + sa * u * L + py * b]; };
    const hw = (u: number) => L * 0.18 * Math.sin(Math.PI * Math.pow(u, 0.8));
    const N = 12, s1: Pt[] = [], s2: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, c = ax(u), w = hw(u);
      s1.push([c[0] + px * w, c[1] + py * w]);
      s2.push([c[0] - px * w, c[1] - py * w]);
    }
    const tip = ax(1), base = ax(0);
    B.fill([base, ...s1.slice(1, N), tip, tip, ...s2.slice(1, N).reverse(), base], this.cc.blue);
    if (L > 6) {
      const v: Pt[] = [];
      for (let i = 0; i <= 8; i++) v.push(ax(0.08 + (0.72 * i) / 8));
      B.stroke(v, this.cc.vein, Math.max(0.8, L * 0.03));
    }
  }

  private drawRose(B: Backend, cx: number, cy: number, R: number, rot: number, e: Rose, a: number, tl: Pt | null) {
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const tm = tl ? Math.hypot(tl[0], tl[1]) : 0, ux = tm ? tl![0] / tm : 0, uy = tm ? tl![1] / tm : 0, sq = -0.28 * tm;
    const T = (x: number, y: number, z = 0): Pt => {
      let dx = x * cr - y * sr, dy = x * sr + y * cr;
      if (tm) { const k = (dx * ux + dy * uy) * sq; dx += k * ux + tl![0] * R * z; dy += k * uy + tl![1] * R * z; }
      return [cx + dx, cy + dy];
    };
    // petals back to front: [cx, cy, rx, ry, angle, depth, edge]
    const P = [
      [0, -0.36, 0.56, 0.54, 0, 0, 0],
      [-0.5, -0.06, 0.6, 0.6, -0.35, 0, 0],
      [0.52, -0.06, 0.6, 0.6, 0.35, 0, 0],
      [-0.42, 0.3, 0.62, 0.48, 0.2, 0.12, 1],
      [0.47, 0.3, 0.62, 0.48, -0.2, 0.12, 1],
      [0.05, 0.42, 0.56, 0.38, 0, 0.14, 0],
    ];
    const ax0 = 0, ay0 = 0.5, lw = Math.max(0.8, R * 0.045), st = 85;
    P.forEach((q, i) => {
      const s = spr((a - i * st) / 1000, 8, 14);
      if (s <= 0.001) return;
      const open = (1 - Math.min(1, s)) * (q[0] < 0 ? 0.5 : -0.5), ang = q[4] + open, ca = Math.cos(ang), sa = Math.sin(ang);
      const pt = (th: number): Pt => {
        const rr = 1 + 0.08 * Math.sin(3 * th + e.ph1 + i) + 0.04 * Math.sin(5 * th + e.ph2);
        const lx = Math.cos(th) * q[2] * rr, ly = Math.sin(th) * q[3] * rr;
        const px = q[0] + lx * ca - ly * sa, py = q[1] + lx * sa + ly * ca;
        return T((ax0 + (px - ax0) * s) * R, (ay0 + (py - ay0) * s) * R, q[5]);
      };
      const pts: Pt[] = [];
      for (let k = 0; k < 26; k++) pts.push(pt((k / 26) * Math.PI * 2));
      B.fill(pts, this.cc.red);
      if (q[6] && R >= 12 && s > 0.4) {
        const arc: Pt[] = [];
        for (let k = 0; k <= 14; k++) arc.push(pt(Math.PI * (1.18 + (0.64 * k) / 14)));
        this.strokeRange(B, arc, 0, Math.min(1, (s - 0.4) / 0.5), this.cc.line, lw * 0.8);
      }
    });
    const fr = eo((a - P.length * st - 80) / 520);
    if (fr > 0 && R > 3) {
      const sp: Pt[] = [], scl: Pt[] = [];
      const turns = R < 20 ? Math.min(e.turns, 1.3) : R < 32 ? e.turns * 0.8 : e.turns;
      for (let i = 0; i <= 70; i++) {
        const u = i / 70, th = e.ph1 + u * turns * Math.PI * 2, rr = R * (0.08 + 0.57 * u);
        sp.push(T(Math.cos(th) * rr * 1.05, Math.sin(th) * rr * 0.72 - 0.12 * R, 0.34 - 0.24 * u));
      }
      this.strokeRange(B, sp, 0, fr, this.cc.line, lw);
      if (R >= 14) {
        for (let i = 0; i <= 36; i++) {
          const u = i / 36;
          scl.push(T((-0.72 + 1.5 * u) * R, 0.36 * R + 0.16 * R * Math.abs(Math.sin(u * Math.PI * 3)), 0.18));
        }
        this.strokeRange(B, scl, 0, fr, this.cc.line, lw);
      }
    }
  }

  /** a rose leans its face toward the pointer */
  private faceTurn(e: Rose, x: number, y: number): Pt {
    let wx = 0, wy = 0;
    const A = this.pointer;
    if (A) {
      const dx = A[0] - x, dy = A[1] - y, d = Math.hypot(dx, dy), reach = 300;
      if (d < reach && d > 0.001) {
        const w = 1 - d / reach, s = w * w * (3 - 2 * w) * Math.min(1, d / 40);
        wx = (dx / d) * s;
        wy = (dy / d) * s;
      }
    }
    const c = this.fa[e.id] || [0, 0];
    c[0] += (wx - c[0]) * 0.09;
    c[1] += (wy - c[1]) * 0.09;
    this.fa[e.id] = c;
    return c;
  }

  // sway while a letter is young, and a lean toward the pointer
  private wpt(l: Letter, S: number, x: number, y: number): Pt {
    const t = (this.now - l.birth) / 1000;
    if (t > 0 && t < 2.5) {
      const hh = Math.max(0, (l.y - y) / S), dmp = Math.exp(-t * 3.2), dir = l.id % 2 ? 1 : -1;
      x += S * 0.07 * hh * dmp * Math.sin(t * 11) * dir;
      y += S * 0.035 * hh * dmp * Math.sin(t * 11 + 1.2);
    }
    const hh = Math.min(2.5, Math.max(0, (l.y - y) / S)), f = hh * hh * 0.5 + hh * 0.5;
    return [x + l.lean[0] * S * 0.1 * f, y + l.lean[1] * S * 0.05 * f];
  }

  private drawStem(B: Backend, e: Stem, l: Letter, age: number, kk: number, S: number, f: number, amp: number, layer: number, frO?: number) {
    const fr = frO != null ? frO : eo((age - e.d0) / e.dur) * kk;
    if (fr <= 0) return;
    const j = jit(e.id, f, amp);
    const P = e.pts.map((p) => this.wpt(l, S, l.x + p[0] * S + j[0], l.y + p[1] * S + j[1]));
    for (const sg of e.segs) {
      if (sg.layer !== layer) continue;
      const b = Math.min(sg.u1, fr);
      if (b <= sg.u0) continue;
      this.strokeRange(B, P, sg.u0, b, this.cc.blue, S * 0.022 * e.w);
    }
    for (const th of e.thorns) if (fr > th.u && layerAt(e.segs, th.u) === layer) this.thorn(B, P, th.u, th.s, S);
  }

  private drawEl(B: Backend, e: Leaf | Rose, l: Letter, age: number, kk: number, S: number, f: number, amp: number) {
    const j = jit(e.id, f, amp);
    const wx = (x: number, y: number) => this.wpt(l, S, l.x + x * S + j[0], l.y + y * S + j[1]);
    if (e.t === "leaf") {
      const sc = spr((age - e.d0) / 1000, 7, 15) * kk;
      if (sc <= 0) return;
      const p = wx(e.x, e.y);
      this.drawLeaf(B, p[0], p[1], e.a + j[2], e.L * S * sc, e.bend);
    } else {
      const a = age - e.d0;
      if (a < 0 || kk <= 0.001) return;
      const p = wx(e.x, e.y), tl = this.faceTurn(e, p[0], p[1]);
      this.drawRose(B, p[0], p[1], e.R * S * kk, e.rot + j[2] + tl[0] * 0.22, e, a, tl);
    }
  }

  private render(B: Backend, now: number) {
    const S = this.Sd, L = this.letters, act = L.filter((l) => !l.dead);
    this.cc = this.colors();
    this.now = now;
    for (const l of L) {
      let tx = 0, ty = 0;
      const A = !l.dead && l.ch !== " " ? this.pointer : null;
      if (A) {
        const dx = A[0] - l.x, dy = A[1] - (l.y - S * 0.6), d = Math.hypot(dx, dy), reach = Math.max(200, S * 3.2);
        if (d < reach && d > 1) { const w = 1 - d / reach, s = w * w * (3 - 2 * w); tx = (dx / d) * s; ty = (dy / d) * s; }
      }
      l.lean[0] += (tx - l.lean[0]) * 0.07;
      l.lean[1] += (ty - l.lean[1]) * 0.07;
    }
    const f = this.boil ? Math.floor(now / 120) : 0, amp = this.boil ? Math.max(0.8, S * 0.01) : 0;
    const kd = (l: Letter) => (l.dead ? 1 - eo((now - l.dead) / 260) : 1);
    const draw = (layer: number) => {
      for (const l of L) {
        if (l.ch === " ") continue;
        const age = now - l.birth, kk = kd(l);
        const each = (e: El) => {
          if (e.t === "stem") this.drawStem(B, e, l, age, kk, S, f, amp, layer);
          else if (e.layer === layer) this.drawEl(B, e, l, age, kk, S, f, amp);
        };
        l.els.forEach(each);
        if (l.endEls) l.endEls.forEach(each);
        const i = act.indexOf(l), nx = i >= 0 ? act[i + 1] : null;
        if (l.tend.length && (l.dead || !nx || nx.ch === " ")) {
          let fr = eo((now - l.tb - 150) / 450);
          if (l.cut != null) fr *= 1 - eo((now - l.cut) / 150) * Math.min(0.85, 20 / (0.6 * S));
          for (const e of l.tend) this.drawStem(B, e, l, age, kk, S, f, amp, layer, fr * kk);
        }
      }
    };
    draw(0);
    for (const l of L) if (l.ch !== " " && !l.dead) B.text(l.ch, l.x, l.y, S, this.cc.text);
    // withering letters fade with their plants
    for (const l of L) if (l.ch !== " " && l.dead) { this.g.globalAlpha = kd(l); B.text(l.ch, l.x, l.y, S, this.cc.text); this.g.globalAlpha = 1; }
    draw(1);
  }

  /** advance and draw one frame */
  frame(now: number) {
    if (!this.W) return;
    const dt = Math.min(64, now - (this.lt || now));
    this.lt = now;
    const k = 1 - Math.exp(-dt / 80);
    this.Sd += (this.St - this.Sd) * k;
    this.cx += (this.tcx - this.cx) * k;
    this.cy += (this.tcy - this.cy) * k;
    for (const l of this.letters) if (!l.dead) { l.x += (l.tx - l.x) * k; l.y += (l.ty - l.y) * k; }
    this.letters = this.letters.filter((l) => !(l.dead && now - l.dead > 300));
    const g = this.g, d = this.dpr;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, this.W, this.H);
    const B = this.backend();
    this.render(B, now);
    if (this.focused) {
      const S = this.Sd, on = now - this.lastKey < 500 || Math.floor(now / 530) % 2 === 0, hf = eo((now - this.t0) / 600);
      if (on && hf > 0) {
        const h = 0.8 * S * hf, w = Math.max(2, S * 0.03);
        B.rect(this.cx - w / 2, this.cy - h / 2, w, h, this.cc.text);
      }
    }
  }
}
