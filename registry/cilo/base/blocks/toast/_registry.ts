import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TOAST_BLOCKS = [
  block("b-toast-1", {
    title: "Toast Demo",
    description:
      "A button that adds a toast with a title, a description and an Undo action that closes it.",
    categories: ["toast-examples"],
    deps: ["toast", "button"],
    shadcnExample: "ToastDemo",
  }),
  block("b-toast-2", {
    title: "Toast Types",
    description:
      "One outline Button per toast type: default, success, info, warning and error. Error is announced with high priority, and each typed toast carries its status icon while the default one has none.",
    categories: ["toast-examples"],
    deps: ["toast", "button"],
    shadcnExample: "ToastTypes",
  }),
  block("b-toast-3", {
    title: "Promise Toast",
    description:
      "One toast that follows a promise from loading to its success or error message in place.",
    categories: ["toast-examples"],
    deps: ["toast", "button"],
    shadcnExample: "ToastPromise",
  }),
  block("b-toast-4", {
    title: "Toast One Notice per Draft",
    description:
      "Every save of one named draft reuses its toast id, so the notice updates in place instead of stacking, while the header keeps the last save time.",
    categories: ["toast-examples"],
    deps: ["toast", "button"],
  }),
  block("b-toast-5", {
    title: "Toast Close Without Canceling",
    description:
      "A pending publish toast that says closing won't stop it; the disabled button and a status line keep the operation, and only a failure raises a new toast once it was closed.",
    categories: ["toast-examples"],
    deps: ["toast", "button"],
  }),
  block("b-toast-6", {
    title: "Toast Connection Status",
    description:
      "Listens to the window online and offline events: a lasting high-priority toast while offline, updated in place to a polite Back online that expires.",
    categories: ["toast-examples"],
    deps: ["toast"],
  }),
];
