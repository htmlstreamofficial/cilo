import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const NAVIGATION_MENU_BLOCKS = [
  block("b-navigation-menu-1", {
    title: "Basic Navigation Menu",
    description:
      "Three section disclosures (a list with descriptions, a two-column grid, links with icons) and a top-level link styled as a trigger.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu"],
    shadcnExample: "NavigationMenuDemo",
    shadcnAdapted: "a for next/link, # hrefs, one description changed",
  }),
  block("b-navigation-menu-2", {
    title: "Navigation Menu with Current Page",
    description:
      'A flat bar of top-level links where the current page\'s link sets `active`: marked `aria-current="page"`, filled by the stock `data-active` style and underlined so it shows in every style.',
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu", "utils"],
  }),
  block("b-navigation-menu-3", {
    title: "Scrolling Navigation Menu",
    description:
      "A secondary bar of links that scrolls sideways when it doesn't fit, with faded edges and the current page's link scrolled into view on load.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu", "utils"],
  }),
  block("b-navigation-menu-4", {
    title: "Section with Overview Link",
    description:
      "A section trigger that only opens its section, whose own landing page is the first link inside it, set apart from the pages below, so opening never navigates.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu"],
  }),
  block("b-navigation-menu-5", {
    title: "Current Page Inside a Section",
    description:
      "A navigation menu marking the current page inside a section: only its link is aria-current, while its section's trigger gets a quieter underline and a spoken current section.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu", "utils"],
  }),
  block("b-navigation-menu-6", {
    title: "Grouped Mega Menu",
    description:
      "One wide panel of three link groups under plain headings, read column by column and stacked on a narrow screen; a panel taller than the window scrolls as one region.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu"],
  }),
  block("b-navigation-menu-7", {
    title: "Parent Link with Its Own Disclosure",
    description:
      'A Docs link to the docs home with a separate chevron button, "Docs sections", beside it: the word always navigates, the chevron only opens the sections.',
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu"],
  }),
  block("b-navigation-menu-8", {
    title: "Compact Menu Disclosure",
    description:
      "A navigation menu that below a container width gives way to a Menu button opening the same destinations in flow, with the current page still marked.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu", "collapsible", "button", "utils"],
  }),
  block("b-navigation-menu-9", {
    title: "Unavailable Destination",
    description:
      "A page the plan doesn't include stays listed as plain text that says why, with a real Compare plans link as the way forward, instead of a link that does nothing.",
    categories: ["navigation-menu-examples"],
    deps: ["navigation-menu"],
  }),
];
