import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TOGGLE_BLOCKS = [
  block("b-toggle-1", {
    title: "Toggle Demo",
    description:
      "A small outline Bookmark toggle whose icon fills while pressed.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-2", {
    title: "Outline Toggle",
    description: "Outline Italic and Bold toggles with an icon and a label.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleOutline",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-3", {
    title: "Toggle with Text",
    description:
      "One default-variant Italic toggle that shows its icon beside a visible text label, the counterpart of the outline Italic and Bold toggles.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleText",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-4", {
    title: "Toggle Sizes",
    description: "The sm, default and lg sizes side by side.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleSizes",
  }),
  block("b-toggle-5", {
    title: "Disabled Toggle",
    description: "Disabled default and outline toggles.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleDisabled",
  }),
  block("b-toggle-6", {
    title: "Basic Toggle",
    description:
      "Icon-only Bold, Italic and Underline toggles in a named Text formatting group, each keeping its own pressed state.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
    shadcnExample: "ToggleBasic",
    shadcnAdapted: "shorter aria-labels, a named group around the set",
  }),
  block("b-toggle-7", {
    title: "Toggle with Button Text",
    description:
      "A text toggle beside a text Button at each size, sharing its height.",
    categories: ["toggle-examples"],
    deps: ["toggle", "button"],
    shadcnExample: "ToggleWithButtonText",
    shadcnAdapted: "fewer sizes",
  }),
  block("b-toggle-8", {
    title: "Toggle with Button Icon",
    description:
      "An icon-only toggle beside the matching icon Button at each size.",
    categories: ["toggle-examples"],
    deps: ["toggle", "button"],
    shadcnExample: "ToggleWithButtonIcon",
    shadcnAdapted: "fewer sizes, own aria-labels",
  }),
  block("b-toggle-9", {
    title: "Toggle with Button Icon and Text",
    description: "An icon and label toggle beside a Button of the same size.",
    categories: ["toggle-examples"],
    deps: ["toggle", "button"],
    shadcnExample: "ToggleWithButtonIconText",
    shadcnAdapted: "fewer sizes",
  }),
  block("b-toggle-10", {
    title: "Pin Moves the Item",
    description:
      "A Pin toggle on each note moves it into a Pinned section and back, with focus kept on the same toggle.",
    categories: ["toggle-examples"],
    deps: ["toggle"],
  }),
  block("b-toggle-11", {
    title: "Icon-Only Toggle with Tooltip",
    description:
      "An icon-only Show grid toggle whose Tooltip names it on hover and focus, drawing grid lines over a canvas.",
    categories: ["toggle-examples"],
    deps: ["toggle", "tooltip"],
  }),
];
