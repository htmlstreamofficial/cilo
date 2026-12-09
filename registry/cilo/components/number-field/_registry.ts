import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The number field's core, one item: the stepper column lives in it, so it has no parts yet.
export const NUMBER_FIELD_COMPONENT = [
  component("number-field", {
    title: "Number Field",
    description:
      "The number field component's core: a numeric field on Base UI's NumberField and the stock InputGroup, with decrement and increment buttons inline or stacked and locale-formatted values.",
    files: ["number-field.tsx"],
    deps: ["input-group", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
];
