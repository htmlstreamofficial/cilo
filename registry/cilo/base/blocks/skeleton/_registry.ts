import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SKELETON_BLOCKS = [
  block("b-skeleton-1", {
    title: "Skeleton Demo",
    description: "A round avatar placeholder beside two text lines.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
    shadcnExample: "SkeletonDemo",
  }),
  block("b-skeleton-2", {
    title: "Avatar Skeleton",
    description:
      "A compact profile-row placeholder: a small round avatar shape beside two short lines for a name and a detail, the row sized to its content.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
    shadcnExample: "SkeletonAvatar",
  }),
  block("b-skeleton-3", {
    title: "Card Skeleton",
    description: "A card whose media and text are placeholders.",
    categories: ["skeleton-examples"],
    deps: ["skeleton", "card"],
    shadcnExample: "SkeletonCard",
  }),
  block("b-skeleton-4", {
    title: "Text Skeleton",
    description: "Lines of text placeholders of varying width.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
    shadcnExample: "SkeletonText",
  }),
  block("b-skeleton-5", {
    title: "Form Skeleton",
    description: "Label and input placeholders stacked like a form.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
    shadcnExample: "SkeletonForm",
  }),
  block("b-skeleton-6", {
    title: "Table Skeleton",
    description: "Rows of cell placeholders shaped like a table.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
    shadcnExample: "SkeletonTable",
  }),
  block("b-skeleton-7", {
    title: "Skeleton Slots",
    description:
      "Partial loading: a report laid out before its data, each slot a placeholder of its final shape that is replaced in place when its own value arrives, `aria-busy` until then.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
  }),
  block("b-skeleton-8", {
    title: "Image After Text",
    description:
      "An article card whose title, link and summary are ready at once while its cover loads in a placeholder of the final 16:9 frame; a failed cover becomes a fallback in that frame and the text stays.",
    categories: ["skeleton-examples"],
    deps: ["skeleton"],
  }),
  block("b-skeleton-9", {
    title: "Load More Rows",
    description:
      "A list of people where Load more appends placeholder rows that the batch replaces in place; an empty batch says That's everyone and ends the list.",
    categories: ["skeleton-examples"],
    deps: ["skeleton", "button", "avatar"],
  }),
  block("b-skeleton-10", {
    title: "Known Header, Empty Result",
    description:
      "A section whose heading and New invoice action are real while only its body is placeholder lines, busy until the answer; a confirmed empty result replaces them with No invoices yet.",
    categories: ["skeleton-examples"],
    deps: ["skeleton", "button"],
  }),
  block("b-skeleton-11", {
    title: "Switching Subject",
    description:
      "Account tabs where choosing another account turns only its detail panel back into placeholders, since the old numbers would be wrong, and a late reply for an account you left is ignored.",
    categories: ["skeleton-examples"],
    deps: ["skeleton", "tabs"],
  }),
];
