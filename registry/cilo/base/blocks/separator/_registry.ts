import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SEPARATOR_BLOCKS = [
  block("b-separator-1", {
    title: "Separator Demo",
    description:
      "A title and its muted subtitle above a short paragraph, split by one horizontal separator: the plain default use of Separator.",
    categories: ["separator-examples"],
    deps: ["separator"],
    shadcnExample: "SeparatorDemo",
  }),
  block("b-separator-2", {
    title: "Vertical Separator",
    description:
      "A short row of three inline text items (Blog, Docs, Source) split by vertical separators. The row has a fixed height, so each separator spans it.",
    categories: ["separator-examples"],
    deps: ["separator"],
    shadcnExample: "SeparatorVertical",
  }),
  block("b-separator-3", {
    title: "Menu Separator",
    description: "Vertical separators between the sections of a menu row.",
    categories: ["separator-examples"],
    deps: ["separator"],
    shadcnExample: "SeparatorMenu",
  }),
  block("b-separator-4", {
    title: "List Separator",
    description:
      "A short key-value list of three rows, each a term and its muted value, with a horizontal separator between the rows.",
    categories: ["separator-examples"],
    deps: ["separator"],
    shadcnExample: "SeparatorList",
  }),
  block("b-separator-5", {
    title: "Labeled Separator",
    description:
      "A centered label between two rule segments: the label is read once as text, the segments stay hidden.",
    categories: ["separator-examples"],
    deps: ["separator"],
  }),
  block("b-separator-6", {
    title: "Orientation Follows Layout",
    description:
      "Figures side by side with vertical separators that turn horizontal when the container narrows and the figures stack.",
    categories: ["separator-examples"],
    deps: ["separator"],
  }),
  block("b-separator-7", {
    title: "Section Heading Rule",
    description:
      "Each section opens with its heading and a decorative rule running to the end of the line.",
    categories: ["separator-examples"],
    deps: ["separator"],
  }),
];
