import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The rating's core, one item: group, item, value and clear are small and used together.
export const RATING_COMPONENT = [
  component("rating", {
    title: "Rating",
    description:
      "The rating component's core: a star rating on Base UI's RadioGroup, one answer on a small scale with a hover preview and a clear button, or a read-only score with fractional stars.",
    files: ["rating.tsx"],
    deps: ["button", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
];
