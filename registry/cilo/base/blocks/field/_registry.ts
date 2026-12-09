import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const FIELD_BLOCKS = [
  block("b-field-1", {
    title: "Field Demo",
    description:
      "A payment form showing the whole anatomy: fieldsets with legends and descriptions, a row of fields, a separator, a checkbox and a textarea.",
    categories: ["field-examples"],
    deps: ["field", "checkbox", "input", "select", "textarea", "button"],
    shadcnExample: "FieldDemo",
  }),
  block("b-field-2", {
    title: "Input Field",
    description:
      "Labeled inputs with a description after the control and one before it.",
    categories: ["field-examples"],
    deps: ["field", "input"],
    shadcnExample: "FieldInput",
  }),
  block("b-field-3", {
    title: "Textarea Field",
    description:
      "A Feedback textarea, four rows tall with a placeholder, in a fieldset. The label sits above it and a description under the control asks for thoughts about the service.",
    categories: ["field-examples"],
    deps: ["field", "textarea"],
    shadcnExample: "FieldTextarea",
  }),
  block("b-field-4", {
    title: "Select Field",
    description: "A Select named by its FieldLabel, with a description.",
    categories: ["field-examples"],
    deps: ["field", "select"],
    shadcnExample: "FieldSelect",
  }),
  block("b-field-5", {
    title: "Slider Field",
    description:
      "A range Slider under a FieldTitle whose description reads the chosen range back.",
    categories: ["field-examples"],
    deps: ["field", "slider"],
    shadcnExample: "FieldSlider",
  }),
  block("b-field-6", {
    title: "Fieldset",
    description:
      "An address fieldset: a legend and description over a group of fields, two on one row.",
    categories: ["field-examples"],
    deps: ["field", "input"],
    shadcnExample: "FieldFieldset",
  }),
  block("b-field-7", {
    title: "Checkbox Field",
    description:
      "Checkbox rows under a label-sized legend, then a checkbox beside a label and description.",
    categories: ["field-examples"],
    deps: ["field", "checkbox"],
    shadcnExample: "FieldCheckbox",
  }),
  block("b-field-8", {
    title: "Radio Field",
    description:
      "A radio group under a legend, each option a horizontal field.",
    categories: ["field-examples"],
    deps: ["field", "radio-group"],
    shadcnExample: "FieldRadio",
  }),
  block("b-field-9", {
    title: "Switch Field",
    description: "A horizontal field: the label, then its Switch.",
    categories: ["field-examples"],
    deps: ["field", "switch"],
    shadcnExample: "FieldSwitch",
  }),
  block("b-field-10", {
    title: "Choice Card",
    description:
      "FieldLabels wrapping horizontal Fields as radio choice cards with a title and description.",
    categories: ["field-examples"],
    deps: ["field", "radio-group"],
    shadcnExample: "FieldChoiceCard",
  }),
  block("b-field-11", {
    title: "Field Group",
    description: "Two sets of checkbox rows split by a FieldSeparator.",
    categories: ["field-examples"],
    deps: ["field", "checkbox"],
    shadcnExample: "FieldGroupExample",
  }),
  block("b-field-12", {
    title: "Responsive Field",
    description:
      "orientation responsive: label and description stack over the input when narrow and sit beside it when wide.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
    shadcnExample: "FieldResponsive",
  }),
  block("b-field-13", {
    title: "Field Validation",
    description:
      "An invalid field: data-invalid tints the label, aria-invalid the input, and FieldError lists a validator's errors without the repeated one.",
    categories: ["field-examples"],
    deps: ["field", "input"],
  }),
  block("b-field-14", {
    title: "Disabled Field",
    description:
      "A disabled field: data-disabled dims the label beside the disabled input, and the linked description says why it is locked.",
    categories: ["field-examples"],
    deps: ["field", "input"],
  }),
  block("b-field-15", {
    title: "Labeled Field Separator",
    description:
      "A FieldSeparator with text between a sign-in button and an email field: the text sits between two rule segments.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
  block("b-field-16", {
    title: "Email List Field",
    description:
      "A textarea of email addresses whose FieldDescription sets the parsed ones beside the open seats; past the limit the Field turns invalid and a FieldError says how many to remove.",
    categories: ["field-examples"],
    deps: ["field", "textarea"],
  }),
  block("b-field-17", {
    title: "Folded Error Field",
    description:
      "A form whose optional section is folded under a trigger that summarizes it; submitting with an invalid value inside opens the section, marks the field invalid and moves focus there.",
    categories: ["field-examples"],
    deps: ["field", "input", "button", "collapsible"],
  }),
  block("b-field-18", {
    title: "Repeatable Field Rows",
    description:
      "Order alert recipients as repeatable email rows, up to five: Add appends and focuses a row, Remove focuses the row that takes its place, and a status announces each change.",
    categories: ["field-examples"],
    deps: ["field", "input-group", "button"],
  }),
  block("b-field-19", {
    title: "Lookup Field",
    description:
      "An order-number field whose description names the order the typed number matches, so the right record is confirmed before submitting; a miss is an error only on submit.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
  block("b-field-20", {
    title: "Validation Timing Form",
    description:
      "A discount form whose errors keep separate timing: a taken code errs as typed, a missing or malformed value waits for the first submit, then every error follows the input.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
  block("b-field-21", {
    title: "Save with Newer Edits",
    description:
      "A profile form that saves a snapshot while its fields stay editable: a field edited meanwhile says Not saved yet, and a failed save keeps every value and turns Save into Retry save.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
  block("b-field-22", {
    title: "Group Range Error",
    description:
      "A Min and Max price fieldset whose range error belongs to the pair, under the legend and linked to the fieldset, while each input keeps its own errors.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
  block("b-field-23", {
    title: "Revert to Saved",
    description:
      "A settings form whose edited fields name their saved value; Revert to saved puts the saved values back, announces how many fields it reverted and moves focus to Undo, which brings the draft back.",
    categories: ["field-examples"],
    deps: ["field", "input", "button"],
  }),
];
