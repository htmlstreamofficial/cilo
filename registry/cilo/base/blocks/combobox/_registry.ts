import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const COMBOBOX_BLOCKS = [
  block("b-combobox-1", {
    title: "Basic Combobox",
    description:
      "A searchable list of frameworks: the input filters, an empty state answers no match.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxBasic",
  }),
  block("b-combobox-2", {
    title: "Multiple Combobox",
    description:
      "Several values as chips inside the input, the list anchored to the chips.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxMultiple",
  }),
  block("b-combobox-3", {
    title: "Combobox with Clear",
    description: "showClear adds a button that empties the chosen value.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxWithClear",
  }),
  block("b-combobox-4", {
    title: "Combobox with Groups",
    description:
      "Timezones grouped under labels with a separator between groups.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxWithGroupsAndSeparator",
  }),
  block("b-combobox-5", {
    title: "Combobox with Custom Items",
    description:
      "Each country item is an Item with its continent and code as a description.",
    categories: ["combobox-examples"],
    deps: ["combobox", "item"],
    shadcnExample: "ComboboxWithCustomItems",
  }),
  block("b-combobox-6", {
    title: "Invalid Combobox",
    description: "aria-invalid on the input shows the error state.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxInvalid",
  }),
  block("b-combobox-7", {
    title: "Disabled Combobox",
    description: "A disabled input that cannot open the list.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxDisabled",
  }),
  block("b-combobox-8", {
    title: "Combobox Auto Highlight",
    description:
      "autoHighlight marks the first match as the user types, so Enter picks it.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxAutoHighlight",
  }),
  block("b-combobox-9", {
    title: "Combobox Popup",
    description:
      "A button trigger shows the value; the search input lives inside the popup.",
    categories: ["combobox-examples"],
    deps: ["combobox", "button"],
    shadcnExample: "ComboboxPopup",
  }),
  block("b-combobox-10", {
    title: "Combobox with Input Group",
    description:
      "A globe addon inside the input and grouped timezones in the list.",
    categories: ["combobox-examples"],
    deps: ["combobox", "input-group"],
    shadcnExample: "ComboxboxInputGroup",
  }),
  block("b-combobox-11", {
    title: "Combobox with a Large List",
    description: "A combobox searching a list of 100 options.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
    shadcnExample: "ComboboxLargeList",
    shadcnAdapted: "items generated in a constant",
  }),
  block("b-combobox-12", {
    title: "Combobox with Other Inputs",
    description:
      "A combobox in one column with a select, a button, an input and an input group of the same size.",
    categories: ["combobox-examples"],
    deps: ["combobox", "select", "button", "input", "input-group"],
    shadcnExample: "ComboboxWithOtherInputs",
    shadcnAdapted:
      "a div in place of the Example wrapper, select items keyed by label",
  }),
  block("b-combobox-13", {
    title: "Combobox Popup Sides",
    description:
      "Comboboxes opening their popup on each side, logical sides included.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
  }),
  block("b-combobox-14", {
    title: "Combobox with Disabled Items",
    description:
      "A labeled combobox with options that are shown but cannot be picked, each saying why.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-15", {
    title: "Combobox in a Form",
    description:
      "A required combobox submitting the picked option with the form it sits in; typed text that is not an option neither submits nor meets required.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field", "button"],
  }),
  block("b-combobox-16", {
    title: "Disabled Multiple Combobox",
    description:
      "A labeled multi-select combobox disabled as a whole: its two preset framework chips, their remove buttons and the input are all inert, so nothing can be searched, added or removed.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-17", {
    title: "Invalid Multiple Combobox",
    description:
      "A required multi-select combobox inside a Field: invalid, with its error, only while no framework is picked.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-18", {
    title: "Multiple Combobox Without Remove",
    description:
      "A labeled multi-select combobox whose chips hide their remove button (showRemove={false}). Frameworks are still picked from the list, and Backspace in the input removes the last chosen one.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-19", {
    title: "Combobox in Dialog",
    description:
      "A combobox inside a dialog, its popup layered above it; the pick is a draft that Confirm applies to the value shown outside and Cancel or Escape drops.",
    categories: ["combobox-examples"],
    deps: ["combobox", "dialog", "button"],
  }),
  block("b-combobox-20", {
    title: "Mention Combobox",
    description:
      "An @-mention picker in one text field: the popup opens only while the caret is in an @word, filters on that word, and a pick replaces just the word.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
  }),
  block("b-combobox-21", {
    title: "Creatable Combobox",
    description:
      "A single-value combobox whose last row offers Create “<query>” when the typed text matches no option exactly; picking it adds the value to the list, selects it and says so.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-22", {
    title: "Assignee Combobox",
    description:
      "An assignee combobox whose button trigger shows the task's assignees as a stack of faces; several people can be picked, and No assignee is exclusive of them.",
    categories: ["combobox-examples"],
    deps: ["combobox", "avatar", "field", "button"],
  }),
  block("b-combobox-23", {
    title: "Async Search Combobox",
    description:
      "A combobox whose people come from a request per query, with searching, failed with Retry and no match as separate states, and a response for an older query dropped.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field", "button"],
  }),
  block("b-combobox-24", {
    title: "Multiple Combobox with Clear All",
    description:
      "A multi-select combobox where the ✕ in the field clears only the typed search and a separate Clear all empties the chosen labels, focus staying in the input.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field", "button"],
  }),
  block("b-combobox-25", {
    title: "Combobox with Apply",
    description:
      "A button opens a searchable checklist whose checks are a draft: Apply sets the trigger's statuses, Cancel or Escape drops the draft and reopening starts from what was applied.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field", "button"],
  }),
  block("b-combobox-26", {
    title: "Read-Only Combobox",
    description:
      "A single and a multiple combobox in readOnly: values stay focusable and readable, but nothing can be searched, picked or removed.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-27", {
    title: "Combobox Matching Code or Name",
    description:
      "Currencies found by name, ISO code or symbol, ignoring case and accents, with the code and symbol shown in each row so every match is visible.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-28", {
    title: "Combobox with an Archived Value",
    description:
      "A saved warehouse that has since been archived stays the value and the description says so; its row is listed but can't be picked, and only a new pick replaces it.",
    categories: ["combobox-examples"],
    deps: ["combobox", "field"],
  }),
  block("b-combobox-29", {
    title: "Facet Filter Combobox",
    description:
      "Two toolbar facet filters, Status and Team, each a multi-select combobox with a search row and row counts, its trigger naming the one answer or counting several, with a Clear foot.",
    categories: ["combobox-examples"],
    deps: ["combobox", "button", "input-group", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-combobox-30", {
    title: "Creatable Tags Combobox",
    description:
      "A creatable tags combobox of skill chips: typing searches the skills, and a word no tag has puts Create “<word>” at the head of the list to add it.",
    categories: ["combobox-examples"],
    deps: ["combobox"],
  }),
];
