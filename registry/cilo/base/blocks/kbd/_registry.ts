import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const KBD_BLOCKS = [
  block("b-kbd-1", {
    title: "Kbd Demo",
    description:
      "Modifier symbols in one KbdGroup and a Ctrl + B chord with a visible plus.",
    categories: ["kbd-examples"],
    deps: ["kbd"],
    shadcnExample: "KbdDemo",
  }),
  block("b-kbd-2", {
    title: "Kbd Group",
    description: "A KbdGroup of shortcuts inline in a sentence.",
    categories: ["kbd-examples"],
    deps: ["kbd"],
    shadcnExample: "KbdGroupExample",
  }),
  block("b-kbd-3", {
    title: "Kbd in Button",
    description: "A button whose trailing Kbd names its shortcut.",
    categories: ["kbd-examples"],
    deps: ["kbd", "button"],
    shadcnExample: "KbdButton",
  }),
  block("b-kbd-4", {
    title: "Kbd in Tooltip",
    description:
      "Tooltips that show a key or a Ctrl + P group beside the action's name.",
    categories: ["kbd-examples"],
    deps: ["kbd", "tooltip", "button-group", "button"],
    shadcnExample: "KbdTooltip",
  }),
  block("b-kbd-5", {
    title: "Kbd in Input Group",
    description: "A search InputGroup with a ⌘ K hint in its trailing addon.",
    categories: ["kbd-examples"],
    deps: ["kbd", "input-group"],
    shadcnExample: "KbdInputGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-kbd-6", {
    title: "Kbd with Icons",
    description:
      'Arrow keys drawn as icons with a spoken name, offered as alternatives joined by "or", and an Enter key pairing an icon with its label, each beside its command.',
    categories: ["kbd-examples"],
    deps: ["kbd"],
  }),
  block("b-kbd-7", {
    title: "Kbd with Samp",
    description:
      "A Kbd wrapping <samp> for on-screen input — a menu name — rather than a physical key.",
    categories: ["kbd-examples"],
    deps: ["kbd"],
  }),
  block("b-kbd-8", {
    title: "Search Trigger with Shortcut",
    description:
      "A search trigger whose hint shows only the visitor's platform notation (⌘ K on Apple, Ctrl K elsewhere) and whose shortcut really opens a command palette, except while typing in another field.",
    categories: ["kbd-examples"],
    deps: ["kbd", "button", "command"],
  }),
  block("b-kbd-9", {
    title: "Keyboard Shortcut List",
    description:
      'A description list of keys and what each does under a caption naming where they work, alternatives joined by a visible "or" rather than read as a chord.',
    categories: ["kbd-examples"],
    deps: ["kbd"],
  }),
  block("b-kbd-10", {
    title: "Composer Send Shortcut",
    description:
      "A message composer whose Send button carries the Enter key: Enter sends, Shift+Enter starts a new line, an IME composition keeps its Enter.",
    categories: ["kbd-examples"],
    deps: ["kbd", "input-group"],
  }),
  block("b-kbd-11", {
    title: "Shortcut Follows Availability",
    description:
      "An Undo button whose ⌘Z / Ctrl Z hint stays while there is nothing to undo, with the button disabled, the keys inert and a status saying why; a text field keeps its own undo.",
    categories: ["kbd-examples"],
    deps: ["kbd", "button"],
  }),
  block("b-kbd-12", {
    title: "Platform Notation Override",
    description:
      "A shortcut reference written in the detected platform's keys, with a Mac / Windows & Linux switch that changes how keys are shown and spoken, never the bindings.",
    categories: ["kbd-examples"],
    deps: ["kbd", "toggle-group"],
  }),
  block("b-kbd-13", {
    title: "Hints That Step Aside",
    description:
      "Command buttons whose keycaps hide on a touch screen or in a narrow container, while each keeps its name, its action and its aria-keyshortcuts.",
    categories: ["kbd-examples"],
    deps: ["kbd", "button"],
  }),
];
