import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SONNER_BLOCKS = [
  block("b-sonner-1", {
    title: "Basic Sonner",
    description:
      "An outline button that raises one toast with a title, into the Toaster mounted once at the root.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
    shadcnExample: "SonnerBasic",
  }),
  block("b-sonner-2", {
    title: "Sonner with Description",
    description:
      "A toast whose `description` option adds a second, lighter line under the title.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
    shadcnExample: "SonnerWithDescription",
  }),
  block("b-sonner-3", {
    title: "Sonner Types",
    description:
      "One button per toast type — default, success, info, warning, error — each with its status icon, and a promise toast that shows loading until it resolves.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
    shadcnExample: "SonnerTypes",
  }),
  block("b-sonner-4", {
    title: "Sonner Position",
    description:
      "Six buttons that raise a toast at each `position` (top/bottom × left/center/right), each opening its own stack from one Toaster.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
    shadcnExample: "SonnerPosition",
    shadcnAdapted: "the six buttons mapped from a constant",
  }),
  block("b-sonner-5", {
    title: "Sonner with Action",
    description:
      "A toast with a description and an Undo `action` button that runs its handler and dismisses the toast.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
    shadcnExample: "SonnerDemo",
  }),
  block("b-sonner-6", {
    title: "Sonner Undo That Restores",
    description:
      "Archiving a report raises a toast naming it with an Undo that brings back exactly that report, even after newer archives; focus stays in the list.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
  }),
  block("b-sonner-7", {
    title: "Sonner Retry in Place",
    description:
      "One toast id follows an export from loading to success or a named failure with Retry, which runs in that same toast while the Export button stays disabled.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
  }),
  block("b-sonner-8", {
    title: "Sonner Persistent Notice",
    description:
      "An update notice with Reload that stays until used or closed (`duration: Infinity`, `closeButton`); Reload is also on the page, and sonner's default Alt+T hotkey reaches the toast.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button"],
    npm: ["sonner"],
  }),
  block("b-sonner-9", {
    title: "Sonner Batch Summary",
    description:
      "Five uploads share one toast that updates as each file settles and ends with a summary naming the failed file, with View moving focus to it in the list.",
    categories: ["sonner-examples"],
    deps: ["sonner", "button", "utils"],
    npm: ["sonner"],
  }),
];
