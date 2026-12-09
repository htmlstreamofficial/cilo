import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const COMMAND_BLOCKS = [
  block("b-command-1", {
    title: "Command Demo",
    description:
      "An inline, bordered command list: grouped results with icons and a separator, a disabled row and shortcut hints.",
    categories: ["command-examples"],
    deps: ["command"],
    shadcnExample: "CommandDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-command-2", {
    title: "Basic Command",
    description:
      "A button opens a CommandDialog with one group of suggestions.",
    categories: ["command-examples"],
    deps: ["command", "button"],
    shadcnExample: "CommandBasic",
  }),
  block("b-command-3", {
    title: "Command with Shortcuts",
    description:
      "Settings rows with icons and CommandShortcut hints in a command dialog.",
    categories: ["command-examples"],
    deps: ["command", "button"],
    shadcnExample: "CommandWithShortcuts",
  }),
  block("b-command-4", {
    title: "Command with Groups",
    description: "Two headed groups split by a separator in a command dialog.",
    categories: ["command-examples"],
    deps: ["command", "button"],
    shadcnExample: "CommandWithGroups",
  }),
  block("b-command-5", {
    title: "Scrollable Command",
    description:
      "Many groups and items: the list scrolls within its height while the search stays pinned.",
    categories: ["command-examples"],
    deps: ["command", "button"],
    shadcnExample: "CommandManyItems",
  }),
  block("b-command-6", {
    title: "Command Palette",
    description:
      "A command palette in a dialog, opened by a Search commands button or toggled with ⌘K / Ctrl+K, the keys shown as Kbd.",
    categories: ["command-examples"],
    deps: ["command", "button", "kbd"],
  }),
  block("b-command-7", {
    title: "Synonym Command",
    description:
      "Synonyms match through each item's `keywords` without being shown in the row: 'logout' finds Sign out, 'bin' finds Trash.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-8", {
    title: "Nested Pages Command",
    description:
      "A command menu where a row ending in … opens a nested page of results, with a Back row or Backspace on an empty query going back.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-9", {
    title: "Checked Command",
    description:
      "Rows that reflect the applied value: `data-checked` shows the item's built-in check apart from the highlighted candidate.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-10", {
    title: "Shortcut Command",
    description:
      "Shortcut hints in `CommandShortcut`, each backed by a ⌥⇧ key handler scoped to the list.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-11", {
    title: "Async Search Command",
    description:
      "A command with server-side search: a new query drops the previous rows, a Loading row shows while a request runs, older replies are ignored and a failed request offers Try again.",
    categories: ["command-examples"],
    deps: ["command", "card"],
    npm: ["cmdk"],
  }),
  block("b-command-12", {
    title: "Ask Fallback Command",
    description:
      "Pinned places at rest; once a letter is typed the list is the search, and its last row always offers to ask about the typed words, even when nothing matches.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-13", {
    title: "Highlighted Matches Command",
    description:
      "Each typed word is marked wherever it occurs in a result's title or description, and a result is listed only when every word occurs, so the marks always show why it matched.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-14", {
    title: "Recent Commands Command",
    description:
      "A command menu that opens on Recent, the last three commands run with the newest first, above the rest; once a letter is typed, search lists every command once.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-15", {
    title: "Unavailable Reasons Command",
    description:
      "Commands for the current selection: one that can't run stays listed, disabled, with its reason ('Select one file to rename', 'Needs editor access'), and changing the selection re-checks every row.",
    categories: ["command-examples"],
    deps: ["command", "card", "toggle-group"],
  }),
  block("b-command-16", {
    title: "Destinations and Actions Command",
    description:
      "A command menu whose Go to rows show where each page lives, so two Settings pages read apart, beside an Actions group of verbs; a destination moves focus to its page heading.",
    categories: ["command-examples"],
    deps: ["command", "card"],
  }),
  block("b-command-17", {
    title: "Confirm Handoff Palette",
    description:
      "A command palette whose destructive command opens an Alert Dialog to confirm, returning focus to the palette's opener, with a status line reporting the result.",
    categories: ["command-examples"],
    deps: ["command", "button", "alert-dialog"],
  }),
  block("b-command-18", {
    title: "Pending Run Command",
    description:
      "A command menu whose slow command shows a Spinner on its own row and ignores repeat picks while the others stay usable; a failure stays on the row, and choosing it again retries.",
    categories: ["command-examples"],
    deps: ["command", "card", "spinner"],
  }),
];
