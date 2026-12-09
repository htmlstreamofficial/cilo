import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const ALERT_BLOCKS = [
  block("b-alert-1", {
    title: "Alert Demo",
    description:
      "shadcn's alert demo: a payment-successful and a new-feature alert, each with an icon, title and description.",
    categories: ["alert-examples"],
    deps: ["alert"],
    shadcnExample: "AlertDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-2", {
    title: "Basic Alert",
    description:
      "shadcn's Basic example: one default alert confirming a saved profile, with a check icon, the title Account updated successfully and a short description.",
    categories: ["alert-examples"],
    deps: ["alert"],
    shadcnExample: "AlertBasic",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-3", {
    title: "Destructive Alert",
    description:
      "shadcn's Destructive example: the destructive variant for a failed payment.",
    categories: ["alert-examples"],
    deps: ["alert"],
    shadcnExample: "AlertDestructive",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-4", {
    title: "Alert with Action",
    description:
      "shadcn's Action example: AlertAction holding a small Enable button beside the text.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
    shadcnExample: "AlertActionExample",
  }),
  block("b-alert-5", {
    title: "Custom Color Alert",
    description:
      "shadcn's Custom Colors example (a subscription about to expire), colored with the warning status token the block declares instead of raw palette classes.",
    categories: ["alert-examples"],
    deps: ["alert"],
    cssVars: STATUS_CSS_VARS,
    shadcnExample: "AlertColors",
    shadcnAdapted: "warning status token instead of amber classes",
  }),
  block("b-alert-6", {
    title: "Alert Content Shapes",
    description:
      "Alerts with a title only, a title and description, and a description only.",
    categories: ["alert-examples"],
    deps: ["alert"],
  }),
  block("b-alert-7", {
    title: "Alert Explaining Disabled Controls",
    description:
      "An alert giving the reason controls are off; each disabled control names the alert as its description.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
  }),
  block("b-alert-8", {
    title: "Consequence Alert",
    description:
      "An alert that appears once usage passes a threshold and says what happens next, warning at 85% and destructive at 90%, placed so it never moves the controls.",
    categories: ["alert-examples"],
    deps: ["alert", "button", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-alert-9", {
    title: "Retry Alert",
    description:
      "A retry alert for a failed save that names what failed and retries that same save, says when it is still failing, and gives way to the outcome on success.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-alert-10", {
    title: "Dismissible Callout",
    description:
      "An optional tip shown as a note, not an alert, with a Dismiss tip button; hiding it says for how long and leaves Show tip, and focus moves to whichever control survives.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
  }),
  block("b-alert-11", {
    title: "Stacking Actions Alert",
    description:
      "A warning with two actions after its text, a command and a link, beside the text while there is room and under it when there isn't, so wrapped text is never covered.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-alert-12", {
    title: "Session Expiry Alert",
    description:
      "The urgent case: a session about to end counts down visibly but is announced only on arrival, at the last minute and at the end; Stay signed in replaces it with the new end time.",
    categories: ["alert-examples"],
    deps: ["alert", "button"],
    cssVars: STATUS_CSS_VARS,
  }),
];
