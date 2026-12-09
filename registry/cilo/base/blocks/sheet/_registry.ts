import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SHEET_BLOCKS = [
  block("b-sheet-1", {
    title: "Sheet Demo",
    description:
      "An edit profile form in a side sheet with Save changes and Close.",
    categories: ["sheet-examples"],
    deps: ["sheet", "input", "label", "button"],
    shadcnExample: "SheetDemo",
  }),
  block("b-sheet-2", {
    title: "Sheet Side",
    description: "The same sheet opened from the top, right, bottom and left.",
    categories: ["sheet-examples"],
    deps: ["sheet", "button"],
    shadcnExample: "SheetSide",
  }),
  block("b-sheet-3", {
    title: "Sheet No Close Button",
    description: "showCloseButton={false} hides the corner close button.",
    categories: ["sheet-examples"],
    deps: ["sheet", "button"],
    shadcnExample: "SheetNoCloseButton",
  }),
  block("b-sheet-4", {
    title: "Docking Sheet",
    description:
      "One panel placed by the room it has: an in-flow column beside the page when the window is wide, a Sheet over it when narrow, opened by the same button either way.",
    categories: ["sheet-examples"],
    deps: ["sheet", "button"],
  }),
  block("b-sheet-5", {
    title: "Preview Sheet with Header Tools",
    description:
      "An article preview whose header holds Save (a pressed toggle) and Copy link apart from the close button; a save made inside outlives closing and shows on the row.",
    categories: ["sheet-examples"],
    deps: ["sheet", "button", "toggle"],
  }),
  block("b-sheet-6", {
    title: "Notifications Sheet",
    description:
      "Dismissing a notice moves focus to the next one still there; Mark all read applies at once, and the last dismissal leaves an empty state with the title, the close and Notification settings.",
    categories: ["sheet-examples"],
    deps: ["sheet", "button", "utils"],
  }),
];
