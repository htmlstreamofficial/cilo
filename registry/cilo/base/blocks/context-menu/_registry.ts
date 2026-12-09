import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const CONTEXT_MENU_BLOCKS = [
  block("b-context-menu-1", {
    title: "Context Menu Demo",
    description:
      "Right-click the area for a full menu: shortcuts, a disabled row, a submenu, checkbox rows and a radio group.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuDemo",
  }),
  block("b-context-menu-2", {
    title: "Basic Context Menu",
    description:
      "A few commands for what was right-clicked, one of them disabled.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuBasic",
  }),
  block("b-context-menu-3", {
    title: "Context Menu Submenu",
    description:
      "Related commands nested one level down under a submenu trigger.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuSubmenu",
  }),
  block("b-context-menu-4", {
    title: "Context Menu Shortcuts",
    description:
      "Shortcut hints at the row end, one row disabled, a separator before the save commands.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuShortcuts",
  }),
  block("b-context-menu-5", {
    title: "Context Menu Groups",
    description:
      "Labeled groups split by separators so a long menu scans as a few short families.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuGroups",
  }),
  block("b-context-menu-6", {
    title: "Context Menu Icons",
    description:
      "Leading icons on every row and a destructive Delete in its own group.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuIcons",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-context-menu-7", {
    title: "Context Menu Checkboxes",
    description: "Independent settings as checkbox rows that toggle in place.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuCheckboxes",
  }),
  block("b-context-menu-8", {
    title: "Context Menu Radio",
    description:
      "Two labeled radio groups, people and theme, each holding exactly one value.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuRadio",
  }),
  block("b-context-menu-9", {
    title: "Context Menu Destructive",
    description:
      "A destructive row set apart in the last group after the everyday commands.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuDestructive",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-context-menu-10", {
    title: "Context Menu Sides",
    description:
      "The same menu opening to the top, right, bottom and left of the pointer.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuSides",
  }),
  block("b-context-menu-11", {
    title: "Dialog Context Menu",
    description:
      "A context menu inside a modal Dialog: it stacks above the dialog, and Escape closes the menu before the dialog.",
    categories: ["context-menu-examples"],
    deps: ["context-menu", "dialog", "button"],
    shadcnExample: "ContextMenuInDialog",
    shadcnAdapted: "fewer items, own labels",
  }),
  block("b-context-menu-12", {
    title: "Inset Context Menu",
    description:
      "`inset` on rows, labels, checkbox and radio rows and a submenu trigger, aligned with rows that carry an icon.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
    shadcnExample: "ContextMenuWithInset",
    shadcnAdapted: "own label casing",
  }),
  block("b-context-menu-13", {
    title: "Status Context Menu",
    description:
      "Each row of a task list is its own trigger: the menu names the task and offers every status but the one it already has; the row's Actions button opens the same list for keyboard and touch.",
    categories: ["context-menu-examples"],
    deps: ["context-menu", "dropdown-menu", "button"],
  }),
  block("b-context-menu-14", {
    title: "Selection Context Menu",
    description:
      "A context menu that acts on the whole file selection with commands naming the count; right-clicking any other file makes it the only selection first.",
    categories: ["context-menu-examples"],
    deps: ["context-menu", "checkbox", "dropdown-menu", "button"],
  }),
  block("b-context-menu-15", {
    title: "Keyboard Tiles Context Menu",
    description:
      "Photo tiles moved through with the arrow keys; Shift+F10 or the menu key opens a photo's menu at the tile, which keeps a ring while it is open. The space around the tiles opens the folder's own menu.",
    categories: ["context-menu-examples"],
    deps: ["context-menu"],
  }),
  block("b-context-menu-16", {
    title: "Rename Dialog Context Menu",
    description:
      "Rename… hands the file it was opened on to a dialog with focus in its name field; Save, Cancel or Escape return focus to that file's row, and a visible rename button opens the same dialog.",
    categories: ["context-menu-examples"],
    deps: ["context-menu", "dialog", "field", "label", "input", "button"],
  }),
];
