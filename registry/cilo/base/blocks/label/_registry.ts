import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const LABEL_BLOCKS = [
  block("b-label-1", {
    title: "Label Demo",
    description:
      "A label bound to a checkbox by htmlFor, so the caption names the box and toggles it.",
    categories: ["label-examples"],
    deps: ["label", "checkbox"],
    shadcnExample: "LabelDemo",
  }),
  block("b-label-2", {
    title: "Label with Input",
    description:
      "A label above an input in a Field, bound by htmlFor so it names the input.",
    categories: ["label-examples"],
    deps: ["label", "field", "input"],
    shadcnExample: "LabelWithInput",
  }),
  block("b-label-3", {
    title: "Disabled Label",
    description:
      "A disabled input in a Field marked data-disabled; the plain Label keeps its full color, since only FieldLabel dims with the field.",
    categories: ["label-examples"],
    deps: ["label", "field", "input"],
    shadcnExample: "LabelDisabled",
  }),
  block("b-label-4", {
    title: "Label with Textarea",
    description:
      "A label above a textarea in a Field, bound by htmlFor so it names the textarea.",
    categories: ["label-examples"],
    deps: ["label", "field", "textarea"],
    shadcnExample: "LabelWithTextarea",
  }),
  block("b-label-5", {
    title: "Required and Optional Marks",
    description:
      "A key explains the asterisk; required inputs carry `required` while the mark stays aria-hidden, and the one optional field says (optional) in words.",
    categories: ["label-examples"],
    deps: ["label", "field", "input"],
  }),
  block("b-label-6", {
    title: "Wrapping Label",
    description:
      "Each Label wraps its Checkbox, so the pair is tied by nesting with no id and the whole row toggles the box.",
    categories: ["label-examples"],
    deps: ["label", "checkbox"],
  }),
  block("b-label-7", {
    title: "Long Label Beside Its Control",
    description:
      "A long setting name wraps beside its Switch instead of truncating, with the switch level with the first line.",
    categories: ["label-examples"],
    deps: ["label", "switch"],
  }),
];
