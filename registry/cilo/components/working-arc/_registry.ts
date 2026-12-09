import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The working arc, one item: its colour is the text colour, so it brings no variables of its own.
export const WORKING_ARC_COMPONENT = [
  component("working-arc", {
    title: "Working Arc",
    description:
      "A thin arc that turns round an assistant's mark while it works: full at its head, fading by 140 degrees, in the text colour. For an avatar or a mark in a chat.",
    files: ["working-arc.tsx"],
    deps: ["utils"],
  }),
];
