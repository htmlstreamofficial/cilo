import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const TOGGLE_GROUP_BLOCKS = [
  block("b-toggle-group-1", {
    title: "Toggle Group Demo",
    description:
      "Bold, italic and strikethrough tools in one group, several pressed at once.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-group-2", {
    title: "Outline Toggle Group",
    description: "Outline All and Missed items with single selection.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupOutline",
  }),
  block("b-toggle-group-3", {
    title: "Toggle Group Sizes",
    description: "The sm and default sizes, set once on the group.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupSizes",
  }),
  block("b-toggle-group-4", {
    title: "Toggle Group Spacing",
    description:
      "Four small outline items (Top, Bottom, Left and Right) set apart by the group's spacing instead of joined into one segmented bar. Top starts pressed and only one item is pressed at a time.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupSpacing",
  }),
  block("b-toggle-group-5", {
    title: "Vertical Toggle Group",
    description:
      "Icon-only Bold, Italic and Underline tools stacked in a vertical group with a small gap between them. Several can be pressed at once, and Bold and Italic start pressed.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupVertical",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-group-6", {
    title: "Disabled Toggle Group",
    description:
      "Three icon-only text-formatting items in a group disabled as a whole by one disabled prop on the group, so none of them can be pressed.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupDisabled",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-toggle-group-7", {
    title: "Font Weight Selector",
    description:
      "Tile items named by a field title; one weight always stays chosen.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group", "field"],
    shadcnExample: "ToggleGroupFontWeightSelector",
    shadcnAdapted: "pressing the chosen weight keeps it instead of clearing it",
  }),
  block("b-toggle-group-8", {
    title: "Outline Toggle Group with Icons",
    description: "Small outline icon-only tools with multiple selection.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupOutlineWithIcons",
    shadcnAdapted: "group aria-label added, shorter item labels",
  }),
  block("b-toggle-group-9", {
    title: "Sort Toggle Group",
    description: "Single selection among icon and label sort orders.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
    shadcnExample: "ToggleGroupSort",
    shadcnAdapted: "aria-label on the group, not the items",
  }),
  block("b-toggle-group-10", {
    title: "Toggle Group with Input and Select",
    description:
      "A view switch on one row with an Input and a Select, all at one height.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group", "input", "select"],
    shadcnExample: "ToggleGroupWithInputAndSelect",
    shadcnAdapted: "statuses inline, own labels",
  }),
  block("b-toggle-group-11", {
    title: "Toggle Group with Filled Icons",
    description:
      "Icon and label items whose icon fills while pressed, on top of the pressed ground.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
  }),
  block("b-toggle-group-12", {
    title: "Vertical Outline Toggle Group",
    description:
      "Vertical outline items joined into segments (`spacing={0}`), seams on the horizontal edges; one status always stays chosen.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
  }),
  block("b-toggle-group-13", {
    title: "Permission Toggle Groups",
    description:
      "One Allow / Ask / Deny group per tool row, named by the row, a mode always chosen; on narrow screens the group sits under the name with its words kept.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
  }),
  block("b-toggle-group-14", {
    title: "Toggle Group with Tooltips",
    description:
      "A tone switch whose items carry a tooltip saying who each tone suits; the draft below swaps to the chosen tone.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group", "tooltip"],
  }),
  block("b-toggle-group-15", {
    title: "Toggle Group with a Locked Tool",
    description:
      "Export options where a policy keeps Watermark pressed and disabled, its reason linked, while the other options stay usable.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
  }),
  block("b-toggle-group-16", {
    title: "Descriptive Tile Toggle Group",
    description:
      "Multi-select tiles with a name and a linked description that wrap onto rows in one keyboard sequence.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group"],
  }),
  block("b-toggle-group-17", {
    title: "Segmented Filter with Counts",
    description:
      "A segmented review-source filter whose items carry a quiet count and hold their label's width, so choosing one never nudges its neighbors; an empty source is disabled.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group", "utils"],
  }),
  block("b-toggle-group-18", {
    title: "Car Key Tiles",
    description:
      "A car's remote keys as equal outline tiles (Doors, Climate, Charge, Frunk, Trunk), each pressed on its own and described by a state word that the press swaps.",
    categories: ["toggle-group-examples"],
    deps: ["toggle-group", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
];
