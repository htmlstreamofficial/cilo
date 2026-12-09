import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const INPUT_GROUP_BLOCKS = [
  block("b-input-group-1", {
    title: "Input Group Demo",
    description:
      "A search field with a leading icon and a trailing results count.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
    shadcnExample: "InputGroupDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-2", {
    title: "Inline Start Addon",
    description:
      "A labeled search input with a search icon addon at its inline start and a description line under the field.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
    shadcnExample: "InputGroupInlineStart",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-3", {
    title: "Inline End Addon",
    description:
      "A labeled password input with an eye-off icon addon at its inline end and a description line under it; the icon is decoration, not a show/hide toggle.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
    shadcnExample: "InputGroupInlineEnd",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-4", {
    title: "Block Start Addon",
    description:
      "Addons aligned above the control as a header: a labeled name input headed by Full Name text, and a code textarea whose header holds a file icon, script.js and a Copy icon button.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
    shadcnExample: "InputGroupBlockStart",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-5", {
    title: "Block End Addon",
    description:
      "Addons aligned below the control as a footer: an amount input with a USD text footer, and a comment textarea whose footer holds a 0/280 count and a Post button.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
    shadcnExample: "InputGroupBlockEnd",
  }),
  block("b-input-group-6", {
    title: "Input Group Icon",
    description: "Icons as addons on either side of the input.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
    shadcnExample: "InputGroupIcon",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-7", {
    title: "Input Group Text",
    description: "Text addons around the value: currency, scheme and domain.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
    shadcnExample: "InputGroupTextExample",
  }),
  block("b-input-group-8", {
    title: "Input Group Button",
    description:
      "Buttons inside input groups: a Copy icon button on a read-only URL, an info popover and a star toggle on an address field, and a Search button on a search field.",
    categories: ["input-group-examples"],
    deps: ["input-group", "popover"],
    shadcnExample: "InputGroupButtonExample",
    shadcnAdapted:
      "local state for the clipboard hook; the button is the popover trigger",
  }),
  block("b-input-group-9", {
    title: "Input Group Kbd",
    description:
      "A search input with a leading search icon and a ⌘K keyboard shortcut hint in its end addon.",
    categories: ["input-group-examples"],
    deps: ["input-group", "kbd"],
    shadcnExample: "InputGroupKbd",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-10", {
    title: "Input Group Dropdown",
    description:
      "Input groups with dropdown menus opened from end-addon buttons: a file name input whose More button offers file actions, and a search input whose Search In... button picks the scope.",
    categories: ["input-group-examples"],
    deps: ["input-group", "dropdown-menu"],
    shadcnExample: "InputGroupDropdown",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-11", {
    title: "Input Group Spinner",
    description:
      "Loading states inside input groups: a Spinner addon at the start or the end of the input, alone or with Saving... or Please wait... text.",
    categories: ["input-group-examples"],
    deps: ["input-group", "spinner"],
    shadcnExample: "InputGroupSpinner",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-12", {
    title: "Input Group Textarea",
    description:
      "A textarea framed by a header and footer of addons: file name, reload, copy, cursor position and run.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
    shadcnExample: "InputGroupTextareaExample",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-group-13", {
    title: "Input Group Custom",
    description:
      "An input group with a custom control: an auto-resizing textarea marked as the group's control so it shares its focus ring, with a Submit button in the footer addon.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
    npm: ["react-textarea-autosize"],
    shadcnExample: "InputGroupCustom",
  }),
  block("b-input-group-14", {
    title: "Input Group with Tooltip",
    description:
      "A labeled API key field whose addon icon button is a Tooltip trigger with its own accessible name.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field", "tooltip"],
  }),
  block("b-input-group-15", {
    title: "Input Group with Popover",
    description:
      "A labeled address field whose start-addon icon button is the Popover trigger explaining the connection, beside an https:// text addon.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field", "popover"],
  }),
  block("b-input-group-16", {
    title: "Input Group States",
    description:
      "Default, disabled (the group and its addon dim) and invalid (destructive border and ring) groups.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
  }),
  block("b-input-group-17", {
    title: "Input Group in Button Group",
    description:
      "A labeled domain field: an input group joined with https:// and .com text members in one ButtonGroup shape.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field", "button-group"],
  }),
  block("b-input-group-18", {
    title: "Input Group with Label",
    description: "A visible Label inside the start addon that names the input.",
    categories: ["input-group-examples"],
    deps: ["input-group", "label"],
  }),
  block("b-input-group-19", {
    title: "Composer with Stop",
    description:
      "A composer whose end button is Send while idle and Stop while a run is going; Stop, or the run ending while Stop is focused, hands focus back to the draft.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
  }),
  block("b-input-group-20", {
    title: "Generate Code Input Group",
    description:
      "A discount code field that uppercases as it is typed without moving the caret, with a Generate button at its end that fills in an easy-to-say code, announces it, and leaves the field editable.",
    categories: ["input-group-examples"],
    deps: ["input-group", "label"],
  }),
  block("b-input-group-21", {
    title: "Count Difference Input Group",
    description:
      "Stock count fields showing the difference from the expected figure inside the field as it is typed (−3, +2, Matches), with a live line counting the lines that differ.",
    categories: ["input-group-examples"],
    deps: ["input-group", "utils", "label"],
  }),
  block("b-input-group-22", {
    title: "Scope Chip Input Group",
    description:
      "A question box with a chip naming what the question is about; the chip's × widens the scope one step (a day, its week, the whole range) instead of clearing it.",
    categories: ["input-group-examples"],
    deps: ["input-group", "badge"],
  }),
  block("b-input-group-23", {
    title: "Card Number Input Group",
    description:
      "A card number input that groups itself as typed or pasted (4-4-4-4, American Express 4-6-5), keeps the caret in place and names the detected brand in the end addon.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
  }),
  block("b-input-group-24", {
    title: "Suggested Draft Composer",
    description:
      "A reply box that opens holding a suggested reply and the fact it rests on; once the text differs the header reads Your edit and offers Use suggestion, keeping the edit behind Use your edit.",
    categories: ["input-group-examples"],
    deps: ["input-group"],
  }),
  block("b-input-group-25", {
    title: "Search with Clear",
    description:
      "A labeled search field that searches on submit, with a named Clear button that empties the draft without submitting and keeps focus in the field.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
  }),
  block("b-input-group-26", {
    title: "Character Count Footer",
    description:
      "A bio textarea whose footer counts characters as people see them; going over keeps the text, says how far over and holds Post.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field", "utils"],
  }),
  block("b-input-group-27", {
    title: "Scheme Prefix Paste",
    description:
      "A website field behind a fixed https:// addon: a pasted full address loses its own scheme, the description says what was removed and shows the full address.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field"],
  }),
  block("b-input-group-28", {
    title: "Inline Save Field",
    description:
      "An inline save field: a name input whose end addon offers Save once the text differs, with a spinner while saving, Retry on failure and Escape to restore.",
    categories: ["input-group-examples"],
    deps: ["input-group", "field", "spinner", "utils"],
  }),
];
