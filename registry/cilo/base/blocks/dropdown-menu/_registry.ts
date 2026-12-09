import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const DROPDOWN_MENU_BLOCKS = [
  block("b-dropdown-menu-1", {
    title: "Dropdown Menu Demo",
    description:
      "A My Account menu: groups split by separators, the first labeled, with shortcuts, an Invite users submenu, a disabled API row and Log out.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuDemo",
  }),
  block("b-dropdown-menu-2", {
    title: "Basic Dropdown Menu",
    description:
      "A button opening a labeled group, a separator and a disabled item.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuBasic",
  }),
  block("b-dropdown-menu-3", {
    title: "Dropdown Menu Submenu",
    description:
      "Two levels of submenus: Invite users opens Email, Message, a More options submenu (Calendly, Slack, Webhook) and an Advanced... row, beside Team and a New Team row with its shortcut.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuSubmenu",
  }),
  block("b-dropdown-menu-4", {
    title: "Dropdown Menu Shortcuts",
    description: "Keyboard shortcut hints in the trailing column of each row.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuShortcuts",
  }),
  block("b-dropdown-menu-5", {
    title: "Dropdown Menu Icons",
    description: "Leading icons on every row and a destructive log-out row.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuIcons",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-dropdown-menu-6", {
    title: "Dropdown Menu Checkboxes",
    description: "Independent checkbox settings, one of them disabled.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuCheckboxes",
  }),
  block("b-dropdown-menu-7", {
    title: "Dropdown Menu Checkboxes with Icons",
    description:
      "Notification preferences as checkbox rows with leading icons.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuCheckboxesIcons",
  }),
  block("b-dropdown-menu-8", {
    title: "Dropdown Menu Radio Group",
    description:
      "A Panel Position menu: a labeled radio group of Top, Bottom and Right where exactly one choice is checked (Bottom to start) and the pick is kept in state.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuRadioGroupDemo",
  }),
  block("b-dropdown-menu-9", {
    title: "Dropdown Menu Radio with Icons",
    description: "A payment-method radio set with leading icons.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuRadioIcons",
  }),
  block("b-dropdown-menu-10", {
    title: "Dropdown Menu Destructive",
    description:
      "Everyday actions with a destructive delete row after a separator.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuDestructive",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-dropdown-menu-11", {
    title: "Dropdown Menu Avatar",
    description:
      "A round avatar button (photo with an initials fallback) opens an end-aligned account menu: Account, Billing and Notifications with leading icons, then Sign Out, also with an icon, after a separator.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "avatar", "button"],
    shadcnExample: "DropdownMenuAvatar",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-dropdown-menu-12", {
    title: "Complex Dropdown Menu",
    description:
      "Labeled groups with shortcuts, nested submenus, View checkboxes and a Theme radio submenu.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuComplex",
  }),
  block("b-dropdown-menu-13", {
    title: "Dropdown Menu Sides",
    description:
      "The same menu opened on every side, including the logical inline-start/inline-end.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuSides",
    shadcnAdapted: "labels capitalized in code, items grouped",
  }),
  block("b-dropdown-menu-14", {
    title: "Dropdown Menu in Dialog",
    description: "A dropdown menu with a submenu opened from inside a dialog.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button", "dialog"],
    shadcnExample: "DropdownMenuInDialog",
    shadcnAdapted: "items grouped, submenu without a portal",
  }),
  block("b-dropdown-menu-15", {
    title: "Dropdown Menu with Inset",
    description:
      "Icon-less rows and labels inset to line up with icon rows, across items, checkboxes, radios and a submenu.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
    shadcnExample: "DropdownMenuWithInset",
    shadcnAdapted: "items grouped, submenu without a portal",
  }),
  block("b-dropdown-menu-16", {
    title: "Rename Dropdown Menu",
    description:
      "A row's actions menu whose Rename hands focus to an inline input instead of the trigger (`finalFocus`); Enter or blur saves, Escape cancels and focus returns to the trigger.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button", "input"],
  }),
  block("b-dropdown-menu-17", {
    title: "Appearance Row Menu",
    description:
      "An account menu whose trigger shows the login's email, with an Appearance submenu showing the current theme and Light/Dark radio rows, and the one link that leaves the app marked.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
  }),
  block("b-dropdown-menu-18", {
    title: "Value Trigger Menu",
    description:
      "A header menu whose trigger is its icon and current value with no chevron, the value hidden in a narrow container but kept in the name, each radio option with a note beneath.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
  }),
  block("b-dropdown-menu-19", {
    title: "Language Menu",
    description:
      "A language menu: the trigger shows the current language, each radio item is named in its own language with lang set so a screen reader uses its voice.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
  }),
  block("b-dropdown-menu-20", {
    title: "Explained Availability Menu",
    description:
      "A Share menu whose rows explain themselves on a second line, including why Publish to web is unavailable, in the row instead of a hover hint; a label keeps typeahead on each action's name.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
  }),
  block("b-dropdown-menu-21", {
    title: "Shared Row Actions Menu",
    description:
      "One row actions menu shared by every row of a team list through a Base UI handle, its label and items following the row that opened it.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button", "avatar"],
    npm: ["@base-ui/react"],
  }),
  block("b-dropdown-menu-22", {
    title: "Move to Submenu",
    description:
      "A file's actions menu with Move to as a submenu: recent folders first, then all 24 folders in a bounded list that scrolls with focus; the current folder stays listed, marked Current and unavailable.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button"],
  }),
  block("b-dropdown-menu-23", {
    title: "Answer Mark Menu",
    description:
      "Two panel-header filter menus, Owner and Status, whose triggers wear the chosen answer's mark (an avatar, a stack, a status dot) instead of an icon; each option carries its mark and a note.",
    categories: ["dropdown-menu-examples"],
    deps: ["dropdown-menu", "button", "avatar", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
];
