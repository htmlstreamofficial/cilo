import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const SIDEBAR_BLOCKS = [
  block("b-sidebar-1", {
    title: "Sidebar Demo",
    description:
      "A full application sidebar: a team switcher, collapsible platform sections, projects with actions and a user menu in the footer, collapsing to icons.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "avatar", "collapsible", "dropdown-menu"],
    shadcnExample: "SidebarDemo",
    shadcnAdapted:
      "public avatar, glyph-wrapped icons, dead Radix classes dropped",
  }),
  block("b-sidebar-2", {
    title: "Sidebar Header",
    description: "A sticky sidebar header holding a workspace switcher menu.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
    shadcnExample: "SidebarHeader",
    shadcnAdapted: "radix-only classes dropped, items grouped",
  }),
  block("b-sidebar-3", {
    title: "Sidebar Footer",
    description:
      "A sticky sidebar footer holding an account menu that opens upward.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
    shadcnExample: "SidebarFooter",
    shadcnAdapted: "radix-only classes dropped, items grouped",
  }),
  block("b-sidebar-4", {
    title: "Sidebar Group",
    description:
      "A sidebar holding one labeled group, Help, whose menu lists Support and Feedback as buttons with icons: the plain group, with no action button and no collapsing.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
    shadcnExample: "SidebarGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-sidebar-5", {
    title: "Sidebar Group Action",
    description: "A sidebar group with an add button beside its label.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
    shadcnExample: "SidebarGroupAction",
    shadcnAdapted: "no toast on the action, one item fewer",
  }),
  block("b-sidebar-6", {
    title: "Collapsible Sidebar Group",
    description:
      "A sidebar group whose label is the trigger that collapses its items.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "collapsible"],
    shadcnExample: "SidebarGroupCollapsible",
    shadcnAdapted: "trigger hover classes dropped",
  }),
  block("b-sidebar-7", {
    title: "Sidebar Menu",
    description: "Sidebar menu buttons rendered as links.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
    shadcnExample: "SidebarMenu",
    shadcnAdapted: "fewer projects",
  }),
  block("b-sidebar-8", {
    title: "Sidebar Menu Action",
    description:
      "A per-item action button beside each sidebar link that opens a menu.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
    shadcnExample: "SidebarMenuAction",
    shadcnAdapted: "fewer projects, menu items grouped",
  }),
  block("b-sidebar-9", {
    title: "Sidebar Menu Badge",
    description:
      "A Projects group whose three linked rows each end in a fixed count badge at the row's right edge: the basic menu badge, with no hover action, icon-rail or screen-reader handling.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
    shadcnExample: "SidebarMenuBadge",
    shadcnAdapted: "fewer projects, open-state class dropped",
  }),
  block("b-sidebar-10", {
    title: "Sidebar Submenu",
    description:
      "Docs-style sidebar links: each top-level page is followed by an always-open, indented list of its sub-page links, and nothing folds.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
    shadcnExample: "SidebarMenuSub",
    shadcnAdapted: "shorter tree, keys by title",
  }),
  block("b-sidebar-11", {
    title: "Collapsible Sidebar Submenu",
    description:
      "Sidebar menu items that expand and collapse their own sub-items.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "collapsible"],
    shadcnExample: "SidebarMenuCollapsible",
    shadcnAdapted: "shorter tree, keys by title",
  }),
  block("b-sidebar-12", {
    title: "Controlled Sidebar",
    description:
      "A sidebar whose open state the page owns, toggled by a button in the header.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "button"],
    shadcnExample: "SidebarControlled",
    shadcnAdapted: "fewer projects, simpler toggle",
  }),
  block("b-sidebar-13", {
    title: "Sidebar Menu Skeleton",
    description:
      "Skeleton rows a sidebar menu shows while its items load, with a status line and aria-busy for screen readers.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
  }),
  block("b-sidebar-14", {
    title: "Sidebar with Search",
    description:
      "A search form in the sidebar header that sends its query to a results page, and the current page highlighted in grouped links.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "label"],
  }),
  block("b-sidebar-15", {
    title: "Sidebar Counts in the Icon Rail",
    description:
      "Menu counts that survive collapsing to icons: the badge hides in the rail and the count moves into the row's tooltip.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
  }),
  block("b-sidebar-16", {
    title: "Sidebar Show More",
    description:
      "A menu that shows five rows and ends in a show more / show less row, keeping the current page visible when shortened.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "utils"],
  }),
  block("b-sidebar-17", {
    title: "Sidebar Docs Tree",
    description:
      "Folding groups with folding sections inside them, opened along the path to the current page; a folded one that holds it shows a dot and says so.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "collapsible"],
  }),
  block("b-sidebar-18", {
    title: "Sidebar Count and Action Slot",
    description:
      "A row's count and its menu action share one slot: the count at rest, the action on hover, focus or while its menu is open.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
  }),
  block("b-sidebar-19", {
    title: "Sidebar Group Hairlines",
    description:
      "In the icon rail each group label fades out as stock, and a SidebarSeparator shown only there takes its place, so the collapsed groups still read as groups.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
  }),
  block("b-sidebar-20", {
    title: "Sidebar Folds for a Panel",
    description:
      "A controlled sidebar that folds to its icon rail when a side panel opens and restores its previous state when the panel closes; the nav can still be opened by hand meanwhile.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "button"],
  }),
  block("b-sidebar-21", {
    title: "Sidebar Rail Flyout",
    description:
      "A sidebar collapsed to icons where a section with sub-pages opens them as a menu beside its icon; expanded, the same section is an inline collapsible.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu", "collapsible"],
  }),
  block("b-sidebar-22", {
    title: "Sidebar Customize Menu",
    description:
      "A sidebar with a Customize checkbox menu in its footer: unchecking a destination removes it from the nav and checking returns it in place; the current page can't be hidden.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
  }),
  block("b-sidebar-23", {
    title: "Sidebar Pin to Top",
    description:
      "Each job's menu pins it into a Pinned group at the top, and Unpin returns it to its own place in Jobs; focus follows the moved job's menu button and a status line says what happened.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
  }),
  block("b-sidebar-24", {
    title: "Sidebar Mobile Drawer Arrival",
    description:
      "On a phone, picking a destination closes the drawer, marks the new current page and moves focus to its heading; modified clicks keep the browser's own behavior.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
  }),
  block("b-sidebar-25", {
    title: "Sidebar Section Link and Disclosure",
    description:
      "A section with its own overview page: the name is a link to it and a separate chevron button, named for the section, shows or hides its child pages.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "collapsible"],
  }),
  block("b-sidebar-26", {
    title: "Sidebar Workspace Switch",
    description:
      "The header switcher shows the chosen workspace; switching swaps the destinations, and a current page the new workspace lacks falls back to its Overview, announced in a status line.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "dropdown-menu"],
  }),
  block("b-sidebar-27", {
    title: "Sidebar Unavailable Destination",
    description:
      "A page the plan doesn't include keeps its place as a disabled row, not a link, with its visible reason as the row's description.",
    categories: ["sidebar-examples"],
    deps: ["sidebar"],
  }),
  block("b-sidebar-28", {
    title: "Sidebar Hide and Reopen",
    description:
      "Hide navigation in the sidebar header hides it off-canvas and moves focus to the page's Navigation button (aria-expanded); showing it again focuses the current page, and the hidden sidebar is inert.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "button"],
  }),
  block("b-sidebar-29", {
    title: "Agent Column Sidebar",
    description:
      "An agent panel on the right of a page, closed at first, that opens as a column narrowing the page beside it on desktop and as a sheet over the page on a phone.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "button"],
  }),
  block("b-sidebar-30", {
    title: "Sidebar Filter in Place",
    description:
      "A sidebar whose header filter field narrows the rows where they stand: each group's count follows its matches, an empty group drops out, and nothing left says so.",
    categories: ["sidebar-examples"],
    deps: ["sidebar", "avatar", "label"],
  }),
  block("b-sidebar-31", {
    title: "Sidebar Figures and Attention Dots",
    description:
      'Grouped pages each end in a live figure and, where something waits, an attention dot; the current page carries a start bar, and the link\'s name says the figure and "needs a look".',
    categories: ["sidebar-examples"],
    deps: ["sidebar", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-sidebar-32", {
    title: "Sidebar Footer Usage Card",
    description:
      "A sidebar with a usage card above the account menu: October's spend against every shop's cap on a meter bar, and Badge counts on page links only where work waits.",
    categories: ["sidebar-examples"],
    deps: [
      "@cilo/meter",
      "sidebar",
      "avatar",
      "badge",
      "card",
      "dropdown-menu",
      "kbd",
    ],
    cssVars: STATUS_CSS_VARS,
  }),
];
