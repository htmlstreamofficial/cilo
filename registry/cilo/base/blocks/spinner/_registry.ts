import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SPINNER_BLOCKS = [
  block("b-spinner-1", {
    title: "Spinner Demo",
    description:
      "A spinner as a muted item's media beside the busy title and its amount.",
    categories: ["spinner-examples"],
    deps: ["spinner", "item"],
    shadcnExample: "SpinnerDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-2", {
    title: "Custom Spinner",
    description:
      "Another icon given the stock spinner's contract: role status, a spoken label and animate-spin.",
    categories: ["spinner-examples"],
    deps: ["utils"],
    shadcnExample: "SpinnerCustom",
    shadcnAdapted:
      "Spinner takes only className, which every icon library accepts",
  }),
  block("b-spinner-3", {
    title: "Spinner Size",
    description: "The spinner at several sizes through the size-* utility.",
    categories: ["spinner-examples"],
    deps: ["spinner"],
    shadcnExample: "SpinnerSize",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-4", {
    title: "Spinner in Button",
    description:
      "Three small disabled buttons (default, outline and secondary) stacked in a column, each with a spinner before its label: Loading..., Please wait and Processing.",
    categories: ["spinner-examples"],
    deps: ["spinner", "button"],
    shadcnExample: "SpinnerButton",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-5", {
    title: "Spinner in Badge",
    description: "A spinner at the start of each badge variant.",
    categories: ["spinner-examples"],
    deps: ["spinner", "badge"],
    shadcnExample: "SpinnerBadge",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-6", {
    title: "Spinner in Input Group",
    description:
      "A spinner in a disabled input's addon and beside a status word in a textarea's addon.",
    categories: ["spinner-examples"],
    deps: ["spinner", "input-group"],
    shadcnExample: "SpinnerInputGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-7", {
    title: "Spinner in Empty",
    description:
      "A spinner as an empty state's media while a request is processed, with a Cancel button.",
    categories: ["spinner-examples"],
    deps: ["spinner", "empty", "button"],
    shadcnExample: "SpinnerEmpty",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-spinner-8", {
    title: "Run Status Line",
    description:
      "A run status line: spinner, activity and elapsed time with a Stop that reads Stopping… and ignores repeat presses, then ends on Stopped after N s or Couldn't stop.",
    categories: ["spinner-examples"],
    deps: ["spinner", "button"],
  }),
  block("b-spinner-9", {
    title: "Delayed Spinner",
    description:
      "Refresh balance marks the value busy at once but shows the spinner only after 400 ms, so a fast answer never flashes one, and once shown keeps it 500 ms; a failure shows at once.",
    categories: ["spinner-examples"],
    deps: ["spinner", "button", "utils"],
  }),
  block("b-spinner-10", {
    title: "Quiet Motion Status",
    description:
      "A long background import beside a usable page with a Still toggle that swaps the turning spinner for a static one, still from the start under reduced motion.",
    categories: ["spinner-examples"],
    deps: ["spinner", "toggle"],
  }),
  block("b-spinner-11", {
    title: "Paused While Offline",
    description:
      "A sync line that follows the browser's online and offline events: offline swaps the spinner for a static icon and N changes waiting, coming back resumes them, and a failed sync keeps them with Retry.",
    categories: ["spinner-examples"],
    deps: ["spinner", "button"],
  }),
];
