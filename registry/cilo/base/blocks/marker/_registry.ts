import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const MARKER_BLOCKS = [
  block("b-marker-1", {
    title: "Marker Demo",
    description:
      "Notes between turns of a thread: an icon note, a streaming status with a Spinner and a separator label.",
    categories: ["marker-examples"],
    deps: ["marker", "spinner"],
    shadcnExample: "MarkerDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-marker-2", {
    title: "Marker Variants",
    description:
      "The inline, separator and bordered layouts stacked one under another.",
    categories: ["marker-examples"],
    deps: ["marker"],
    shadcnExample: "MarkerVariantsDemo",
  }),
  block("b-marker-3", {
    title: "Status Marker",
    description: "Work in progress shown with a Spinner in the icon slot.",
    categories: ["marker-examples"],
    deps: ["marker", "spinner"],
    shadcnExample: "MarkerStatusDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-marker-4", {
    title: "Shimmer Marker",
    description: "Streaming text with the shimmer utility on MarkerContent.",
    categories: ["marker-examples"],
    deps: ["marker"],
    shadcnExample: "MarkerShimmerDemo",
  }),
  block("b-marker-5", {
    title: "Separator Marker",
    description: "A labeled divider between turns of a conversation.",
    categories: ["marker-examples"],
    deps: ["marker"],
    shadcnExample: "MarkerSeparatorDemo",
  }),
  block("b-marker-6", {
    title: "Bordered Marker",
    description: "Three bordered marker rows, each with its own leading icon.",
    categories: ["marker-examples"],
    deps: ["marker"],
    shadcnExample: "MarkerBorderDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-marker-7", {
    title: "Marker with Icon",
    description:
      "MarkerIcon in three layouts: a decorative icon beside an inline note, inside a separator's label, and stacked above the text in a column marker.",
    categories: ["marker-examples"],
    deps: ["marker"],
    shadcnExample: "MarkerIconDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-marker-8", {
    title: "Link and Button Markers",
    description: "The marker itself as a link or a button through render.",
    categories: ["marker-examples"],
    deps: ["marker", "sonner"],
    npm: ["sonner"],
    shadcnExample: "MarkerLinkButtonDemo",
  }),
  block("b-marker-9", {
    title: "Marker in Accordion",
    description:
      "A marker as an accordion trigger's label, expanding into the detail behind the note.",
    categories: ["marker-examples"],
    deps: ["marker", "accordion"],
    shadcnExample: "MarkerAccordion",
    shadcnAdapted: "own sample text",
  }),
  block("b-marker-10", {
    title: "Marker with Drawer",
    description:
      "A separator whose label is a Button counting the files explored; it opens those files, listed, in a side drawer.",
    categories: ["marker-examples"],
    deps: ["marker", "button", "drawer"],
  }),
  block("b-marker-11", {
    title: "Research Trail",
    description:
      "An ordered list of bordered markers rendered as list items: each step an agent took, what it found under it, and the time it took at the end.",
    categories: ["marker-examples"],
    deps: ["marker"],
  }),
  block("b-marker-12", {
    title: "Unread Marker",
    description:
      "A separator between the last read and the first unread message, named by how many unread messages are below it.",
    categories: ["marker-examples"],
    deps: ["marker"],
  }),
  block("b-marker-13", {
    title: "Membership Markers",
    description:
      "Joined, renamed and left as markers between messages, never as sender messages: the sentence carries the event, names sit in bdi and times in time.",
    categories: ["marker-examples"],
    deps: ["marker"],
  }),
  block("b-marker-14", {
    title: "Run Status Marker",
    description:
      "One status marker through a run: Running with a Spinner and a shimmer, then Failed with Retry or Done with its duration, the button staying in place.",
    categories: ["marker-examples"],
    deps: ["marker", "button", "spinner"],
  }),
];
