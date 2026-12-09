import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const PAGINATION_BLOCKS = [
  block("b-pagination-1", {
    title: "Pagination Demo",
    description:
      "Previous and Next around page links, the current page marked and an ellipsis for the omitted range.",
    categories: ["pagination-examples"],
    deps: ["pagination"],
    shadcnExample: "PaginationDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-pagination-2", {
    title: "Simple Pagination",
    description: "Page numbers only, the current one marked.",
    categories: ["pagination-examples"],
    deps: ["pagination"],
    shadcnExample: "PaginationSimple",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-pagination-3", {
    title: "Pagination Icons Only",
    description:
      "Icon-only pagination: a rows-per-page Select beside Previous and Next with no page numbers, the arrows adding their labels above the sm breakpoint.",
    categories: ["pagination-examples"],
    deps: ["pagination", "field", "select"],
    shadcnExample: "PaginationIconsOnly",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-pagination-4", {
    title: "In-Place Pagination",
    description:
      "Pagination without a URL per page: links with onClick and no href act as buttons that request their slice, the current mark follows React state and a polite status names the items shown.",
    categories: ["pagination-examples"],
    deps: ["pagination"],
  }),
  block("b-pagination-5", {
    title: "Focus Handoff Pagination",
    description:
      "A range pager (26–50 of 62 customers) whose arrows are disabled at the ends and hand focus to the other arrow, so focus never sits on a dead control.",
    categories: ["pagination-examples"],
    deps: ["pagination", "button"],
  }),
  block("b-pagination-6", {
    title: "Windowed Pagination",
    description:
      "Windowed pagination: page 1, the last page and the current page's neighbors, an ellipsis only where two or more pages are hidden, and no Previous or Next at the ends.",
    categories: ["pagination-examples"],
    deps: ["pagination"],
  }),
  block("b-pagination-7", {
    title: "Cursor Pagination",
    description:
      "Cursor pagination for an activity feed with no total: only Newer and Older, Older showing only while the source hands back an older cursor, focus moving at an end.",
    categories: ["pagination-examples"],
    deps: ["pagination"],
  }),
  block("b-pagination-8", {
    title: "Page Jump Pagination",
    description:
      'Previous and Next around a "Page [4] of 12" field: Enter or Go jumps to a typed page, and a page past the end stays in the field with an error while the page on screen stays put.',
    categories: ["pagination-examples"],
    deps: ["pagination", "button", "field", "input"],
  }),
  block("b-pagination-9", {
    title: "Compact Pagination",
    description:
      'A container query switches the whole pager: a window of page numbers beside the item range when there is room, "Page 6 of 12" between the arrows with the range on its own line when there is not.',
    categories: ["pagination-examples"],
    deps: ["pagination", "button"],
  }),
  block("b-pagination-10", {
    title: "Mirrored Pagination",
    description:
      "The same pager above and below a result list, both reading one page state; paging from the bottom one moves focus to the results heading, where the new page starts.",
    categories: ["pagination-examples"],
    deps: ["pagination", "utils"],
  }),
];
