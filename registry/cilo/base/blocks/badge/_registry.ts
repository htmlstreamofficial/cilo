import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const BADGE_BLOCKS = [
  block("b-badge-1", {
    title: "Badge Demo",
    description:
      "The default, secondary, destructive and outline badges side by side.",
    categories: ["badge-examples"],
    deps: ["badge"],
    shadcnExample: "BadgeDemo",
  }),
  block("b-badge-2", {
    title: "Badge Variants",
    description:
      "The five stock badge variants: default, secondary, destructive, outline and ghost.",
    categories: ["badge-examples"],
    deps: ["badge"],
    shadcnExample: "BadgeVariants",
  }),
  block("b-badge-3", {
    title: "Badge with Icon",
    description:
      "An icon before or after the label, placed with data-icon inline-start or inline-end.",
    categories: ["badge-examples"],
    deps: ["badge"],
    shadcnExample: "BadgeWithIconLeft",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-badge-4", {
    title: "Badge with Spinner",
    description:
      "A spinner in place of an icon at the start of a destructive badge and the end of a secondary one.",
    categories: ["badge-examples"],
    deps: ["badge", "spinner"],
    shadcnExample: "BadgeWithSpinner",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-badge-5", {
    title: "Badge as Link",
    description:
      "A badge rendered as a link through render, with an arrow at its end.",
    categories: ["badge-examples"],
    deps: ["badge"],
    shadcnExample: "BadgeAsLink",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-badge-6", {
    title: "Badge Custom Colors",
    description:
      "Custom colors through className: success, warning and info on the secondary variant from the item's status tokens.",
    categories: ["badge-examples"],
    deps: ["badge"],
    cssVars: STATUS_CSS_VARS,
    shadcnExample: "BadgeCustomColors",
    shadcnAdapted: "status tokens instead of palette classes",
  }),
  block("b-badge-7", {
    title: "Badge Overflow Count",
    description:
      "The first four badges of a longer list, then a muted and N more counted from the list itself.",
    categories: ["badge-examples"],
    deps: ["badge"],
  }),
  block("b-badge-8", {
    title: "Standout Badges",
    description:
      "What stands out about a day, as a list of badges with an icon each, colored by meaning: the discount, better, worse.",
    categories: ["badge-examples"],
    deps: ["badge", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-badge-9", {
    title: "Change Badge",
    description:
      "A figure with a badge beside it that says how it did against a named day, arrow and color taken from the sign, and a plain No change with neither when the figure held.",
    categories: ["badge-examples"],
    deps: ["badge", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-badge-10", {
    title: "Status Detail Badge",
    description:
      "An outline status badge with a dot, one word wide in every row, and what the status asks of someone (Refund due, Back by Sep 15) on a quieter line under it.",
    categories: ["badge-examples"],
    deps: ["badge", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-badge-11", {
    title: "Count Segment Badge",
    description:
      "A label and its count as two parts of one outline badge, split by a divider; counts past 99 show 99+ and the exact count goes to screen readers.",
    categories: ["badge-examples"],
    deps: ["badge"],
  }),
  block("b-badge-12", {
    title: "Status Definition Tooltip",
    description:
      "Project statuses as outline badges with a dot, defined once in a visible legend that touch can read, with the same definition in a tooltip on hover or focus.",
    categories: ["badge-examples"],
    deps: ["badge", "tooltip", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-badge-13", {
    title: "Unknown, Zero and Count Badge",
    description:
      "Queue counts where zero stays visible as a real count and a count that didn't load shows a dash with count unavailable for screen readers and a visible note, so a missing count never reads as zero.",
    categories: ["badge-examples"],
    deps: ["badge"],
  }),
  block("b-badge-14", {
    title: "Capped Attached Count Badge",
    description:
      "Unread counts on icon buttons: the badge sits on the corner, grows outward without covering the icon and caps at 99+, while the button's own name carries the exact count; at zero the badge is gone.",
    categories: ["badge-examples"],
    deps: ["badge", "button"],
  }),
  block("b-badge-15", {
    title: "Show More Tags Badge",
    description:
      "A tag row whose +3 is a real button, Show 3 more tags, that reveals the rest in their order and stays in place as Show fewer, so focus never lands on a hidden tag; the tags stay passive.",
    categories: ["badge-examples"],
    deps: ["badge", "button"],
  }),
  block("b-badge-16", {
    title: "Awaited Status Badge",
    description:
      "A comment count that updates quietly beside an export status announced once, with its subject, when it turns from Processing to Ready; focus never moves.",
    categories: ["badge-examples"],
    deps: ["badge"],
    cssVars: STATUS_CSS_VARS,
  }),
];
