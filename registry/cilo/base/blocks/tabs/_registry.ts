import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TABS_BLOCKS = [
  block("b-tabs-1", {
    title: "Tabs Demo",
    description: "Four views whose panels are Cards, the active one shown.",
    categories: ["tabs-examples"],
    deps: ["tabs", "card"],
    shadcnExample: "TabsDemo",
  }),
  block("b-tabs-2", {
    title: "Line Tabs",
    description: "The line list variant: the active view underlined.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsLine",
  }),
  block("b-tabs-3", {
    title: "Vertical Tabs",
    description:
      "A tab list set to vertical orientation, with its Account, Password and Notifications triggers stacked in a column. It shows only the list, with no panels, and opens on Account.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsVertical",
  }),
  block("b-tabs-4", {
    title: "Disabled Tab",
    description: "A disabled trigger that stays in the list but never opens.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsDisabled",
  }),
  block("b-tabs-5", {
    title: "Tabs with Icons",
    description: "Triggers with an icon before the label.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsIcons",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-tabs-6", {
    title: "Tabs Variants Alignment",
    description:
      "The default and line list variants side by side at one height.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsVariantsComparison",
  }),
  block("b-tabs-7", {
    title: "Icon-Only Tabs",
    description: "Triggers showing only an icon, each named with aria-label.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsIconOnly",
    shadcnAdapted: "aria-labels added",
  }),
  block("b-tabs-8", {
    title: "Tabs with Content",
    description:
      "A tab list over one framed panel area that shows the active view's panel.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsWithContent",
    shadcnAdapted: "per-style panel classes dropped",
  }),
  block("b-tabs-9", {
    title: "Line Tabs with Content",
    description: "The line list variant over a framed panel area.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsLineWithContent",
    shadcnAdapted: "per-style panel classes dropped",
  }),
  block("b-tabs-10", {
    title: "Line Tabs Disabled",
    description: "A disabled trigger in the line list variant.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
    shadcnExample: "TabsLineDisabled",
  }),
  block("b-tabs-11", {
    title: "Tabs with Dropdown",
    description:
      "A tab list sharing its row with a More options dropdown menu.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button", "dropdown-menu"],
    shadcnExample: "TabsWithDropdown",
    shadcnAdapted: "aria-label instead of sr-only text, items grouped",
  }),
  block("b-tabs-12", {
    title: "Tabs with Input and Button",
    description:
      "A tab list sharing a toolbar row with a search input and an action button.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button", "input"],
    shadcnExample: "TabsWithInputAndButton",
    shadcnAdapted: "aria-label added, per-style classes dropped",
  }),
  block("b-tabs-13", {
    title: "Tabs with Counts",
    description:
      "A muted count after each trigger's label, read as part of its name, over a short panel per view.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
  }),
  block("b-tabs-14", {
    title: "Saved Views Tabs",
    description:
      "Line tabs where saved views follow the built-in ones after a rule, each saved panel offering to remove its view, which returns to All and announces the removal.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button", "separator"],
  }),
  block("b-tabs-15", {
    title: "Search Recount Tabs",
    description:
      "A search above tabs that cuts every tab at once and recounts each trigger's count against it, so a tab reading 0 says the match is elsewhere before it is opened, with a no-match line per panel.",
    categories: ["tabs-examples"],
    deps: ["tabs", "input"],
  }),
  block("b-tabs-16", {
    title: "Responsive Tabs",
    description:
      "Below a container width the tab list is replaced by a Select bound to the same value, so every view stays one pick away on a narrow screen.",
    categories: ["tabs-examples"],
    deps: ["tabs", "select", "label"],
  }),
  block("b-tabs-17", {
    title: "Show All Tabs",
    description:
      "Tabs with an All tab showing each group's first three codes and a Show all N button that selects that group's own tab and moves focus to it.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button"],
  }),
  block("b-tabs-18", {
    title: "Automatic Activation Tabs",
    description:
      "Product details whose panels are short local text, so the list opens each view as an arrow key reaches it.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
  }),
  block("b-tabs-19", {
    title: "Panels That Load",
    description:
      "Each panel loads the first time its tab is opened and is kept; loading, failure and Retry stay in that tab's panel, and a late reply never wins.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button"],
  }),
  block("b-tabs-20", {
    title: "Unavailable Tab with Reason",
    description:
      "A disabled tab with a lock icon that points to a line saying why it cannot be opened.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
  }),
  block("b-tabs-21", {
    title: "Drafts Kept Across Tabs",
    description:
      "One record edited across three tabs: switching keeps what was typed, an edited tab shows a dot, and one Save or Discard covers every tab.",
    categories: ["tabs-examples"],
    deps: ["tabs", "button", "input", "label"],
  }),
  block("b-tabs-22", {
    title: "Vertical Tabs Beside a Panel",
    description:
      "A vertical list beside its panel that moves above it on a narrow container while staying vertical.",
    categories: ["tabs-examples"],
    deps: ["tabs"],
  }),
  block("b-tabs-23", {
    title: "Tabs Inside a Card",
    description:
      "A Card whose header holds the title and the tab list, whose content is the changing panel and whose footer action covers every view.",
    categories: ["tabs-examples"],
    deps: ["tabs", "card", "button"],
  }),
];
