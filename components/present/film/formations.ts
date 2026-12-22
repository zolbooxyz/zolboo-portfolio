// Target shapes for the particle film. Every shape is built from the same N
// particles, so moving between two beats is always the same matter rearranging.
export const N = 12000;
export const PEOPLE = 100;
export const PER = N / PEOPLE;

export type V3 = [number, number, number];
export type RGB = [number, number, number];
export type Formation = { pos: Float32Array; col: Float32Array; size: Float32Array; flow: Float32Array };

// linear-ish RGB of the site's dark-mode system colours
export const C: Record<"pink" | "purple" | "blue" | "green" | "orange" | "red" | "teal" | "white" | "gray" | "dim", RGB> = {
  pink: [1, 0.1, 0.22],
  purple: [0.52, 0.16, 0.95],
  blue: [0.05, 0.32, 1],
  green: [0.06, 0.75, 0.2],
  orange: [1, 0.4, 0.03],
  red: [1, 0.12, 0.08],
  teal: [0.15, 0.65, 1],
  white: [0.8, 0.85, 1],
  gray: [0.2, 0.21, 0.25],
  dim: [0.05, 0.055, 0.075],
};

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type Rand = () => number;
type Sampler = (r: Rand) => V3;

const blank = (): Formation => ({
  pos: new Float32Array(N * 3),
  col: new Float32Array(N * 3),
  size: new Float32Array(N),
  flow: new Float32Array(N),
});
const put = (f: Formation, i: number, p: V3, c: RGB, size: number, flow = 0) => {
  f.pos.set(p, i * 3);
  f.col.set(c, i * 3);
  f.size[i] = size;
  f.flow[i] = flow;
};

const dir = (r: Rand): V3 => {
  const z = r() * 2 - 1;
  const a = r() * Math.PI * 2;
  const q = Math.sqrt(1 - z * z);
  return [q * Math.cos(a), q * Math.sin(a), z];
};

// ── samplers ──────────────────────────────────────────────────────────────
export const ball = (c: V3, R: number, shell = 0): Sampler => (r) => {
  const d = dir(r);
  const k = R * (shell ? 1 - shell * r() : Math.cbrt(r()));
  return [c[0] + d[0] * k, c[1] + d[1] * k, c[2] + d[2] * k];
};
export const box = (x0: number, x1: number, y: number, h: number, z = 0): Sampler => (r) => {
  const a = r() * Math.PI * 2;
  const q = (Math.sqrt(r()) * h) / 2;
  return [x0 + r() * (x1 - x0), y + Math.cos(a) * q, z + Math.sin(a) * q];
};
// rectangular bar for charts: x0→x1, y0→y1
export const beam = (x0: number, x1: number, y0: number, y1: number, d = 0.3): Sampler => (r) => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), (r() - 0.5) * d];
// straight rod from a to b
export const rod = (a: V3, b: V3, w = 0.06): Sampler => (r) => {
  const t = r();
  const q = (): number => (r() - 0.5) * w;
  return [a[0] + (b[0] - a[0]) * t + q(), a[1] + (b[1] - a[1]) * t + q(), a[2] + (b[2] - a[2]) * t + q()];
};
// arc of a ring facing the camera; frac 1 = full circle, starts at 12 o'clock
export const arc = (c: V3, R: number, tube: number, from = 0, to = 1): Sampler => (r) => {
  const a = Math.PI / 2 - (from + r() * (to - from)) * Math.PI * 2;
  const b = r() * Math.PI * 2;
  const q = Math.sqrt(r()) * tube;
  return [c[0] + Math.cos(a) * (R + Math.cos(b) * q), c[1] + Math.sin(a) * (R + Math.cos(b) * q), c[2] + Math.sin(b) * q];
};
// flat orbit around a centre, tilted toward the viewer
export const orbit = (c: V3, R: number, tilt: number, w = 0.05): Sampler => (r) => {
  const a = r() * Math.PI * 2;
  const k = R + (r() - 0.5) * w;
  return [c[0] + Math.cos(a) * k, c[1] + Math.sin(a) * k * Math.sin(tilt), c[2] + Math.sin(a) * k * Math.cos(tilt)];
};
const halfCapsule = (c: V3, R: number, L: number, tilt: number, side: 1 | -1): Sampler => (r) => {
  const cyl = (2 * Math.PI * R * L) / (2 * Math.PI * R * L + 2 * Math.PI * R * R);
  let x: number, y: number, z: number;
  if (r() < cyl) {
    const a = r() * Math.PI * 2;
    [x, y, z] = [R * Math.cos(a), 0.06 + r() * L, R * Math.sin(a)];
  } else {
    const d = dir(r);
    [x, y, z] = [d[0] * R, L + Math.abs(d[1]) * R, d[2] * R];
  }
  y *= side;
  const s = Math.sin(tilt), k = Math.cos(tilt);
  return [c[0] + x * k - y * s, c[1] + x * s + y * k, c[2] + z];
};
// letters and numerals, sampled from a canvas
export const text = (str: string, c: V3, h: number, depth = 0.5): Sampler => {
  const cv = document.createElement("canvas");
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  const font = "800 160px -apple-system, 'SF Pro Display', Inter, system-ui, sans-serif";
  g.font = font;
  const w = Math.ceil(g.measureText(str).width) + 20;
  cv.width = w;
  cv.height = 220;
  g.font = font;
  g.fillStyle = "#fff";
  g.textBaseline = "middle";
  g.fillText(str, 10, 110);
  const d = g.getImageData(0, 0, w, 220).data;
  const on: number[] = [];
  for (let i = 3; i < d.length; i += 4) if (d[i] > 128) on.push((i - 3) / 4);
  const k = h / 116; // cap height of the 160px face
  return (r) => {
    const p = on[Math.floor(r() * on.length)];
    return [c[0] + ((p % w) + r() - w / 2) * k, c[1] - (Math.floor(p / w) + r() - 110) * k, c[2] + (r() - 0.5) * depth];
  };
};

// additive light piles up in dense shapes; keep the hue from burning out to white
const GAIN = 0.5;

// ── composition ───────────────────────────────────────────────────────────
export type Group = { at: Sampler; w: number; col: RGB; size?: number; flow?: number };
export function compose(groups: Group[], seed = 1): Formation {
  const f = blank();
  const r = rng(seed);
  const total = groups.reduce((s, g) => s + g.w, 0);
  // deal indices in a scattered order, so every shape draws from the whole cloud
  let i = 0;
  let acc = 0;
  for (const g of groups) {
    acc += g.w;
    const end = Math.min(N, Math.round((acc / total) * N));
    for (; i < end; i++) {
      const k = (i * 7919) % N;
      const shade = (0.75 + r() * 0.5) * GAIN;
      put(f, k, g.at(r), [g.col[0] * shade, g.col[1] * shade, g.col[2] * shade], (g.size ?? 1) * (0.7 + r() * 0.6), g.flow ?? 0);
    }
  }
  return f;
}

// 100 respondents, one glowing bead each. Bead p always owns the same particles,
// so a person can be followed from beat to beat.
export type Bead = { p: V3; col: RGB; r?: number };
export function people(beads: Bead[]): Formation {
  const f = blank();
  const r = rng(5);
  for (let b = 0; b < PEOPLE; b++) {
    const { p, col, r: R = 0.34 } = beads[b];
    for (let j = 0; j < PER; j++) {
      const q = 1 - (2 * (j + 0.5)) / PER;
      const a = j * 2.399963;
      const s = Math.sqrt(1 - q * q);
      const k = R * (0.82 + r() * 0.18);
      const lit = 0.55 + 0.55 * Math.max(0, (s * Math.sin(a) + q + 0.6) / 2); // soft top light
      put(f, b * PER + j, [p[0] + s * Math.cos(a) * k, p[1] + s * Math.sin(a) * k, p[2] + q * k], [col[0] * lit, col[1] * lit, col[2] * lit], 0.8);
    }
  }
  return f;
}

// sunflower disc: n beads, evenly spaced, gently domed
export const disc = (n: number, c: V3, gap = 0.52): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const R = gap * Math.sqrt(i + 0.5);
    const a = i * 2.399963;
    return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a), c[2] + Math.sqrt(Math.max(0, n * gap * gap * 1.4 - R * R)) * 0.3];
  });
export const grid = (c: V3, gap = 1.04): V3[] =>
  Array.from({ length: PEOPLE }, (_, i) => {
    const x = (i % 10) - 4.5;
    const y = 4.5 - Math.floor(i / 10);
    return [c[0] + x * gap, c[1] + y * gap, c[2] + Math.sin(x * 0.7) * 0.5 + Math.cos(y * 0.6) * 0.5];
  });
// those left out of a count: a wide, dim halo behind the subject
export const halo = (n: number, c: V3, R: number): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = i * 2.399963;
    const k = R + ((i * 37) % 10) * 0.16;
    const z = -3 - ((i * 53) % 10) * 0.25;
    const s = (20 - z) / 20; // undo perspective (camera at z = 20) so the halo stays centred
    return [(c[0] + Math.cos(a) * k) * s, (c[1] + Math.sin(a) * k * 0.92) * s, c[2] + z];
  });
// n beads spread evenly inside a medical cross
export const cross = (n: number, c: V3, arm = 4.6, half = 1.6): V3[] => {
  const r = rng(11);
  const pts: V3[] = [];
  const inside = (x: number, y: number) => Math.abs(x) < half || Math.abs(y) < half;
  while (pts.length < n) {
    let best: V3 | null = null;
    let far = -1;
    for (let k = 0; k < 260; k++) {
      const x = (r() * 2 - 1) * arm;
      const y = (r() * 2 - 1) * arm;
      if (!inside(x, y)) continue;
      let d = 1e9;
      for (const q of pts) d = Math.min(d, (q[0] - c[0] - x) ** 2 + (q[1] - c[1] - y) ** 2);
      if (d > far) {
        far = d;
        best = [c[0] + x, c[1] + y, c[2]];
      }
    }
    if (best) pts.push(best);
  }
  return pts;
};

export const capsule = (c: V3, R: number, L: number, tilt: number, dust = 0.12): Group[] => [
  { at: halfCapsule(c, R, L, tilt, 1), w: 1, col: [0.9, 0.09, 0.22], size: 0.95 },
  { at: halfCapsule(c, R, L, tilt, -1), w: 1, col: [0.4, 0.43, 0.55], size: 0.95 },
  { at: ball(c, (R + L) * 1.9, 0.35), w: dust * 2, col: [0.3, 0.12, 0.4], size: 0.8 },
];

// solid sphere whose lowest `frac` of particles (by volume) is lit
export function filled(c: V3, R: number, frac: number, on: RGB, off: RGB): Formation {
  const f = compose([{ at: ball(c, R), w: 1, col: [1, 1, 1] }], 3);
  const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => f.pos[a * 3 + 1] - f.pos[b * 3 + 1]);
  order.forEach((i, k) => f.col.set(k < frac * N ? on : off, i * 3));
  return f;
}
