import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const BUBBLE_BLOCKS = [
  block("b-bubble-1", {
    title: "Bubble Demo",
    description:
      "A short thread: grouped muted bubbles from one side, end-aligned replies and read-only emoji reactions with a spoken label.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
    shadcnExample: "BubbleDemo",
  }),
  block("b-bubble-2", {
    title: "Bubble Variants",
    description:
      "The seven variants: default, secondary, muted, tinted, outline, destructive and full-width ghost for assistant text.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
    shadcnExample: "BubbleVariantsDemo",
    shadcnAdapted: "site-only Markdown replaced by plain markup",
  }),
  block("b-bubble-3", {
    title: "Bubble Alignment",
    description:
      "A bubble at the start, the default, and one at the end for the user's own message.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
    shadcnExample: "BubbleAlignmentDemo",
  }),
  block("b-bubble-4", {
    title: "Bubble Group",
    description:
      "Consecutive bubbles from one sender in a BubbleGroup, align set on each bubble.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
    shadcnExample: "BubbleGroupDemo",
  }),
  block("b-bubble-5", {
    title: "Link and Button Bubbles",
    description:
      "Tinted bubbles rendered as buttons through render, each raising a toast.",
    categories: ["bubble-examples"],
    deps: ["bubble", "sonner"],
    npm: ["sonner"],
    shadcnExample: "BubbleLinkButtonDemo",
  }),
  block("b-bubble-6", {
    title: "Bubble Reactions",
    description:
      "Reactions at the bottom-start, bottom-end and top-start corners, a +N overflow, and a button in the reactions slot.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "sonner"],
    npm: ["sonner"],
    shadcnExample: "BubbleReactionsDemo",
  }),
  block("b-bubble-7", {
    title: "Collapsible Bubble",
    description:
      "A long message cut to a preview inside a Collapsible, with Show more and Show less.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "collapsible"],
    shadcnExample: "BubbleCollapsible",
  }),
  block("b-bubble-8", {
    title: "Bubble with Tooltip",
    description:
      "A read-receipt check in the reactions slot whose tooltip gives the read time.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "tooltip"],
    shadcnExample: "BubbleTooltipDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-bubble-9", {
    title: "Bubble with Popover",
    description:
      "A failed command whose details open from an info button in the reactions slot.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "popover"],
    shadcnExample: "BubblePopoverDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-bubble-10", {
    title: "Toggle Reactions",
    description:
      "Interactive reactions as toggle buttons: aria-pressed says whether a reaction is yours, the name says which, the count stays visible and updates on click.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button"],
  }),
  block("b-bubble-11", {
    title: "Quick Reply Bubbles",
    description:
      "Quick replies as real buttons inside a support chat log: the pick becomes the user's message, focus follows it, and the reply that arrives after it is announced.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
  block("b-bubble-12", {
    title: "Link Bubble",
    description:
      "A shared link as an outline bubble whose whole surface is the anchor — title, summary and domain inside one hit area; the link says it opens in a new tab.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
  block("b-bubble-13", {
    title: "Failed Message Bubble",
    description:
      "An undelivered message bubble that keeps its text on a destructive surface with a Not delivered status and a Retry that walks it through sending to delivered, or back to failed.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "utils"],
  }),
  block("b-bubble-14", {
    title: "Streaming Bubble",
    description:
      "A streaming answer that grows in one busy bubble and is read once it settles; Stop leaves the partial answer marked Stopped, and its announcement says so.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button"],
  }),
  block("b-bubble-15", {
    title: "Media Bubble",
    description:
      "A photo with its caption riding inside the same outline surface as text; the alt text carries what the picture shows.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
  block("b-bubble-16", {
    title: "Confirmation Bubble",
    description:
      "A question with its Run it / Not now actions in the reactions slot; once decided they disappear, the outcome is a new message and focus moves onto it.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button"],
  }),
  block("b-bubble-17", {
    title: "Bubble Actions",
    description:
      "Message actions beside the bubble, shown on hover, focus or any touch screen and always in the DOM; Copied fades after a moment, a failed copy stays until the next try.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "button-group"],
  }),
  block("b-bubble-18", {
    title: "Editable Draft Bubble",
    description:
      "A drafted reply whose Edit toggle swaps the bubble for a textarea with the same text, focused at its end, and back.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "textarea"],
  }),
  block("b-bubble-19", {
    title: "Notice Bubbles",
    description:
      "System notices that span the thread as notes rather than turns, their variant carrying the tone — a plain note, the budget, a failure — between messages labeled by who wrote them.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
  block("b-bubble-20", {
    title: "Voice Message Bubble",
    description:
      "An incoming voice message in an outline bubble: a play/pause button, a decorative waveform and a seekable stock Slider with elapsed and total time; it rewinds to the start when it ends.",
    categories: ["bubble-examples"],
    deps: ["bubble", "button", "slider"],
  }),
  block("b-bubble-21", {
    title: "Edited and Deleted Bubble",
    description:
      "A thread where an edited message is marked Edited with its time and a deleted one keeps its place as a Message deleted placeholder, so the replies around it still read in order.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
  block("b-bubble-22", {
    title: "Typing Indicator Bubble",
    description:
      "Ana is typing shown outside the message log as a passing state with still dots under reduced motion; it expires on its own and only the reply that follows is announced, once.",
    categories: ["bubble-examples"],
    deps: ["bubble"],
  }),
];
