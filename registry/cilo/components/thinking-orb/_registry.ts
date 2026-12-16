import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The thinking orb, one item: the frames file is the core's own math, which every orb draws with;
// a paint draws in the beam's inks, so the beam brings their variables.
export const THINKING_ORB_COMPONENT = [
  component("thinking-orb", {
    title: "Thinking Orb",
    description:
      "An animated orb of dots that shows an agent at work: thinking, searching, reading, writing and eight more states, ending in a tick, a cross or an exclamation mark. Drawn in the text colour.",
    files: ["thinking-orb.tsx", "thinking-orb-frames.tsx"],
    deps: ["@cilo/beam", "utils"],
  }),
];
