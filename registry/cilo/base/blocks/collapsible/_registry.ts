import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const COLLAPSIBLE_BLOCKS = [
  block("b-collapsible-1", {
    title: "Collapsible Demo",
    description:
      "An order summary whose icon button beside the title reveals the address and items under the always-visible status row.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
    shadcnExample: "CollapsibleDemo",
  }),
  block("b-collapsible-2", {
    title: "Basic Collapsible",
    description:
      "A full-width ghost trigger whose chevron turns as the panel opens, inside a card.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "card", "button"],
    shadcnExample: "CollapsibleBasic",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-collapsible-3", {
    title: "Settings Collapsible",
    description:
      "A radius card: two inputs always shown, an icon trigger reveals the other two on a subgrid.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "card", "field", "input", "button"],
    shadcnExample: "CollapsibleSettings",
  }),
  block("b-collapsible-4", {
    title: "File Tree",
    description:
      "Nested collapsibles as a file explorer: folders toggle, files are link buttons, tabs above.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "card", "tabs", "button"],
    shadcnExample: "CollapsibleFileTree",
    shadcnAdapted: "Base UI chevron state class",
  }),
  block("b-collapsible-5", {
    title: "Rail Lane Collapsible",
    description:
      "A board lane that collapses by width into a persistent rail, the whole rail its trigger with the title and count kept readable.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-6", {
    title: "Auto-Open Collapsible",
    description:
      "A 'Thinking…' disclosure that opens itself while a task runs and folds when it ends, reading 'Thought for N s'; hover or focus holds it open, and toggling it by hand overrides it.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button", "spinner", "utils"],
  }),
  block("b-collapsible-7", {
    title: "Inline Fold Collapsible",
    description:
      "A run of unchanged diff lines folded to one trigger; opening it replaces the trigger with the lines and moves focus onto them.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-8", {
    title: "Continued List Collapsible",
    description:
      "A numbered list showing its first five with Show all 13 below; the folded rest continues the numbering, focus moves to item 6 on opening, and the trigger turns into Show fewer.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-9", {
    title: "Heading Tool Collapsible",
    description:
      "A section whose whole heading row toggles it, with an Edit link beside the heading that never toggles and a body whose text stays selectable.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-10", {
    title: "Media Panel Collapsible",
    description:
      "An editorial panel that keeps a thumbnail, title and summary when folded and opens to the photo at a fixed crop with its caption and full text.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-11", {
    title: "Reveal on Link Collapsible",
    description:
      "A link that opens a closed panel and the nested panel inside it, then scrolls to and focuses its target; both panels are hidden until found, so find in page opens them too.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button"],
  }),
  block("b-collapsible-12", {
    title: "Note Draft Collapsible",
    description:
      "An Add note panel whose Save and Cancel fold it and hand focus back to the trigger; folding from the trigger keeps the draft, and the trigger then reads Add note · Draft.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button", "textarea"],
  }),
  block("b-collapsible-13", {
    title: "Load on Open Collapsible",
    description:
      "A panel that loads its detail the first time it opens, with a spinner and then a failure with Retry inside the panel, while the trigger stays the same toggle.",
    categories: ["collapsible-examples"],
    deps: ["collapsible", "button", "spinner"],
  }),
];
