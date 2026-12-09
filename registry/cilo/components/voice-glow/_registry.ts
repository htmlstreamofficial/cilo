import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The voice glow, one item: it draws in the beam's paints, so the beam brings their variables.
export const VOICE_GLOW_COMPONENT = [
  component("voice-glow", {
    title: "Voice Glow",
    description:
      "Light that rises from the foot of a box with a voice: high while it listens, a crossing light while it thinks, a low beat while it speaks. For a chat field or a call screen.",
    files: ["voice-glow.tsx"],
    deps: ["@cilo/beam", "utils"],
  }),
];
