import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const MENUBAR_BLOCKS = [
  block("b-menubar-1", {
    title: "Menubar Demo",
    description:
      "A full application menubar: File with shortcuts and a Share submenu, Edit, View checkboxes and a Profiles radio group.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarDemo",
  }),
  block("b-menubar-2", {
    title: "Menubar Checkbox",
    description: "Independent View settings as checkbox rows.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarCheckbox",
  }),
  block("b-menubar-3", {
    title: "Menubar Radio",
    description: "Profiles and Theme as radio groups, each holding one value.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarRadio",
  }),
  block("b-menubar-4", {
    title: "Menubar Submenu",
    description:
      "File and Edit menus with one submenu each: Share (Email link, Messages, Notes) above Print in File, and Find (Find, Find Next, Find Previous) between Undo/Redo and Cut, Copy, Paste in Edit.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarSubmenu",
  }),
  block("b-menubar-5", {
    title: "Menubar Icons",
    description:
      "Leading icons on command rows and a destructive Delete set apart by a separator.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarIcons",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-menubar-6", {
    title: "Basic Menubar",
    description:
      "The baseline: File and Edit families with shortcut hints and one unavailable command that stays visible.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarBasic",
    shadcnAdapted: "items in MenubarGroup",
  }),
  block("b-menubar-7", {
    title: "Menubar Sides",
    description:
      "The family menu placed on each side of its trigger: physical left/top/bottom/right and logical inline-start/inline-end.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarSides",
    shadcnAdapted: "sides from a labelled list",
  }),
  block("b-menubar-8", {
    title: "Shortcut Menubar",
    description:
      "Every command advertises its keyboard shortcut at the row end.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarWithShortcuts",
    shadcnAdapted: "items in MenubarGroup",
  }),
  block("b-menubar-9", {
    title: "Format Menubar",
    description:
      "A document Format family mixing icon commands with checked formats, and a View family of toggles plus zoom commands.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarFormat",
    shadcnAdapted: "items in MenubarGroup, uncontrolled checks",
  }),
  block("b-menubar-10", {
    title: "Insert Menubar",
    description:
      "An Insert family whose Media branch has an icon on its submenu trigger, next to direct Link and Table commands.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarInsert",
    shadcnAdapted: "items in MenubarGroup",
  }),
  block("b-menubar-11", {
    title: "Destructive Menubar",
    description:
      "Destructive rows (Delete File, Sign out, Delete) set apart in their own groups at the end of each family with the destructive variant.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarDestructive",
    shadcnAdapted: "items in MenubarGroup",
  }),
  block("b-menubar-12", {
    title: "Menubar in Dialog",
    description:
      "A menubar inside a modal Dialog: its menus stack above the dialog, and Escape closes the open family before the dialog.",
    categories: ["menubar-examples"],
    deps: ["menubar", "button", "dialog"],
    shadcnExample: "MenubarInDialog",
    shadcnAdapted: "items in MenubarGroup, fewer items",
  }),
  block("b-menubar-13", {
    title: "Inset Menubar",
    description:
      "Labels, checkbox, radio and submenu rows with `inset` so icon-less labels line up with the icon rows' text.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
    shadcnExample: "MenubarWithInset",
    shadcnAdapted: "items in MenubarGroup",
  }),
  block("b-menubar-14", {
    title: "Live View Settings",
    description:
      "A View family of independent checks (Ruler, Paragraph Marks, Word Count) and a Zoom radio set; the menu stays open across several changes and the page beside the bar shows each one at once.",
    categories: ["menubar-examples"],
    deps: ["menubar", "utils"],
  }),
  block("b-menubar-15", {
    title: "Compact Menubar",
    description:
      "Five families in a full bar that, in a narrow container, fold into one Menu family with a submenu per family instead of wrapping onto a second row.",
    categories: ["menubar-examples"],
    deps: ["menubar"],
  }),
  block("b-menubar-16", {
    title: "Selection-Keeping Edit",
    description:
      "Edit commands that act on the text selected before the menu opened, disabled with a reason while nothing is selected, returning focus with the changed text still selected.",
    categories: ["menubar-examples"],
    deps: ["menubar", "textarea"],
  }),
];
