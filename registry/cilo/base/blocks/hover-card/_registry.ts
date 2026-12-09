import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const HOVER_CARD_BLOCKS = [
  block("b-hover-card-1", {
    title: "Hover Card Demo",
    description:
      "A link-styled trigger previewing a profile: handle, one-line summary and joined date.",
    categories: ["hover-card-examples"],
    deps: ["hover-card", "button"],
    shadcnExample: "HoverCardDemo",
  }),
  block("b-hover-card-2", {
    title: "Hover Card Sides",
    description:
      "Four outline buttons labeled Left, Top, Bottom and Right, each opening its own hover card on that side of its trigger after a short delay; the card's text says which side it appears on.",
    categories: ["hover-card-examples"],
    deps: ["hover-card", "button"],
    shadcnExample: "HoverCardSides",
  }),
  block("b-hover-card-3", {
    title: "Dialog Hover Card",
    description:
      "A hover card inside a modal Dialog: it stacks above the dialog, and Escape closes the card before the dialog.",
    categories: ["hover-card-examples"],
    deps: ["hover-card", "dialog", "button"],
    shadcnExample: "HoverCardInDialog",
    shadcnAdapted: "per-style gap classes dropped",
  }),
  block("b-hover-card-4", {
    title: "Citation Hover Card",
    description:
      "Numbered citations in a sentence, each a real link to its source, sharing one hover card that opens above the current mark with the source's title, kind and domain.",
    categories: ["hover-card-examples"],
    deps: ["hover-card"],
    npm: ["@base-ui/react"],
  }),
  block("b-hover-card-5", {
    title: "Person Mention Hover Card",
    description:
      "Names in a sentence that link to each person's profile; one shared card shows their photo, name, role and office, with initials when there is no photo.",
    categories: ["hover-card-examples"],
    deps: ["hover-card", "avatar"],
    npm: ["@base-ui/react"],
  }),
  block("b-hover-card-6", {
    title: "Async Link Preview",
    description:
      "Article links whose hover card summaries load when previewed, showing the known title and site at once and storing each answer under its own link so a late one never shows under another.",
    categories: ["hover-card-examples"],
    deps: ["hover-card", "skeleton"],
    npm: ["@base-ui/react"],
  }),
  block("b-hover-card-7", {
    title: "Image Link Preview",
    description:
      "Project thumbnails, each a link named by its image; one shared card shows a larger 16:9 image, the title and when it was last updated.",
    categories: ["hover-card-examples"],
    deps: ["hover-card"],
    npm: ["@base-ui/react"],
  }),
  block("b-hover-card-8", {
    title: "Glossary Term Hover Card",
    description:
      "Terms in a sentence that link to their glossary entries on the same page; the card repeats only each entry's first sentence.",
    categories: ["hover-card-examples"],
    deps: ["hover-card"],
    npm: ["@base-ui/react"],
  }),
];
