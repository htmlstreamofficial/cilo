import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SWITCH_BLOCKS = [
  block("b-switch-1", {
    title: "Switch Demo",
    description:
      "The basic switch: one unchecked switch with an Airplane Mode label after it, tied to the switch by htmlFor, with no field, description or other state.",
    categories: ["switch-examples"],
    deps: ["switch", "label"],
    shadcnExample: "SwitchDemo",
  }),
  block("b-switch-2", {
    title: "Switch with Description",
    description: "A label and description stacked beside the switch.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
    shadcnExample: "SwitchDescription",
  }),
  block("b-switch-3", {
    title: "Switch Choice Card",
    description:
      "A FieldLabel wraps a title, description and switch as a card.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
    shadcnExample: "SwitchChoiceCard",
  }),
  block("b-switch-4", {
    title: "Disabled Switch",
    description: "A disabled switch in a field marked data-disabled.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
    shadcnExample: "SwitchDisabled",
  }),
  block("b-switch-5", {
    title: "Invalid Switch",
    description: "aria-invalid on the switch and data-invalid on its field.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
    shadcnExample: "SwitchInvalid",
  }),
  block("b-switch-6", {
    title: "Switch Sizes",
    description: "The sm and default switch sizes.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
    shadcnExample: "SwitchSizes",
  }),
  block("b-switch-7", {
    title: "Scheduled Runs Switches",
    description:
      "A fieldset of scheduled runs, each with a switch whose description shows the next run or Paused.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
  }),
  block("b-switch-8", {
    title: "Saved Setting with Retry",
    description:
      "A saved setting with retry: each switch saves to a stand-in server, a failed save returns it to the confirmed value and says so, and Retry sends that value again.",
    categories: ["switch-examples"],
    deps: ["switch", "field", "button"],
  }),
  block("b-switch-9", {
    title: "Setting Value Still Loading",
    description:
      "Setting switches whose values are still loading: a Skeleton stands in until each value arrives, and a failed load shows Retry instead of a switch.",
    categories: ["switch-examples"],
    deps: ["switch", "field", "skeleton", "button"],
  }),
  block("b-switch-10", {
    title: "Locked Setting with Reason",
    description:
      "A disabled switch that stays on, its policy reason and next step in plain description text readable without focusing it, beside an available setting that is off.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
  }),
  block("b-switch-11", {
    title: "Master Switch with Kept Choices",
    description:
      "An Email notifications switch over three dependent switches: off, they are disabled but keep their values and the description says they come back when it is turned on again; the master is never mixed.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
  }),
  block("b-switch-12", {
    title: "Setting That Needs Permission",
    description:
      "A Desktop alerts switch that first asks a stand-in for the browser's permission: it stays off while it waits and after a refusal, which is explained, and turns on only once granted.",
    categories: ["switch-examples"],
    deps: ["switch", "field"],
  }),
];
