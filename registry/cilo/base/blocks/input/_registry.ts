import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const INPUT_BLOCKS = [
  block("b-input-1", {
    title: "Input Demo",
    description:
      "An API key input of type password in a field, with a label above it and a description below saying the key is encrypted and stored securely.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputDemo",
  }),
  block("b-input-2", {
    title: "Basic Input",
    description:
      'The input on its own: one text input with an "Enter text" placeholder and no label, field or description around it, the plainest example in the family.',
    categories: ["input-examples"],
    deps: ["input"],
    shadcnExample: "InputBasic",
  }),
  block("b-input-3", {
    title: "Input Field",
    description: "A labeled username input with a description under it.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputField",
  }),
  block("b-input-4", {
    title: "Input Field Group",
    description:
      "Name and email inputs stacked in a FieldGroup above Reset and Submit.",
    categories: ["input-examples"],
    deps: ["input", "field", "button"],
    shadcnExample: "InputFieldgroup",
  }),
  block("b-input-5", {
    title: "Disabled Input",
    description: "A disabled input in a field marked data-disabled.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputDisabled",
  }),
  block("b-input-6", {
    title: "Invalid Input",
    description:
      "aria-invalid on the input and data-invalid on its field show the error state.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputInvalid",
  }),
  block("b-input-7", {
    title: "File Input",
    description: "A native file picker styled by the input.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputFile",
  }),
  block("b-input-8", {
    title: "Inline Input",
    description: "A search input and its button on one horizontal field row.",
    categories: ["input-examples"],
    deps: ["input", "field", "button"],
    shadcnExample: "InputInline",
  }),
  block("b-input-9", {
    title: "Input Grid",
    description:
      "First and last name side by side in a two-column field group.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputGrid",
  }),
  block("b-input-10", {
    title: "Required Input",
    description: "A required input whose label draws an asterisk.",
    categories: ["input-examples"],
    deps: ["input", "field"],
    shadcnExample: "InputRequired",
  }),
  block("b-input-11", {
    title: "Input with Badge",
    description: "A label carrying a Badge at its far end.",
    categories: ["input-examples"],
    deps: ["input", "field", "badge"],
    shadcnExample: "InputBadge",
  }),
  block("b-input-12", {
    title: "Input Group",
    description:
      "A URL input with an https:// prefix and an info icon inside the group.",
    categories: ["input-examples"],
    deps: ["field", "input-group"],
    shadcnExample: "InputInputGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-13", {
    title: "Input in Button Group",
    description: "A search input joined to a button in one ButtonGroup.",
    categories: ["input-examples"],
    deps: ["input", "field", "button-group", "button"],
    shadcnExample: "InputButtonGroup",
  }),
  block("b-input-14", {
    title: "Input Form",
    description:
      "A form of typed inputs, a country Select beside the phone, and Cancel / Submit.",
    categories: ["input-examples"],
    deps: ["input", "field", "select", "button"],
    shadcnExample: "InputForm",
  }),
  block("b-input-15", {
    title: "Input with Select",
    description:
      "A labeled amount field with a decimal keyboard beside a currency Select of the same height and radius.",
    categories: ["input-examples"],
    deps: ["input", "select", "field"],
  }),
  block("b-input-16", {
    title: "Inline Rename Input",
    description:
      "An inline rename input: a name shown as a ghost button with a pencil turns into a selected input; Enter or blur keeps the new name, Escape or a blank keeps the old.",
    categories: ["input-examples"],
    deps: ["input", "button"],
  }),
  block("b-input-17", {
    title: "Cleaning Input",
    description:
      "A discount-code input that cleans as you type, uppercasing and dropping anything but letters and digits while keeping the caret, and cleans IME text once composed.",
    categories: ["input-examples"],
    deps: ["input", "field"],
  }),
  block("b-input-18", {
    title: "Read-Only Input",
    description:
      "A workspace ID that can be focused, selected and copied but not changed, with a description saying why and where it can be.",
    categories: ["input-examples"],
    deps: ["input", "field"],
  }),
];
