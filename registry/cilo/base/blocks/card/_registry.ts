import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const CARD_BLOCKS = [
  block("b-card-1", {
    title: "Card Demo",
    description:
      "A login card: title, description and a Sign Up link in the header action, the form in the content, Login and Google buttons in the footer.",
    categories: ["card-examples"],
    deps: ["card", "input", "label", "button"],
    shadcnExample: "CardDemo",
  }),
  block("b-card-2", {
    title: "Small Card",
    description:
      "size sm tightens the card's spacing and title: a feature card with a short list and two small buttons.",
    categories: ["card-examples"],
    deps: ["card", "button"],
    shadcnExample: "CardSmall",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-card-3", {
    title: "Card Spacing",
    description:
      "A toggle group sets --card-spacing on the card, respacing every region at once.",
    categories: ["card-examples"],
    deps: ["card", "input", "label", "toggle-group", "button"],
    shadcnExample: "CardSpacing",
  }),
  block("b-card-4", {
    title: "Card Edge to Edge",
    description:
      "The content cancels the card's inset so a scrolling terms region runs edge to edge.",
    categories: ["card-examples"],
    deps: ["card", "button"],
    shadcnExample: "CardEdgeToEdge",
  }),
  block("b-card-5", {
    title: "Card with Image",
    description:
      "A cover image as the card's first child with a dark overlay, a Featured badge in the header action.",
    categories: ["card-examples"],
    deps: ["card", "badge", "button"],
    shadcnExample: "CardImage",
  }),
  block("b-card-6", {
    title: "Card Header with Border",
    description:
      "A border-b on the header, which every style pads to separate the header from the content.",
    categories: ["card-examples"],
    deps: ["card"],
    shadcnExample: "CardHeaderWithBorder",
  }),
  block("b-card-7", {
    title: "Card Footer with Border",
    description:
      "A border-t on the footer, which every style pads to separate the content from the footer.",
    categories: ["card-examples"],
    deps: ["card", "button"],
    shadcnExample: "CardFooterWithBorder",
  }),
  block("b-card-8", {
    title: "Approval Card",
    description:
      "A proposal with its Needs you state word in CardAction, the lines with a ruled-off total in the content and Approve or Send back in the footer.",
    categories: ["card-examples"],
    deps: ["card", "button"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-card-9", {
    title: "Fact Tiles",
    description:
      "Small cards, one per fact about a day: a label with its mark in the header action, the figure, and a change that names the day it is measured against.",
    categories: ["card-examples"],
    deps: ["card", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-card-10", {
    title: "Hover Expand Card",
    description:
      "A metric card whose expand button appears on hover, and also on focus, while its dialog is open and on coarse pointers, so a keyboard can reach it; it opens the figure's breakdown.",
    categories: ["card-examples"],
    deps: ["card", "button", "dialog"],
  }),
  block("b-card-11", {
    title: "Order Summary Card",
    description:
      "An order summary card: the charges in a description list, each label saying why, a ruled heavier total, and the card that paid as its brand and last four digits in the footer.",
    categories: ["card-examples"],
    deps: ["card"],
  }),
  block("b-card-12", {
    title: "Settling Approval Card",
    description:
      "A proposal card that settles in place: Approve or Send back turns its Needs you word into the decision and replaces the buttons with a receipt line saying who decided and when.",
    categories: ["card-examples"],
    deps: ["card", "button"],
    npm: ["class-variance-authority"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-card-13", {
    title: "Linked Card with Its Own Save",
    description:
      "A guide card whose title link stretches over the whole card, with Save as a sibling toggle (aria-pressed) outside the link, so saving never opens the guide; the summary stays selectable.",
    categories: ["card-examples"],
    deps: ["card", "toggle"],
  }),
  block("b-card-14", {
    title: "Refresh That Keeps the Rows",
    description:
      "An Open returns card whose Refresh updates the rows already shown, keeping them readable while busy and after a failure, when the footer says how old they are and offers Retry.",
    categories: ["card-examples"],
    deps: ["card", "button", "spinner"],
  }),
  block("b-card-15", {
    title: "Dismiss with Undo in Place",
    description:
      "Notice cards whose Dismiss leaves a Hidden line with Undo where the card was; focus moves to Undo, and Undo restores the card and hands focus back to its Dismiss.",
    categories: ["card-examples"],
    deps: ["card", "button"],
  }),
  block("b-card-16", {
    title: "Cover with Overlapping Avatar",
    description:
      "A profile card whose avatar crosses from the cover into the body, which keeps room for it; a failed cover leaves a plain band of the same height and the avatar falls back to initials.",
    categories: ["card-examples"],
    deps: ["card", "avatar", "button"],
  }),
  block("b-card-17", {
    title: "Framed Card with Inset Rows",
    description:
      "The card is a frame holding the title and the billing cycle's footer; usage rows sit on an inset surface, their rules running to the inset's edges, not the frame's.",
    categories: ["card-examples"],
    deps: ["card"],
  }),
  block("b-card-18", {
    title: "Divided Summary Card",
    description:
      "One card about today's shipments divided into four parts under one header, 4 across, 2 by 2 or stacked by the card's own width, with straight hairlines between parts.",
    categories: ["card-examples"],
    deps: ["card"],
  }),
  block("b-card-19", {
    title: "How to Read Card",
    description:
      "A chart card whose legend stays on the chart while how to read it sits behind an info button in CardAction, opening a popover.",
    categories: ["card-examples"],
    deps: ["card", "popover", "button", "chart", "direction"],
    npm: ["recharts"],
  }),
  block("b-card-20", {
    title: "Economic Releases Card",
    description:
      "The morning's economic releases in a card, one row each: its time, name and what it measures, and the actual figure toned better or worse against the forecast, or Due while only the forecast is in.",
    categories: ["card-examples"],
    deps: ["card", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
];
