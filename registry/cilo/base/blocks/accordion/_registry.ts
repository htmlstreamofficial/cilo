import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const ACCORDION_BLOCKS = [
  block("b-accordion-1", {
    title: "Accordion Demo",
    description:
      "shadcn's accordion demo: a shipping, returns and support FAQ with the first section open.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
    shadcnExample: "AccordionDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-2", {
    title: "Basic Accordion",
    description:
      "shadcn's Basic example: one section open at a time, the first open by default.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
    shadcnExample: "AccordionBasic",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-3", {
    title: "Multiple Accordion",
    description:
      "shadcn's Multiple example: settings sections that can stay open together.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
    shadcnExample: "AccordionMultiple",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-4", {
    title: "Disabled Accordion",
    description:
      "shadcn's Disabled example: a disabled item between two that open.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
    shadcnExample: "AccordionDisabled",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-5", {
    title: "Accordion with Borders",
    description:
      "shadcn's Borders example: a bordered frame with a divider between sections, the rows padded in from the frame.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
    shadcnExample: "AccordionBorders",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-6", {
    title: "Accordion in Card",
    description:
      "shadcn's Card example: a subscription and billing FAQ inside a Card with a title and description.",
    categories: ["accordion-examples"],
    deps: ["accordion", "card"],
    shadcnExample: "AccordionCard",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-accordion-7", {
    title: "Icon Accordion",
    description:
      "An accordion with a category icon in each heading, panels aligned to the title column.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-8", {
    title: "Summary Accordion",
    description:
      "An accordion whose headings keep a persistent one-line summary visible while closed.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-9", {
    title: "Nested Accordion",
    description:
      "A single-expand accordion with a multiple-expand child group inset inside one of its panels, which keeps its open sections while the parent closes.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-10", {
    title: "Header Tools Accordion",
    description:
      "An accordion with a copy-link button beside each heading as its own target that never toggles the section and reports a failed copy; opening the link reveals and focuses that section.",
    categories: ["accordion-examples"],
    deps: ["accordion", "button"],
  }),
  block("b-accordion-11", {
    title: "Expand All Accordion",
    description:
      "A controlled multiple-expand accordion with expand-all/collapse-all buttons disabled once spent, and a live open count.",
    categories: ["accordion-examples"],
    deps: ["accordion", "button"],
  }),
  block("b-accordion-12", {
    title: "Required Open Accordion",
    description:
      "A controlled accordion that keeps at least one section open and states the rule under the set, as a description of every heading.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-13", {
    title: "Searchable FAQ Accordion",
    description:
      "A FAQ accordion whose closed panels stay hidden-until-found so browser find-in-page opens the match.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-14", {
    title: "Changelog Accordion",
    description:
      "A release list accordion with the version and a date at the far edge as passive metadata.",
    categories: ["accordion-examples"],
    deps: ["accordion"],
  }),
  block("b-accordion-15", {
    title: "Lazy Content Accordion",
    description:
      "An accordion that loads a panel's content on first open and keeps it across close and reopen; a failed load stays in its open panel with a Retry disabled while it repeats the load.",
    categories: ["accordion-examples"],
    deps: ["accordion", "button", "spinner"],
  }),
  block("b-accordion-16", {
    title: "Compare Mode Accordion",
    description:
      "An accordion whose switch changes the rule in place: one section at a time, or several to compare; turning it off keeps the section opened last.",
    categories: ["accordion-examples"],
    deps: ["accordion", "switch", "label"],
  }),
  block("b-accordion-17", {
    title: "Avatar Accordion",
    description:
      "Review feedback per reviewer: an avatar and a role-and-verdict summary in each heading, initials keeping the footprint where there is no photo, panels aligned to the title column.",
    categories: ["accordion-examples"],
    deps: ["accordion", "avatar"],
  }),
];
