import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const POPOVER_BLOCKS = [
  block("b-popover-1", {
    title: "Popover Demo",
    description:
      "A dimensions popover opened from an outline button, with a heading, a short description and four labeled inputs for width, max. width, height and max. height.",
    categories: ["popover-examples"],
    deps: ["popover", "input", "label", "button"],
    shadcnExample: "PopoverDemo",
  }),
  block("b-popover-2", {
    title: "Basic Popover",
    description:
      "A minimal popover: an outline button opens a start-aligned panel that holds only a header, with a title (Dimensions) and a one-line description. It has no inputs or actions.",
    categories: ["popover-examples"],
    deps: ["popover", "button"],
    shadcnExample: "PopoverBasic",
  }),
  block("b-popover-3", {
    title: "Popover Alignments",
    description:
      "The same popover aligned to the start, center and end of its trigger.",
    categories: ["popover-examples"],
    deps: ["popover", "button"],
    shadcnExample: "PopoverAlignments",
  }),
  block("b-popover-4", {
    title: "Popover with Form",
    description:
      "A popover holding a short form: width and height inputs in horizontal fields under a Dimensions title, in a narrow panel with no save action.",
    categories: ["popover-examples"],
    deps: ["popover", "field", "input", "button"],
    shadcnExample: "PopoverForm",
  }),
  block("b-popover-5", {
    title: "Popover in Dialog",
    description:
      "A popover inside a modal Dialog: it stacks above the dialog, and Escape closes the popover before the dialog.",
    categories: ["popover-examples"],
    deps: ["popover", "dialog", "button"],
    shadcnExample: "PopoverInDialog",
  }),
  block("b-popover-6", {
    title: "Popover Sides",
    description:
      "The same popover opened on every side, including the logical inline-start/inline-end.",
    categories: ["popover-examples"],
    deps: ["popover", "button"],
  }),
  block("b-popover-7", {
    title: "Confirm in Popover",
    description:
      "An anchored, non-modal confirmation that states the amount before an irreversible act: focus starts on Cancel, and confirming replaces the trigger with the outcome and moves focus onto it.",
    categories: ["popover-examples"],
    deps: ["popover", "button"],
  }),
  block("b-popover-8", {
    title: "Export Popover",
    description:
      "A download whose format is chosen in a popover, kept between openings, the button named after it (Download CSV) and a status line saying what was downloaded.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "field", "radio-group"],
  }),
  block("b-popover-9", {
    title: "Notifications Popover",
    description:
      "A notifications popover from a bell whose name and badge carry the unread count; each row toggles read and unread in place, and opening marks nothing read.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "badge", "utils"],
  }),
  block("b-popover-10", {
    title: "Faceted Filter Popover",
    description:
      "A Status filter button counting the statuses chosen, opening a popover of checkboxes each with its number of orders, applied at once to the list, with Clear filters.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "checkbox", "field", "badge"],
  }),
  block("b-popover-11", {
    title: "Image Hotspots",
    description:
      "Image hotspots: a workspace photo with a dot button over each product it shows, each opening its own popover with the name, price and stock.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "aspect-ratio"],
  }),
  block("b-popover-12", {
    title: "Inline Value Popover",
    description:
      "A write-off rule read as a sentence whose two values are link buttons, each opening a popover that edits that value and previews what it would write off against today's open balances.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "field", "input"],
  }),
  block("b-popover-13", {
    title: "Scrolling Popover with Close",
    description:
      "A popover of release notes longer than its space: the list scrolls on its own within the room the viewport leaves, while the header's named Close and the footer link stay in reach.",
    categories: ["popover-examples"],
    deps: ["popover", "button"],
  }),
  block("b-popover-14", {
    title: "Kept Draft Popover",
    description:
      "A note on an order whose draft survives closing: the trigger then reads Edit draft note, reopening shows the text again, and only Save note or Discard draft clear it.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "field", "textarea"],
  }),
  block("b-popover-15", {
    title: "Loading and Retry Popover",
    description:
      "Shipment tracking whose title shows at once while the status loads into skeleton lines; a failed load says so in place with Retry, and a loaded result is kept for the next opening.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "skeleton", "utils"],
  }),
  block("b-popover-16", {
    title: "Share Link Popover",
    description:
      "A read-only link with a Copy button that copies without closing the popover, a status line saying Link copied, and a refused clipboard leaving the link selected; Done closes it.",
    categories: ["popover-examples"],
    deps: ["popover", "button", "field", "input", "utils"],
  }),
];
