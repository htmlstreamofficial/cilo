import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const STEPPER_BLOCKS = [
  block("b-stepper-1", {
    title: "Checkout Stepper",
    description:
      "A three-step checkout stepper (Shipping, Payment, Review) in linear order: locked steps say what to finish first, Finish places the order, Start over clears it.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "use-mobile"],
  }),
  block("b-stepper-2", {
    title: "Vertical Stepper",
    description:
      "A vertical stepper for an account setup in three steps with a description under each, beside the panel from md up and above it on narrow screens; Next completes a step, Back returns.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button"],
  }),
  block("b-stepper-3", {
    title: "Optional Step Stepper",
    description:
      "An onboarding stepper in three steps whose Photo step is optional: Skip, offered only there, marks it skipped and unlocks Team; the list turns vertical below md.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "use-mobile"],
  }),
  block("b-stepper-4", {
    title: "Free Order Stepper",
    description:
      "A stepper with navigation set to any, so its sections open in any order, each panel marking its step complete or incomplete; there is no Back or Next.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "use-mobile"],
  }),
  block("b-stepper-5", {
    title: "Order Progress Stepper",
    description:
      "A report-only order tracker on the stepper component: four stages, each with its date, and no buttons or panels; horizontal on wide screens, vertical below md.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "use-mobile"],
  }),
  block("b-stepper-6", {
    title: "Validated Stepper",
    description:
      "A three-step form (Account, Company, Billing) whose Next checks the step's required field, turning it Needs attention with a focused error while empty; Back keeps what was typed.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "field", "input", "use-mobile"],
  }),
  block("b-stepper-7", {
    title: "Compact Stepper",
    description:
      "A four-step checkout stepper that fits a phone: below md its step list sits in a disclosure naming the current step (Step 2 of 4), from md up a horizontal stepper.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "@cilo/stepper-overview", "button", "use-mobile"],
  }),
  block("b-stepper-8", {
    title: "Linked Stepper",
    description:
      "A linear stepper whose reachable steps are links tied to the URL hash, so the browser's Back and Forward follow the steps; a locked step falls back to the current one.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "use-mobile"],
  }),
  block("b-stepper-9", {
    title: "Labels Below Stepper",
    description:
      'A report-only course progress tracker on the stepper component with navigation="none": four modules in equal columns with title and description below each marker, stacking below md.',
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "use-mobile"],
  }),
  block("b-stepper-10", {
    title: "Refund Status Stepper",
    description:
      "A report-only refund status tracker on the stepper component: three vertical stages with a sentence of detail each beside soft markers, and no stage to click.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper"],
  }),
  block("b-stepper-11", {
    title: "Centered Stepper",
    description:
      "A centred, report-only stepper on the stepper component for a payout account's verification: Submitted, In review and Verified under soft markers, with a note on when the person hears back.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper"],
  }),
  block("b-stepper-12", {
    title: "Avatar and Icon Stepper",
    description:
      "A report-only release tracker on the stepper component whose markers show who and what instead of numbers: avatars for the requester and reviewer, icons for the merge and the release.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "avatar", "use-mobile"],
  }),
  block("b-stepper-13", {
    title: "Async Check Stepper",
    description:
      "A three-step custom domain stepper whose DNS step runs an asynchronous check: a Spinner while it runs, Needs attention when the record is missing or the lookup fails, done when found.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "spinner", "use-mobile"],
  }),
  block("b-stepper-14", {
    title: "Gated Finish Stepper",
    description:
      "A stepper for opening an online store whose sections are confirmed in any order, with Open store unavailable, its reason naming the sections left, until all are confirmed.",
    categories: ["stepper-examples"],
    deps: ["@cilo/stepper", "button", "use-mobile"],
  }),
];
