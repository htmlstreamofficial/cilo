import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The stepper's core and its parts, one item each: blocks build their Back, Next, Skip and
// Finish on useStepper, and a part depends on the core, never on another part.
export const STEPPER_COMPONENT = [
  component("stepper", {
    title: "Stepper",
    description:
      "The stepper component's core, a multi-step progress indicator and wizard navigation: compound parts for steps and panels, linear, any or report-only navigation, and the useStepper hook.",
    files: ["stepper.tsx"],
    deps: ["utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
  component("stepper-overview", {
    title: "Stepper Overview",
    description:
      "The stepper component's compact overview for narrow layouts: StepperOverview puts the stepper's one StepperList in a stock Collapsible whose trigger shows the current step and Step 2 of 5.",
    files: ["stepper-overview.tsx"],
    deps: ["@cilo/stepper", "button", "collapsible", "utils"],
  }),
];
