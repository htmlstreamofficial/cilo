import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// Each paint's three inks, tail to head, for the light and the dark room: the edge's own light,
// kept apart from the palette, as literal OKLCH.
const PAINTS: Record<string, [light: string, dark: string]> = {
  "beam-halo-1": ["oklch(0.605 0.199 259.8)", "oklch(0.767 0.12 255.8)"],
  "beam-halo-2": ["oklch(0.606 0.219 292.7)", "oklch(0.969 0.034 86.3)"],
  "beam-halo-3": ["oklch(0.705 0.187 47.6)", "oklch(0.792 0.126 41.7)"],
  "beam-aurora-1": ["oklch(0.541 0.247 293)", "oklch(0.709 0.159 293.5)"],
  "beam-aurora-2": ["oklch(0.609 0.111 221.7)", "oklch(0.865 0.115 207.1)"],
  "beam-aurora-3": ["oklch(0.592 0.218 0.6)", "oklch(0.833 0.132 321.4)"],
  "beam-ember-1": ["oklch(0.769 0.165 70.1)", "oklch(0.837 0.164 84.4)"],
  "beam-ember-2": ["oklch(0.586 0.222 17.6)", "oklch(0.719 0.169 13.4)"],
  "beam-ember-3": ["oklch(0.558 0.252 302.3)", "oklch(0.722 0.177 305.5)"],
  "beam-mint-1": ["oklch(0.609 0.111 221.7)", "oklch(0.797 0.134 211.5)"],
  "beam-mint-2": ["oklch(0.596 0.127 163.2)", "oklch(0.773 0.153 163.2)"],
  "beam-mint-3": ["oklch(0.648 0.175 131.7)", "oklch(0.897 0.179 126.7)"],
};

const room = (i: 0 | 1) =>
  Object.fromEntries(
    Object.entries(PAINTS).map(([name, inks]) => [name, inks[i]]),
  );

// The beam, one item: the paints ship as its cssVars, so every paint works once it is added.
export const BEAM_COMPONENT = [
  component("beam", {
    title: "Beam",
    description:
      "A light that runs round the edge of a box: a comet of three inks turning in a thin ring, for a card or a field at work. Shapes itself to the box's corners on any ground.",
    files: ["beam.tsx"],
    deps: ["utils"],
    cssVars: { light: room(0), dark: room(1) },
  }),
];
