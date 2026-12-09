import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TOOLTIP_BLOCKS = [
  block("b-tooltip-1", {
    title: "Tooltip Demo",
    description: "A button whose hover or focus reveals a short hint.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipDemo",
  }),
  block("b-tooltip-2", {
    title: "Tooltip Sides",
    description:
      "Four outline buttons labelled Left, Top, Bottom and Right. Each opens the same Add to library hint on its own side of the trigger.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipSides",
  }),
  block("b-tooltip-3", {
    title: "Tooltip with Keyboard Shortcut",
    description: "A hint that names the action and its shortcut in a Kbd.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "kbd", "button"],
    shadcnExample: "TooltipKeyboard",
    shadcnAdapted:
      "use client for phosphor icons; a hidden name on the icon button",
  }),
  block("b-tooltip-4", {
    title: "Disabled Button Tooltip",
    description:
      "A disabled button wrapped in a span trigger, so hover still reveals why.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipDisabled",
  }),
  block("b-tooltip-5", {
    title: "Icon Button Tooltip",
    description:
      "An icon-only Button that keeps its own screen-reader name while the tooltip adds a visible hint.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipWithIcon",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-tooltip-6", {
    title: "Long Content Tooltip",
    description:
      "Two sentences of hint text wrapping inside the tooltip's maximum width.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipLongContent",
    shadcnAdapted: "w-fit dropped",
  }),
  block("b-tooltip-7", {
    title: "Link Tooltip",
    description:
      "A text link as the trigger: the hint explains the destination and activation still navigates.",
    categories: ["tooltip-examples"],
    deps: ["tooltip"],
    shadcnExample: "TooltipOnLink",
    shadcnAdapted: "a real link instead of a # with preventDefault",
  }),
  block("b-tooltip-8", {
    title: "Formatted Tooltip",
    description: "A hint with a short title over a secondary line.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
    shadcnExample: "TooltipFormatted",
    shadcnAdapted: "w-fit dropped",
  }),
  block("b-tooltip-9", {
    title: "Number Breakdown Tooltip",
    description:
      "An inline total whose tooltip breaks it into its parts, the trigger a text-styled button with the parts also in its name.",
    categories: ["tooltip-examples"],
    deps: ["tooltip"],
  }),
  block("b-tooltip-10", {
    title: "Overflow Count Tooltip",
    description:
      "An AvatarGroup's +N count as a tooltip trigger listing the hidden members, the same names in its accessible name.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "avatar"],
  }),
  block("b-tooltip-11", {
    title: "Locked Reason Tooltip",
    description:
      "A locked button disabled with its tooltip on a span, as in shadcn's TooltipDisabled, and a visible reason under it (its aria-describedby) saying what unlocks it.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
  }),
  block("b-tooltip-12", {
    title: "Toolbar Hint Group",
    description:
      "Icon buttons in one TooltipProvider: the first hint waits out a passing pointer, a neighbor's then opens at once and replaces it, and keyboard focus opens without the wait.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
  }),
  block("b-tooltip-13", {
    title: "Truncated Name Tooltip",
    description:
      "File links whose full name shows in a tooltip only while the row cuts it off with an ellipsis, measured again when the column resizes; the link still opens the file.",
    categories: ["tooltip-examples"],
    deps: ["tooltip"],
  }),
  block("b-tooltip-14", {
    title: "Edge-Aligned Tooltips",
    description:
      "A panel header with an icon button at each end whose hints align to that edge, so they stay inside the panel and the arrow still points at the button.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
  }),
  block("b-tooltip-15", {
    title: "Hints When Labels Hide",
    description:
      "A toolbar whose labels hide in a narrow container; only then do its tooltips turn on, and each button keeps its name either way.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button", "utils"],
  }),
  block("b-tooltip-16", {
    title: "Hint Follows the Action",
    description:
      "A Mute button that becomes Unmute: its name and its open hint change together, and showing the hint never presses it.",
    categories: ["tooltip-examples"],
    deps: ["tooltip", "button"],
  }),
];
