import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The meter's core and its ring part: the part depends on the core, never the reverse.
export const METER_COMPONENT = [
  component("meter", {
    title: "Meter",
    description:
      "The meter component's core: a reading within a known range on Base UI's Meter, drawn with the stock Progress track, with levels and an unknown or out-of-range reading said in words.",
    files: ["meter.tsx"],
    deps: ["progress", "utils"],
    npm: ["@base-ui/react"],
  }),
  component("meter-ring", {
    title: "Meter Ring",
    description:
      "The meter component's ring part: MeterRing draws a reading as a ring and ProgressRing a task's progress, spinning while unknown, with track, arc and centre to compose.",
    files: ["meter-ring.tsx"],
    deps: ["@cilo/meter", "utils"],
    npm: ["@base-ui/react"],
  }),
];
