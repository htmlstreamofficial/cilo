import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const CHECKBOX_BLOCKS = [
  block("b-checkbox-1", {
    title: "Checkbox Demo",
    description:
      "Four checkboxes in fields: a plain label, a label with description, a disabled one and a whole-option FieldLabel with a title.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field", "label"],
    shadcnExample: "CheckboxDemo",
  }),
  block("b-checkbox-2", {
    title: "Invalid Checkbox",
    description:
      "aria-invalid on the box and data-invalid on its field show the error state.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    shadcnExample: "CheckboxInvalid",
  }),
  block("b-checkbox-3", {
    title: "Basic Checkbox",
    description:
      "A single unchecked 'Accept terms and conditions' checkbox with its FieldLabel beside it in a horizontal field. It is the plain starting point, with no description, error or disabled state.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    shadcnExample: "CheckboxBasic",
  }),
  block("b-checkbox-4", {
    title: "Checkbox with Description",
    description: "A checked box with a label and a FieldDescription under it.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    shadcnExample: "CheckboxDescription",
  }),
  block("b-checkbox-5", {
    title: "Disabled Checkbox",
    description:
      "An 'Enable notifications' checkbox that cannot be changed. The box is disabled and its horizontal field is marked data-disabled, so the label dims along with the box.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    shadcnExample: "CheckboxDisabled",
  }),
  block("b-checkbox-6", {
    title: "Checkbox Group",
    description:
      "A FieldSet with a legend and description over four labeled checkboxes.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    shadcnExample: "CheckboxGroup",
  }),
  block("b-checkbox-7", {
    title: "Checkbox in Table",
    description:
      "A select-all box in the header and one per row, the selected rows marked.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "table"],
    shadcnExample: "CheckboxInTable",
  }),
  block("b-checkbox-8", {
    title: "Parent Checkbox",
    description:
      "Base UI's parent checkbox over a CheckboxGroup, reading checked, mixed or unchecked from the group, with a count beside it since the stock box draws a check for mixed.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
    npm: ["@base-ui/react"],
  }),
  block("b-checkbox-9", {
    title: "Weekday Checkbox Group",
    description:
      "A weekday checkbox group (Mon to Sun) picking the days a stock count repeats, with its one-day minimum stated up front and an error when every day is cleared.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
  }),
  block("b-checkbox-10", {
    title: "Checkbox Group with Show More",
    description:
      "A brand filter of twelve options with product counts that shows five and a Show 7 more button; brands checked while folded stay checked and the button counts them.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field", "collapsible", "button"],
  }),
  block("b-checkbox-11", {
    title: "Choice Limit Checkbox Group",
    description:
      "Pick up to 3 topics, stated up front with a live 'N of 3 chosen'; at the limit the unchecked topics lock with the reason under the group, while checked ones stay clickable to swap a choice.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
  }),
  block("b-checkbox-12", {
    title: "None of These Checkbox Group",
    description:
      "A dietary question with an explicit 'None of these' answer: it clears the other needs, any need clears it, and a status line states the answer and what was cleared.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
  }),
  block("b-checkbox-13", {
    title: "Parent with a Locked Member",
    description:
      "Role permissions under a parent checkbox for the editable ones only, with a required permission kept checked and locked with its reason.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
  }),
  block("b-checkbox-14", {
    title: "Agreement Checkbox with Separate Link",
    description:
      "A required terms agreement whose Terms of Service link sits outside the label, so reading them never ticks the box; Continue on an unticked box shows the box's own error and moves focus to it.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field", "button"],
  }),
  block("b-checkbox-15", {
    title: "Checkbox Rows in a Frame",
    description:
      "A short task list as checkbox rows in one bordered frame with dividers, each label filling the rest of its row so the whole row toggles, and a count of what is done under the frame.",
    categories: ["checkbox-examples"],
    deps: ["checkbox", "field"],
  }),
];
