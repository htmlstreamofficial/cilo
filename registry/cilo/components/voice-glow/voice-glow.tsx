"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import type { BeamPaint } from "@/components/ui/cilo/beam/beam";

type VoiceGlowState = "rest" | "listen" | "think" | "speak";

// A level is 0 to 1: a number, or a function read once per frame, so a level never goes through React.
type VoiceGlowLevel = number | (() => number);

type VoiceGlowProps = Omit<React.ComponentProps<"canvas">, "children"> & {
  state?: VoiceGlowState;
  level?: VoiceGlowLevel;
  // How far up its box the loudest voice gets, as a share of the box's height.
  reach?: number;
  paint?: BeamPaint;
  play?: boolean;
};

type Ink = [number, number, number];

interface GlowMemory {
  t: number;
  lvl: number;
  cross: number;
  on: number;
  rise: number;
  sweep: number;
  thinking: boolean;
  dark: boolean;
  made: number;
  fall: CanvasGradient | null;
  band: CanvasGradient | null;
  share: Float32Array;
  corners: number[];
}

const TAU = Math.PI * 2;
const STILL_QUERY = "(prefers-reduced-motion: reduce)";
// A glow has no edge to keep sharp: it is drawn at half size and scaled up.
const QUALITY = 0.5;
// It is drawn as columns this many of its own pixels wide, each as tall as the glow stands there.
const COLUMN = 2;
// One crossing and back while it thinks, in seconds.
const SWEEP = 2.4;
// Where a held frame stands in its own time, the same on the server and in the browser.
const HELD = 2.4;
// The first frame after a change eases by this much, so nothing snaps before the loop starts.
const FIRST_STEP = 1 / 60;
// Violet, cyan and pink, for a page whose paints' variables are missing.
const FALLBACK: readonly Ink[] = [
  [124, 58, 237],
  [8, 145, 178],
  [219, 39, 119],
];
// How the light falls away up a column: a curve that lands flat, since a straight ramp reads as an edge.
const FALL: readonly (readonly [number, number])[] = [
  [0, 1],
  [0.14, 0.8],
  [0.3, 0.55],
  [0.48, 0.3],
  [0.66, 0.12],
  [0.84, 0.03],
  [1, 0],
];
// Where each swell of the glow's top stands along the foot, and its own slow beat.
const LOBES: readonly { at: number; beat: number; lag: number }[] = [
  { at: 0.06, beat: 1.9, lag: 0 },
  { at: 0.28, beat: 2.6, lag: 1.7 },
  { at: 0.5, beat: 2.2, lag: 3.1 },
  { at: 0.72, beat: 2.9, lag: 4.4 },
  { at: 0.94, beat: 2.4, lag: 5.9 },
];
// The inks across the foot, twice over and ending where they began, so the band slides without a seam.
const PATH = [0, 1, 2, 1, 0, 1, 2, 1, 0] as const;
// Each ink keeps some room of its own before it turns to the next, or the middle one is a stripe.
const STEPS = 8;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// A voice comes in syllables: it swells and drops rather than rolling.
const syllables = (t: number, a: number, b: number) =>
  Math.abs(Math.sin(t * a) * Math.sin(t * b)) ** 0.7;

const blank = (): GlowMemory => ({
  t: HELD,
  lvl: 0,
  cross: 0,
  on: 0,
  rise: 0,
  sweep: 0,
  thinking: false,
  dark: false,
  made: 0,
  fall: null,
  band: null,
  share: new Float32Array(0),
  corners: [0, 0, 0, 0],
});

// The voice it follows this frame: the caller's level, or syllables of its own while it listens or speaks.
function voiceOf(
  level: VoiceGlowLevel | undefined,
  state: VoiceGlowState,
  t: number,
  dt: number,
) {
  if (state !== "listen" && state !== "speak") return 0;
  const own =
    state === "listen"
      ? dt
        ? syllables(t, 6.5, 2.1)
        : 0.62
      : dt
        ? syllables(t, 8.5, 2.3)
        : 0.5;
  const said = typeof level === "function" ? level() : level;

  return clamp(Number.isFinite(said) ? (said as number) : own, 0, 1);
}

function aimOf(state: VoiceGlowState, lvl: number) {
  if (state === "listen") return { on: 1, rise: 0.2 + 0.8 * lvl, sweep: 0 };
  if (state === "think") return { on: 1, rise: 0, sweep: 1 };
  if (state === "speak") return { on: 0.9, rise: 0.16 + 0.3 * lvl, sweep: 0 };

  return { on: 0, rise: 0, sweep: 0 };
}

// Between two inks the band travels by hue in OKLCH, so cyan reaches pink through violet, not grey.
const toLinear = (c: number) =>
  c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4;
const toByte = (c: number) =>
  Math.round(
    255 *
      clamp(c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055, 0, 1),
  );

function toLch([r, g, b]: Ink): Ink {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(
    0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb,
  );
  const m = Math.cbrt(
    0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb,
  );
  const s = Math.cbrt(
    0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb,
  );
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    Math.hypot(a, bb),
    Math.atan2(bb, a),
  ];
}

function toRgb([L, C, h]: Ink) {
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const r = toByte(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = toByte(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);

  return `rgb(${r},${g},${toByte(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)})`;
}

// From one ink to the next by the short way round the hues.
function between(from: Ink, to: Ink, f: number): Ink {
  const turn = ((((to[2] - from[2]) % TAU) + TAU + Math.PI) % TAU) - Math.PI;

  return [
    from[0] + (to[0] - from[0]) * f,
    from[1] + (to[1] - from[1]) * f,
    from[2] + turn * f,
  ];
}

let probe: CanvasRenderingContext2D | null | undefined;

// A paint's ink as red, green and blue, whatever its variable is written in (OKLCH included).
function inkOf(el: Element, name: string, fallback: Ink): Ink {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  if (!value) return fallback;
  if (probe === undefined) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    probe = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!probe) return fallback;
  probe.fillStyle = "#010203";
  probe.fillStyle = value;
  if (probe.fillStyle === "#010203") return fallback;
  probe.clearRect(0, 0, 1, 1);
  probe.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data;

  return [r, g, b];
}

// The inner corners of the box the glow fills: each outer radius less the border beside it.
function cornersOf(box: Element | null) {
  if (!box) return [0, 0, 0, 0];
  const css = getComputedStyle(box);
  const px = (value: string) => Number.parseFloat(value) || 0;
  const top = px(css.borderTopWidth);
  const right = px(css.borderRightWidth);
  const bottom = px(css.borderBottomWidth);
  const left = px(css.borderLeftWidth);

  return [
    Math.max(0, px(css.borderTopLeftRadius) - Math.max(top, left)),
    Math.max(0, px(css.borderTopRightRadius) - Math.max(top, right)),
    Math.max(0, px(css.borderBottomRightRadius) - Math.max(bottom, right)),
    Math.max(0, px(css.borderBottomLeftRadius) - Math.max(bottom, left)),
  ];
}

function subscribeMotion(change: () => void) {
  if (typeof window.matchMedia !== "function") return () => {};
  const query = window.matchMedia(STILL_QUERY);
  query.addEventListener("change", change);

  return () => query.removeEventListener("change", change);
}

function motionReduced() {
  return typeof window.matchMedia === "function"
    ? window.matchMedia(STILL_QUERY).matches
    : false;
}

// Light that rises from the foot of its positioned parent with a voice: high while it listens, one
// light crossing while it thinks, a low beat while it speaks; the parent's corners cut it.
function VoiceGlow({
  state = "rest",
  level,
  reach = 1,
  paint = "halo",
  play = true,
  className,
  ...props
}: VoiceGlowProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const memory = React.useRef<GlowMemory | null>(null);
  const heard = React.useRef(level);
  const reduced = React.useSyncExternalStore(
    subscribeMotion,
    motionReduced,
    () => false,
  );
  const still = reduced || !play;

  // `held` draws the state as it settles; `fresh` reads the box, the theme and the paint again.
  const draw = (dt: number, held: boolean, fresh: boolean) => {
    const el = canvas.current;
    const x = el?.getContext("2d");
    if (!el || !x) return;
    const s = (memory.current ??= blank());
    if (fresh || !s.fall) {
      s.dark = !!el.closest(".dark");
      s.fall = x.createLinearGradient(0, 0, 0, -1);
      for (const [at, alpha] of FALL)
        s.fall.addColorStop(at, `rgba(255,255,255,${alpha})`);
      const inks = FALLBACK.map((fallback, i) =>
        toLch(inkOf(el, `--beam-${paint}-${i + 1}`, fallback)),
      );
      // The band, two widths long so it can slide by one: drawn at the box's width.
      s.band = x.createLinearGradient(0, 0, 2, 0);
      const last = PATH.length - 1;
      for (let i = 0; i < last; i++) {
        const from = inks[PATH[i]!]!;
        const to = inks[PATH[i + 1]!]!;
        for (let j = 0; j < STEPS; j++) {
          const f = j / STEPS;
          s.band.addColorStop(
            (i + f) / last,
            toRgb(between(from, to, f * f * (3 - 2 * f))),
          );
        }
      }
      s.band.addColorStop(1, toRgb(inks[PATH[last]!]!));
      s.made = 0;
      el.width = Math.ceil(el.clientWidth * QUALITY);
      el.height = Math.ceil(el.clientHeight * QUALITY);
      s.corners = cornersOf(el.parentElement);
    }
    const w = el.width;
    const h = el.height;
    if (!w || !h) return;
    const columns = Math.ceil(w / COLUMN);
    if (s.made !== w) {
      s.made = w;
      s.share = new Float32Array(columns * LOBES.length);
      for (let i = 0; i < columns; i++) {
        const near = LOBES.map((lobe) =>
          Math.exp(-(((((i + 0.5) * COLUMN) / w - lobe.at) / 0.16) ** 2)),
        );
        const all = near.reduce((sum, n) => sum + n, 0);
        near.forEach((n, k) => (s.share[i * LOBES.length + k] = n / all));
      }
    }

    // A meter's ear: up at once, down more slowly.
    const follow = (step: number) => {
      s.t += step;
      const voice = voiceOf(heard.current, state, s.t, step);
      const rate = voice > s.lvl ? 18 : 6;
      s.lvl += (voice - s.lvl) * (step ? Math.min(1, step * rate) : 1);
    };
    if (held) {
      s.t = HELD;
      s.cross = 0;
      follow(0);
      Object.assign(s, aimOf(state, s.lvl));
    } else if (dt) {
      // The crossing starts from the middle each time the thinking does.
      if (state === "think" && !s.thinking && s.sweep < 0.5) s.cross = 0;
      s.cross += dt;
      follow(dt);
      const aim = aimOf(state, s.lvl);
      s.on += (aim.on - s.on) * Math.min(1, dt * 10);
      s.rise += (aim.rise - s.rise) * Math.min(1, dt * 14);
      s.sweep += (aim.sweep - s.sweep) * Math.min(1, dt * 7);
    }
    s.thinking = state === "think";

    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = "source-over";
    x.clearRect(0, 0, w, h);
    if (s.on < 0.004 || !s.fall || !s.band) return;
    const top = h * clamp(reach, 0, 1);
    const strength = (s.dark ? 0.85 : 0.8) * s.on;
    const at = 0.5 + 0.42 * Math.sin((s.cross * TAU) / SWEEP);
    const beats = LOBES.map(
      (lobe) => 0.5 + 0.5 * Math.sin(s.t * lobe.beat + lobe.lag),
    );
    // The top rolls less in a narrow box, where five swells of a tall glow would be fingers.
    const roll = 0.38 * clamp(w / (top * 3), 0.3, 1);
    // The crossing light is at least as wide as it is tall, so in a narrow box it is a swell, not a spike.
    const wide = Math.max(0.2, (0.38 * top) / w);

    // The shape: each column as tall as the voice, or lying low under the light that crosses.
    x.fillStyle = s.fall;
    for (let i = 0; i < columns; i++) {
      const u = ((i + 0.5) * COLUMN) / w;
      let beat = 0;
      for (let k = 0; k < LOBES.length; k++)
        beat += (s.share[i * LOBES.length + k] ?? 0) * (beats[k] ?? 0);
      const near = Math.exp(-(((u - at) / wide) ** 2));
      const tall =
        top *
        (s.rise * (1 - roll * (1 - beat)) * (1 - s.sweep) +
          (0.2 + 0.42 * near) * s.sweep);
      if (tall < 0.5) continue;
      const lit = 1 - Math.exp(-(((u - at) / (wide * 1.6)) ** 2));
      x.globalAlpha = strength * (1 - s.sweep * 0.5 * lit);
      x.setTransform(COLUMN, 0, 0, tall, i * COLUMN, h);
      x.fillRect(0, -1, 1, 1);
    }

    // The colour, through that shape: the paint's band, sliding slowly so the hues are never still.
    const slide = ((s.t * 0.03) % 1) * w;
    x.globalAlpha = 1;
    x.globalCompositeOperation = "source-in";
    x.setTransform(w, 0, 0, 1, -slide, 0);
    x.fillStyle = s.band;
    x.fillRect(slide / w, 0, 1, h);
    x.setTransform(1, 0, 0, 1, 0, 0);
    // The box's own corners cut the light, so the box needs no overflow-hidden.
    if (s.corners.some(Boolean) && typeof x.roundRect === "function") {
      x.globalCompositeOperation = "destination-in";
      x.beginPath();
      x.roundRect(
        0,
        0,
        w,
        h,
        s.corners.map((r) => r * QUALITY),
      );
      x.fill();
    }
    x.globalCompositeOperation = "source-over";
  };
  const latest = React.useRef(draw);

  React.useLayoutEffect(() => {
    heard.current = level;
    latest.current = draw;
  });

  // A change is drawn before paint: a held frame when still, else one easing step.
  React.useLayoutEffect(() => {
    latest.current(still ? 0 : FIRST_STEP, still, true);
  }, [state, still, reach, paint]);

  // Frames only while unsettled and on screen; at rest and faded, it stops asking for them.
  React.useEffect(() => {
    const el = canvas.current;
    if (!el || still) return;
    let raf = 0;
    let last = performance.now();
    let seen = true;
    const tick = (now: number) => {
      const dt = clamp((now - last) / 1000, 0, 0.1);
      last = now;
      if (seen || state === "rest") latest.current(dt || 0.001, false, false);
      const faded = state === "rest" && (memory.current?.on ?? 0) < 0.004;
      if (!faded) raf = requestAnimationFrame(tick);
    };
    const watch =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            seen = entry?.isIntersecting ?? true;
          })
        : null;
    watch?.observe(el);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      watch?.disconnect();
    };
  }, [state, still, reach, paint]);

  // A new size or theme redraws where the light stands, without advancing it.
  React.useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const redraw = () => latest.current(0, still, true);
    const sized =
      typeof ResizeObserver === "function" ? new ResizeObserver(redraw) : null;
    sized?.observe(el);
    const themed =
      typeof MutationObserver === "function"
        ? new MutationObserver(redraw)
        : null;
    themed?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      sized?.disconnect();
      themed?.disconnect();
    };
  }, [still]);

  return (
    <canvas
      ref={canvas}
      data-slot="voice-glow"
      data-state={state}
      data-paint={paint}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className,
      )}
      {...props}
    />
  );
}

export { VoiceGlow };

export type { VoiceGlowLevel, VoiceGlowProps, VoiceGlowState };
