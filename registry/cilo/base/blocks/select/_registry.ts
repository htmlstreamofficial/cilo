import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SELECT_BLOCKS = [
  block("b-select-1", {
    title: "Select Demo",
    description: "A select of fruits under a group label.",
    categories: ["select-examples"],
    deps: ["select"],
    shadcnExample: "SelectDemo",
  }),
  block("b-select-2", {
    title: "Select Align Item",
    description:
      "A Switch toggles alignItemWithTrigger, so the popup either centers the chosen item over the trigger or drops below it.",
    categories: ["select-examples"],
    deps: ["select", "field", "switch"],
    shadcnExample: "SelectAlignItem",
  }),
  block("b-select-3", {
    title: "Grouped Select",
    description: "Options partitioned under group labels with a separator.",
    categories: ["select-examples"],
    deps: ["select"],
    shadcnExample: "SelectGroups",
  }),
  block("b-select-4", {
    title: "Scrollable Select",
    description:
      "A long grouped list of timezones that scrolls inside the popup.",
    categories: ["select-examples"],
    deps: ["select"],
    shadcnExample: "SelectScrollable",
  }),
  block("b-select-5", {
    title: "Disabled Select",
    description:
      "A fruit select disabled as a whole, so its trigger shows the placeholder and cannot be opened; in the list, the Grapes option is also marked disabled.",
    categories: ["select-examples"],
    deps: ["select"],
    shadcnExample: "SelectDisabled",
  }),
  block("b-select-6", {
    title: "Invalid Select",
    description:
      "A labeled Fruit select in its invalid state: data-invalid on the field and aria-invalid on the trigger draw the error styling, and an error message under it reads Please select a fruit.",
    categories: ["select-examples"],
    deps: ["select", "field"],
    shadcnExample: "SelectInvalid",
  }),
  block("b-select-7", {
    title: "Select with Icons",
    description: "A select rendering an icon alongside each option's label.",
    categories: ["select-examples"],
    deps: ["select"],
    npm: ["lucide-react"],
  }),
  block("b-select-8", {
    title: "Multi Select",
    description:
      "A select accepting multiple values, shown as a joined label list in list order that ends in an ellipsis when long.",
    categories: ["select-examples"],
    deps: ["select"],
  }),
  block("b-select-9", {
    title: "Multi Select with Counter",
    description:
      'A multi-select that switches to a "N selected" summary past a threshold, with a placeholder while nothing is chosen.',
    categories: ["select-examples"],
    deps: ["select"],
  }),
  block("b-select-10", {
    title: "Grouped Multi Select",
    description:
      "A multi-select with options grouped under labeled sections; the joined value keeps list order across groups.",
    categories: ["select-examples"],
    deps: ["select"],
  }),
  block("b-select-11", {
    title: "Select Sizes",
    description:
      "The same Sort question at the trigger's sm and default sizes, side by side.",
    categories: ["select-examples"],
    deps: ["select"],
  }),
  block("b-select-12", {
    title: "Controlled Select",
    description:
      "A select with a preselected value that can also be set programmatically.",
    categories: ["select-examples"],
    deps: ["select", "button"],
  }),
  block("b-select-13", {
    title: "Select with Hints",
    description:
      "Options with a muted hint folded into the trigger's label, and one that is disabled while an earlier choice rules it out, with a note under the field saying why and when the end moved.",
    categories: ["select-examples"],
    deps: ["select", "field"],
  }),
  block("b-select-14", {
    title: "Clearable Select",
    description:
      "An optional Priority with a separate Clear button beside the trigger, shown only while there is an answer; clearing brings back the placeholder and moves focus to the trigger.",
    categories: ["select-examples"],
    deps: ["select", "field", "button"],
  }),
  block("b-select-15", {
    title: "Read-Only Select",
    description:
      "A Billing currency locked after the first invoice: readOnly keeps it focusable and submitted and lets the list be browsed but not chosen from, with a description saying why.",
    categories: ["select-examples"],
    deps: ["select", "field"],
  }),
  block("b-select-16", {
    title: "Select with Descriptions",
    description:
      "Visibility options with a line under each name saying who can see it; the trigger shows only the name and typeahead matches the name alone.",
    categories: ["select-examples"],
    deps: ["select", "field"],
  }),
  block("b-select-17", {
    title: "Multi Select with a Limit",
    description:
      "Reviewers, up to 3, with a running count; at the limit the unchosen rows are disabled and the note says to uncheck one to pick someone else.",
    categories: ["select-examples"],
    deps: ["select", "field"],
  }),
  block("b-select-18", {
    title: "Select with Loaded Options",
    description:
      "Region options that load from the server: the saved region stays on the trigger while loading, the list says so, and a failed load offers Retry without touching the answer.",
    categories: ["select-examples"],
    deps: ["select", "field", "button"],
  }),
];
