// The thinking orb as plain numbers: each state is a function of time that places every dot, with no
// React, DOM or colour, so the server's still frame and the browser's first frame are one picture.

// The states, in the order a run meets them: the working ones, then the three endings.
const THINKING_ORB_STATES = [
  "reading",
  "working",
  "writing",
  "done",
  "failed",
  "asking",
] as const;

type ThinkingOrbState = (typeof THINKING_ORB_STATES)[number];

// `full` is 96 dots for an orb of 36 px and up, `mini` 12 dots drawn again for a line of text.
type ThinkingOrbDetail = "full" | "mini";

// Every state of one drawing has as many dots, so a change of state moves the same dots.
const THINKING_ORB_COUNT: Record<ThinkingOrbDetail, number> = {
  full: 96,
  mini: 12,
};

// The frame each state rests at, in seconds: what the server, reduced motion and a held orb show.
const THINKING_ORB_REST: Record<ThinkingOrbState, number> = {
  reading: 1.35,
  working: 1,
  writing: 1.3,
  done: 2,
  failed: 2,
  asking: 1.3,
};

// When a tick or a cross has landed, in seconds from its start; an exclamation mark breathes on.
const THINKING_ORB_SETTLES: Partial<Record<ThinkingOrbState, number>> = {
  done: 1,
  failed: 0.9,
};

// A dot's light is one of this many steps of the ink, from a trace of it to all of it.
const THINKING_ORB_STEPS = 20;

const TAU = Math.PI * 2;
// How far a dot swells and spreads as it comes toward the eye.
const NEAR = 0.16;
// Every ring is tipped this far toward the eye, so its face is seen and not its edge.
const TIP = 0.42;
const TIP_C = Math.cos(TIP);
const TIP_S = Math.sin(TIP);

// A drawing's dot count, a dot's radius and how far the formation reaches, in the orb's unit.
const SIZE: Record<ThinkingOrbDetail, { n: number; r: number; R: number }> = {
  full: { n: 96, r: 0.043, R: 0.9 },
  mini: { n: 12, r: 0.125, R: 0.74 },
};
const MINI_R = SIZE.mini.r;

// A cubic-bezier timing curve as a function, solved for x by Newton steps.
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const slope = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(slope) < 1e-6) break;
      t = Math.min(
        1,
        Math.max(0, t - (((ax * t + bx) * t + cx) * t - x) / slope),
      );
    }

    return ((ay * t + by) * t + cy) * t;
  };
}

// The ease a change of state travels on: cubic-bezier(0.77, 0, 0.175, 1).
const thinkingOrbEase: (x: number) => number = bezier(0.77, 0, 0.175, 1);

// Writes dot i as x, y, radius and light, nearer dots (z toward 1) larger and further out.
function put(
  out: Float32Array,
  i: number,
  x: number,
  y: number,
  z: number,
  r: number,
  k: number,
) {
  const s = 1 / (1 - z * NEAR);
  const o = i * 4;
  out[o] = x * s;
  out[o + 1] = y * s;
  out[o + 2] = r * s;
  out[o + 3] = k <= 0 ? 0 : k >= 1 ? 1 : k;
}

// Reading: lines of dots, a head running along each; the page turns and it starts again.
function lines(rows: number[], dx: number, dy: number) {
  const at: number[] = [];
  rows.forEach((count, j) => {
    for (let m = 0; m < count; m++)
      at.push((m - (count - 1) / 2) * dx, ((rows.length - 1) / 2 - j) * dy);
  });

  return at;
}

const LINES: Record<ThinkingOrbDetail, number[]> = {
  full: lines([8, 12, 14, 14, 14, 14, 12, 8], 0.108, 0.2),
  mini: lines([4, 4, 4], 0.38, 0.44),
};

function reading(t: number, d: ThinkingOrbDetail, out: Float32Array) {
  const { n, r } = SIZE[d];
  const at = LINES[d];
  const pace = d === "full" ? 40 : 6.5;
  const tail = d === "full" ? 5 : 1.3;
  const rest = 0.8 * pace;
  const head = ((t * pace) % (n + rest)) - 0.5;
  const turned = head > n ? thinkingOrbEase((head - n) / (rest * 0.6)) : 0;
  for (let i = 0; i < n; i++) {
    const back = head - i;
    const glow = back >= 0 ? Math.exp(-back / tail) : 0;
    const read =
      back >= 0 ? (0.5 + 0.5 * glow) * (1 - turned) + 0.2 * turned : 0.2;
    put(out, i, at[i * 2]!, at[i * 2 + 1]!, 0, r * (1 + 0.4 * glow), read);
  }
}

// Working: three rings leaned like a gyroscope, the whole turning, a light running each.
const PACE = [2.3, -1.8, 1.4];

function working(t: number, out: Float32Array) {
  const { n, r, R } = SIZE.full;
  const rings = 3;
  const per = n / rings;
  const spin = t * 0.4;
  const cs = Math.cos(spin);
  const ss = Math.sin(spin);
  for (let j = 0; j < rings; j++) {
    const lean = (j - 1) * (Math.PI / 3);
    const cl = Math.cos(lean);
    const sl = Math.sin(lean);
    const pace = PACE[j]!;
    const head = t * pace;
    for (let m = 0; m < per; m++) {
      const a = (m / per) * TAU;
      const x0 = Math.cos(a) * cl;
      const y0 = Math.cos(a) * sl;
      const z0 = Math.sin(a);
      const x = x0 * cs + z0 * ss;
      const z1 = z0 * cs - x0 * ss;
      const y = y0 * TIP_C - z1 * TIP_S;
      const z = y0 * TIP_S + z1 * TIP_C;
      const near = 0.5 + 0.5 * z;
      const behind = (((pace > 0 ? head - a : a - head) % TAU) + TAU) % TAU;
      const glow = Math.exp(-behind / 0.85);
      put(
        out,
        j * per + m,
        x * R,
        y * R,
        z,
        r * (0.7 + 0.3 * near) * (1 + 0.45 * glow),
        0.05 + 0.3 * near + 0.85 * glow * (0.4 + 0.6 * near),
      );
    }
  }
}

// Working at twelve dots: a propeller of three arms, a light running out along them.
function workingMini(t: number, out: Float32Array) {
  const head = ((t * 3.4) % 5.6) - 0.8;
  for (let arm = 0; arm < 3; arm++)
    for (let m = 0; m < 4; m++) {
      const a = (arm / 3) * TAU + t * 2.1 - m * 0.3;
      const rad = 0.16 + m * 0.21;
      const glow = Math.exp(-(((m - head) / 0.9) ** 2));
      put(
        out,
        arm * 4 + m,
        Math.cos(a) * rad,
        Math.sin(a) * rad,
        0,
        MINI_R * (0.78 + 0.07 * m + 0.3 * glow),
        0.3 + 0.08 * m + 0.6 * glow,
      );
    }
}

// Writing: three strands spun into one thread, and the pen going along it.
function writing(t: number, out: Float32Array) {
  const { n, r, R } = SIZE.full;
  const strands = 3;
  const per = n / strands;
  const twist = 1.3;
  const pen = ((t * 0.5) % 1.3) - 0.15;
  const lifted = pen > 1 ? thinkingOrbEase((pen - 1) / 0.15) : 0;
  for (let s = 0; s < strands; s++)
    for (let m = 0; m < per; m++) {
      const q = (m + 0.5) / per;
      const x = (q - 0.5) * 1.84;
      const girth = 0.1 + 0.46 * Math.sqrt(Math.max(0, 1 - (x / 0.95) ** 2));
      const th = q * TAU * twist - t * 2.1 + (s / strands) * TAU;
      const near = 0.5 + 0.5 * Math.sin(th);
      const glow = Math.exp(-(((q - pen) / 0.1) ** 2));
      const inked = (1 / (1 + Math.exp((q - pen) / 0.03))) * (1 - lifted);
      put(
        out,
        s * per + m,
        x * R,
        Math.cos(th) * girth * R,
        Math.sin(th) * girth,
        r * 0.84 * (0.7 + 0.3 * near) * (1 + 0.4 * glow),
        0.06 +
          0.26 * near +
          0.24 * inked * (0.4 + 0.6 * near) +
          0.62 * glow * (0.45 + 0.55 * near),
      );
    }
}

// Writing at twelve dots: one line being written, the pen lifting at its end.
function writingMini(t: number, out: Float32Array) {
  const pen = ((t * 0.5) % 1.3) - 0.15;
  const lifted = pen > 1 ? thinkingOrbEase((pen - 1) / 0.15) : 0;
  for (let m = 0; m < 12; m++) {
    const q = (m + 0.5) / 12;
    const x = (q - 0.5) * 1.68;
    const glow = Math.exp(-(((q - pen) / 0.13) ** 2));
    const inked = (1 / (1 + Math.exp((q - pen) / 0.04))) * (1 - lifted);
    put(
      out,
      m,
      x,
      0.36 * Math.sin(q * TAU * 1.25 - t * 3) * (1 - 0.3 * Math.abs(x)),
      0,
      MINI_R * (0.8 + 0.4 * glow),
      0.22 + 0.3 * inked + 0.6 * glow,
    );
  }
}

// A point a share of the way along a line through corners (x, y pairs), left in Q.
const Q: [number, number] = [0, 0];

function along(path: readonly number[], share: number) {
  let total = 0;
  for (let i = 2; i < path.length; i += 2)
    total += Math.hypot(path[i]! - path[i - 2]!, path[i + 1]! - path[i - 1]!);
  let left = Math.min(1, Math.max(0, share)) * total;
  for (let i = 2; i < path.length; i += 2) {
    const leg = Math.hypot(
      path[i]! - path[i - 2]!,
      path[i + 1]! - path[i - 1]!,
    );
    if (left <= leg || i === path.length - 2) {
      const f = leg ? left / leg : 0;
      Q[0] = path[i - 2]! + (path[i]! - path[i - 2]!) * f;
      Q[1] = path[i - 1]! + (path[i + 1]! - path[i - 1]!) * f;
      return;
    }
    left -= leg;
  }
}

// At 96 dots every other dot keeps the edge as a ring, and one light closes it from the top round.
const RING = 48;

function ring(t: number, out: Float32Array, lit: number) {
  const { r, R } = SIZE.full;
  const closed = (t - 0.08) / 0.5;
  for (let m = 0; m < RING; m++) {
    const q = m / RING;
    const a = Math.PI / 2 - q * TAU;
    const head = Math.exp(-(((q - closed) / 0.07) ** 2));
    put(
      out,
      m * 2,
      Math.cos(a) * R,
      Math.sin(a) * R,
      0,
      r * 0.82 * (1 + 0.3 * head),
      (q <= closed ? lit : 0.14) + 0.5 * head,
    );
  }
}

// Done: a tick drawn once from its foot to its tip, three rows of dots at 96, one at twelve.
const TICK: Record<ThinkingOrbDetail, readonly number[]> = {
  full: [-0.4, 0.02, -0.12, -0.28, 0.42, 0.34],
  mini: [-0.6, 0, -0.2, -0.44, 0.62, 0.5],
};

function done(t: number, d: ThinkingOrbDetail, out: Float32Array) {
  const { r } = SIZE[d];
  const full = d === "full";
  const rows = full ? 3 : 1;
  const per = (full ? RING : 12) / rows;
  // The pen passes the tip and keeps going, which is what puts its light out.
  const pen = (t - 0.14) / 0.42;
  if (full) ring(t, out, 0.4);
  for (let row = 0; row < rows; row++)
    for (let m = 0; m < per; m++) {
      const q = (m + 0.5) / per;
      along(TICK[d], q);
      const head = Math.exp(-(((q - pen) / 0.1) ** 2));
      const i = row * per + m;
      put(
        out,
        full ? i * 2 + 1 : i,
        Q[0],
        Q[1] + (row - (rows - 1) / 2) * 0.11,
        0,
        r * (full ? 1.05 : 0.92) * (1 + 0.35 * head),
        q <= pen ? 1 : 0.3 + 0.7 * head,
      );
    }
}

// Failed: a cross lit from its middle out, and one short shake of the head once the dots are there.
function failed(t: number, d: ThinkingOrbDetail, out: Float32Array) {
  const { r } = SIZE[d];
  const full = d === "full";
  const reach = full ? 0.36 : 0.5;
  const rows = full ? 2 : 1;
  const per = (full ? RING : 12) / 2 / rows;
  const lit = (t - 0.1) / 0.26;
  const s = t - 0.3;
  const shake =
    s > 0 && s < 0.5 ? 0.06 * Math.exp(-s / 0.09) * Math.sin(s * 52) : 0;
  if (full) ring(t, out, 0.4);
  let i = 0;
  for (let stroke = 0; stroke < 2; stroke++)
    for (let row = 0; row < rows; row++)
      for (let m = 0; m < per; m++, i++) {
        const q = (m + 0.5) / per;
        const u = (q - 0.5) * 2 * reach;
        const across = (row - (rows - 1) / 2) * 0.064;
        const k = Math.min(
          1,
          Math.max(0, (lit - Math.abs(q - 0.5) * 2) * 4 + 0.5),
        );
        put(
          out,
          full ? i * 2 + 1 : i,
          u + (stroke ? across : -across) + shake,
          (stroke ? -u : u) + across,
          0,
          r * (full ? 1.05 : 0.95),
          0.3 + 0.7 * k,
        );
      }
}

// Asking: an exclamation mark, its stem narrowing to the foot, breathing while it waits for an answer.
function asking(t: number, d: ThinkingOrbDetail, out: Float32Array) {
  const { r } = SIZE[d];
  const breath = 0.5 - 0.5 * Math.cos((t * TAU) / 2.6);
  const lit = 0.7 + 0.3 * breath;
  const swell = 1 + 0.07 * breath;
  if (d === "full") {
    ring(t, out, 0.26 + 0.16 * breath);
    let i = 0;
    for (let row = 0; row < 12; row++)
      for (let col = 0; col < 3; col++, i++)
        put(
          out,
          i * 2 + 1,
          (col - 1) * (0.1 - 0.045 * (row / 11)),
          0.47 - row * 0.05,
          0,
          r * 1.05 * swell,
          lit,
        );
    for (let m = 0; m < 12; m++, i++) {
      const rad = m < 4 ? 0.045 : 0.105;
      const a = m < 4 ? (m / 4) * TAU + Math.PI / 4 : ((m - 4) / 8) * TAU;
      put(
        out,
        i * 2 + 1,
        Math.cos(a) * rad,
        -0.37 + Math.sin(a) * rad,
        0,
        r * 1.05 * swell,
        lit,
      );
    }
    return;
  }
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 2; col++)
      put(
        out,
        row * 2 + col,
        (col - 0.5) * 0.22 * (1 - 0.1 * row),
        0.68 - row * 0.22,
        0,
        r * 0.95 * swell,
        lit,
      );
  for (let m = 0; m < 4; m++)
    put(
      out,
      8 + m,
      m % 2 ? 0.1 : -0.1,
      m < 2 ? -0.42 : -0.62,
      0,
      r * 0.95 * swell,
      lit,
    );
}

const DRAW: Record<
  ThinkingOrbState,
  (t: number, d: ThinkingOrbDetail, out: Float32Array) => void
> = {
  reading,
  working: (t, d, out) =>
    d === "mini" ? workingMini(t, out) : working(t, out),
  writing: (t, d, out) =>
    d === "mini" ? writingMini(t, out) : writing(t, out),
  done,
  failed,
  asking,
};

// Writes the frame of `state` at `t` seconds into `out`, four floats a dot: x, y, radius, light.
// The orb is a circle of radius 1 about 0,0 with y up; light runs 0 to 1.
function thinkingOrbFrame(
  state: ThinkingOrbState,
  detail: ThinkingOrbDetail,
  t: number,
  out: Float32Array,
) {
  DRAW[state](t, detail, out);

  return out;
}

// The step of the ink a light of 0 to 1 is drawn at.
function thinkingOrbStep(light: number) {
  return Math.min(
    THINKING_ORB_STEPS - 1,
    Math.floor(light * THINKING_ORB_STEPS),
  );
}

// How much of the ink a step holds, 0.12 to 1: no dot ever vanishes.
function thinkingOrbAlpha(step: number) {
  return Math.round(12 + (88 * step) / (THINKING_ORB_STEPS - 1)) / 100;
}

export {
  THINKING_ORB_COUNT,
  THINKING_ORB_REST,
  THINKING_ORB_SETTLES,
  THINKING_ORB_STATES,
  THINKING_ORB_STEPS,
  thinkingOrbAlpha,
  thinkingOrbEase,
  thinkingOrbFrame,
  thinkingOrbStep,
};
export type { ThinkingOrbDetail, ThinkingOrbState };
