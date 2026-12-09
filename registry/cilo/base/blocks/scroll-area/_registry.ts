import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SCROLL_AREA_BLOCKS = [
  block("b-scroll-area-1", {
    title: "Scroll Area Demo",
    description:
      "A fixed-height list of tags that scrolls vertically, separators between rows.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area", "separator"],
    shadcnExample: "ScrollAreaDemo",
  }),
  block("b-scroll-area-2", {
    title: "Horizontal Scroll Area",
    description: "A row of artwork cards that scrolls horizontally.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area"],
    shadcnExample: "ScrollAreaHorizontalDemo",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-scroll-area-3", {
    title: "Code Scroll Area",
    description:
      "A code block that scrolls on both axes in a ScrollArea, with a fixed file header and line numbers kept in view.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area"],
  }),
  block("b-scroll-area-4", {
    title: "Scroll Rule Scroll Area",
    description:
      "A list whose heading draws its bottom rule only once rows pass under it, keyed off the data-overflow-y-start attribute Base UI sets on the scroll area, with no scroll listener.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area"],
  }),
  block("b-scroll-area-5", {
    title: "Scrollspy Outline",
    description:
      "An outline beside a scrolling document marks the section being read with aria-current as you scroll, and its links jump to each section.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area", "utils"],
  }),
  block("b-scroll-area-6", {
    title: "Latest-End Scroll Area",
    description:
      "A horizontal ScrollArea of thirty day tiles that opens scrolled to the inline end where the newest day is, in left-to-right and right-to-left alike.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area"],
  }),
  block("b-scroll-area-7", {
    title: "Edge Fade Scroll Area",
    description:
      "Release notes in a fixed-height ScrollArea with top and bottom fades that show only toward hidden text, keyed off Base UI's data-overflow-y attributes.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area"],
  }),
  block("b-scroll-area-8", {
    title: "Scroll Controls Strip",
    description:
      "A horizontal strip of collections with named Back and Forward buttons that move most of a view, disabled at their end and hidden when everything fits, beside wheel, touch, keys and the scrollbar.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area", "button"],
  }),
  block("b-scroll-area-9", {
    title: "Filter Scope Scroll Area",
    description:
      "A ToggleGroup filter above a payments list: choosing another filter returns the list to its first row and the caption names the scope and count, while focus stays on the filter.",
    categories: ["scroll-area-examples"],
    deps: ["scroll-area", "toggle-group"],
  }),
];
