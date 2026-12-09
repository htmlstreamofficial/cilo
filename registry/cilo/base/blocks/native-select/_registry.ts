import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const NATIVE_SELECT_BLOCKS = [
  block("b-native-select-1", {
    title: "Native Select Demo",
    description:
      'The basic native select: a status picker whose empty-value "Select status" option serves as the prompt, followed by Todo, In Progress, Done and Cancelled.',
    categories: ["native-select-examples"],
    deps: ["native-select"],
    shadcnExample: "NativeSelectDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-native-select-2", {
    title: "Native Select Groups",
    description:
      'A native select of job roles grouped under Engineering, Sales and Operations optgroup headings, with an empty-value "Select department" prompt first.',
    categories: ["native-select-examples"],
    deps: ["native-select"],
    shadcnExample: "NativeSelectGroups",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-native-select-3", {
    title: "Disabled Native Select",
    description:
      'A native select with the disabled attribute: the whole control is dimmed and cannot be opened or focused. Its prompt option reads "Disabled" over a short fruit list.',
    categories: ["native-select-examples"],
    deps: ["native-select"],
    shadcnExample: "NativeSelectDisabled",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-native-select-4", {
    title: "Invalid Native Select",
    description:
      "The error state of a native select: aria-invalid on the bare control switches it to the style's destructive invalid look. There is no label, field or error message around it.",
    categories: ["native-select-examples"],
    deps: ["native-select"],
    shadcnExample: "NativeSelectInvalid",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-native-select-5", {
    title: "Native Select Sizes",
    description: "The sm and default native select sizes.",
    categories: ["native-select-examples"],
    deps: ["native-select"],
    shadcnExample: "NativeSelectSizes",
    shadcnAdapted: "aria-labels added",
  }),
  block("b-native-select-6", {
    title: "Native Select with Field",
    description: "A native select named by its FieldLabel, with a description.",
    categories: ["native-select-examples"],
    deps: ["native-select", "field"],
    shadcnExample: "NativeSelectWithField",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-native-select-7", {
    title: "Required Native Select",
    description:
      "A required native select whose prompt is a disabled option; Continue with no answer marks the field invalid, links a FieldError and focuses the select.",
    categories: ["native-select-examples"],
    deps: ["native-select", "field", "button"],
  }),
  block("b-native-select-8", {
    title: "Retired Saved Answer",
    description:
      "A saved plan that is no longer offered stays selected as a disabled option, with a note that the workspace keeps it until another plan is chosen; an unavailable option says why in its label.",
    categories: ["native-select-examples"],
    deps: ["native-select", "field"],
  }),
  block("b-native-select-9", {
    title: "Schedule Sentence",
    description:
      "Every [weekday] at [time]: two labeled native selects, times in 30-minute steps, and a summary line that follows the answer.",
    categories: ["native-select-examples"],
    deps: ["native-select", "field"],
  }),
  block("b-native-select-10", {
    title: "Dependent Native Select",
    description:
      "A region list that depends on the provider: a region the new provider offers is kept, one it doesn't returns to unanswered with a note naming it; Region is disabled until a provider is chosen.",
    categories: ["native-select-examples"],
    deps: ["native-select", "field"],
  }),
];
