import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The voice words, one item: the edge that fills a word may take the beam's paints, so the beam brings their variables.
export const VOICE_WORDS_COMPONENT = [
  component("voice-words", {
    title: "Voice Words",
    description:
      "A caption line whose words fill as they are said, or arrive as they are heard, the newest ones in the second ink until they settle. For a call's captions or a dictation field.",
    files: ["voice-words.tsx"],
    deps: ["@cilo/beam", "utils"],
  }),
];
