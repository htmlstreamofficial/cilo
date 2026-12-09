import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const BREADCRUMB_BLOCKS = [
  block("b-breadcrumb-1", {
    title: "Breadcrumb Demo",
    description:
      "A trail whose collapsed middle is an ellipsis button opening a dropdown menu of the hidden levels.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "button", "dropdown-menu"],
    shadcnExample: "BreadcrumbDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-breadcrumb-2", {
    title: "Basic Breadcrumb",
    description:
      "Ancestors as links and the current page as text, with the default chevron separators.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
    shadcnExample: "BreadcrumbBasic",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-breadcrumb-3", {
    title: "Custom Separator",
    description:
      "A dot icon passed as each separator's children in place of the chevron.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
    shadcnExample: "BreadcrumbSeparatorDemo",
    shadcnAdapted: "next/link replaced by a, site paths by #",
  }),
  block("b-breadcrumb-4", {
    title: "Breadcrumb Dropdown",
    description:
      "A named crumb is itself the trigger of a menu listing the sections beside it, with dots passed as the separators' children.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "dropdown-menu"],
    shadcnExample: "BreadcrumbDropdown",
    shadcnAdapted: "next/link replaced by a, site paths by #",
  }),
  block("b-breadcrumb-5", {
    title: "Collapsed Breadcrumb",
    description:
      "BreadcrumbEllipsis standing in for the levels a long trail leaves out.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
    shadcnExample: "BreadcrumbEllipsisDemo",
    shadcnAdapted: "next/link replaced by a, site paths by #",
  }),
  block("b-breadcrumb-6", {
    title: "Link Component",
    description:
      "Ancestors rendered through the app's own link element via render, keeping its navigation.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
    shadcnExample: "BreadcrumbLinkDemo",
    shadcnAdapted: "next/link replaced by a, site paths by #",
  }),
  block("b-breadcrumb-7", {
    title: "Icon Breadcrumb",
    description:
      "Decorative icons supplementing every level's name, hidden from assistive technology.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
  }),
  block("b-breadcrumb-8", {
    title: "Linked Current Breadcrumb",
    description:
      "The current item as a real link to its own page, identified with aria-current and set in the page color, apart from the muted ancestors.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
  }),
  block("b-breadcrumb-9", {
    title: "Shrinking Breadcrumb",
    description:
      "A breadcrumb whose middle levels fold into a menu behind a named ellipsis in a narrow header, while the root, the parent and the current page keep their names.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "button", "dropdown-menu"],
  }),
  block("b-breadcrumb-10", {
    title: "Reveal in Place Breadcrumb",
    description:
      "An ellipsis that is a plain disclosure, not a menu: it turns into the hidden levels as ordinary links, in order and in place, and focus moves to the first one.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "button"],
  }),
  block("b-breadcrumb-11", {
    title: "Full Path Breadcrumb",
    description:
      "Long ancestor names cut visually but whole for screen readers, with a pressed Show full path toggle that lifts the cut for keyboard and touch rather than relying on hover.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "button", "utils"],
  }),
  block("b-breadcrumb-12", {
    title: "Sections Menu Breadcrumb",
    description:
      "An ancestor that keeps its own link, with a separate small trigger beside it, Other sections in Docs, opening the sibling sections as links, so going up and going sideways stay apart.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb", "button", "dropdown-menu"],
  }),
  block("b-breadcrumb-13", {
    title: "Restricted Ancestor Breadcrumb",
    description:
      "A level the person can't open shown as plain text marked no access, never a dead link, with the reason in a note under the trail.",
    categories: ["breadcrumb-examples"],
    deps: ["breadcrumb"],
  }),
];
