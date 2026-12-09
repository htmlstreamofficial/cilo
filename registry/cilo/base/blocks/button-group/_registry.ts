import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const BUTTON_GROUP_BLOCKS = [
  block("b-button-group-1", {
    title: "Button Group Demo",
    description:
      "A mail toolbar of nested groups: back, archive and report, then snooze with a menu of rarer actions and a label submenu.",
    categories: ["button-group-examples"],
    deps: ["button-group", "dropdown-menu", "button"],
    shadcnExample: "ButtonGroupDemo",
  }),
  block("b-button-group-2", {
    title: "Button Group Orientation",
    description: "A vertical group of plus and minus icon buttons.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
    shadcnExample: "ButtonGroupOrientation",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-3", {
    title: "Button Group Size",
    description:
      "Small, default and large groups; each member takes the same size and the icon member its matching icon size.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
    shadcnExample: "ButtonGroupSize",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-4", {
    title: "Nested Button Groups",
    description:
      "A plus button and an input group with a voice tooltip, nested as two subgroups with a gap between.",
    categories: ["button-group-examples"],
    deps: ["button-group", "input-group", "tooltip", "button"],
    shadcnExample: "ButtonGroupNested",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-5", {
    title: "Button Group Separator",
    description:
      "A ButtonGroupSeparator drawing the seam between two secondary buttons.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
    shadcnExample: "ButtonGroupSeparatorDemo",
  }),
  block("b-button-group-6", {
    title: "Split Button",
    description: "A secondary button and an icon button split by a separator.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
    shadcnExample: "ButtonGroupSplit",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-7", {
    title: "Button Group with Input",
    description: "A search input joined with its search button.",
    categories: ["button-group-examples"],
    deps: ["button-group", "input", "button"],
    shadcnExample: "ButtonGroupInput",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-8", {
    title: "Button Group with Input Group",
    description:
      "A pill-shaped message composer: an attach button and an input group whose voice toggle disables the input.",
    categories: ["button-group-examples"],
    deps: ["button-group", "input-group", "tooltip", "button"],
    cssVars: STATUS_CSS_VARS,
    shadcnExample: "ButtonGroupInputGroup",
    shadcnAdapted: "warning token instead of orange classes",
  }),
  block("b-button-group-9", {
    title: "Button Group with Dropdown",
    description:
      "Follow joined with a chevron that opens a menu of conversation actions.",
    categories: ["button-group-examples"],
    deps: ["button-group", "dropdown-menu", "button"],
    shadcnExample: "ButtonGroupDropdown",
  }),
  block("b-button-group-10", {
    title: "Button Group with Select",
    description:
      "A currency Select, an amount input and a send button, joined.",
    categories: ["button-group-examples"],
    deps: ["button-group", "input", "select", "button"],
    shadcnExample: "ButtonGroupSelect",
  }),
  block("b-button-group-11", {
    title: "Button Group with Popover",
    description:
      "A Copilot button joined with a chevron that opens a popover to describe a task.",
    categories: ["button-group-examples"],
    deps: ["button-group", "popover", "field", "textarea", "button"],
    shadcnExample: "ButtonGroupPopover",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-group-12", {
    title: "Icon Button Group",
    description:
      "A horizontal zoom control of three joined icon-only buttons (zoom out, reset zoom and zoom in) in a group named Zoom. Each button is a full-size target with its own spoken name.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-13", {
    title: "Group Subject Text",
    description:
      "Non-interactive ButtonGroupText members: one carries the subject the joined actions apply to, one renders as a Label naming a joined Input.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button", "input", "label"],
  }),
  block("b-button-group-14", {
    title: "Labeled Group",
    description:
      "A group named by a visible heading through aria-labelledby, members in the normal Tab sequence.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-15", {
    title: "With Fields",
    description:
      "An InputGroup with W and px addons joined to decrease and increase buttons under a FieldLabel.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button", "input-group", "field"],
  }),
  block("b-button-group-16", {
    title: "With Like",
    description:
      "A Like button joined to its count as group text, not a second target; the count describes Like, so it is read with what it counts.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-17", {
    title: "Vertical Nested",
    description:
      "Vertical subgroups of icon tools acting on a selection (duplicate, copy, share; flip and rotate; delete) stacked with a gap, each with its own endcaps and seams.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-18", {
    title: "Period Navigator",
    description:
      "Joined previous, Today and next buttons stepping a month whose title is a polite live region; Today jumps to a fixed demo month, September 2026, so the example reads the same on any date.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-19", {
    title: "Range Pager",
    description:
      "The rows showing as text inside the group, with previous and next joined to it and unavailable at either end, keeping focus so it never drops to the page.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-20", {
    title: "Independent Pending Button Group",
    description:
      "A joined group where only Refresh is busy while it runs, its neighbors stay usable, and a failure keeps the last summary with Retry on Refresh alone.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button", "spinner"],
    npm: ["class-variance-authority"],
  }),
  block("b-button-group-21", {
    title: "Stacking Button Group",
    description:
      "A labeled action group that turns vertical when its frame gets narrow, keeping its full labels, order and focus; drag the frame's corner to see it.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-22", {
    title: "Counts per Member Button Group",
    description:
      "Each action carries its own count as part of its name (Approve, 3 requests), nothing sums across the seam, and acting says what is left.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button"],
  }),
  block("b-button-group-23", {
    title: "Night Settings Steppers",
    description:
      "Three settings rows of joined minus, value and plus steppers (ready time, charge limit, battery reserve), each disabled at its bound with the value announced.",
    categories: ["button-group-examples"],
    deps: ["button-group", "button", "separator"],
  }),
];
