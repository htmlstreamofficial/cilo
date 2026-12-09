import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const DRAWER_BLOCKS = [
  block("b-drawer-1", {
    title: "Drawer Demo",
    description:
      "Pick a delivery time: a bottom sheet with a handle on phones and a right-hand panel on wider screens, confirming with a toast.",
    categories: ["drawer-examples"],
    deps: [
      "drawer",
      "badge",
      "field",
      "radio-group",
      "use-mobile",
      "sonner",
      "button",
    ],
    npm: ["sonner"],
    shadcnExample: "DrawerDemo",
  }),
  block("b-drawer-2", {
    title: "Drawer Sides",
    description:
      "A drawer that slides in from the left edge, set by swipeDirection; another swipeDirection value attaches it to a different edge.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
    shadcnExample: "DrawerWithSides",
  }),
  block("b-drawer-3", {
    title: "Drawer Swipe Handle",
    description: "showSwipeHandle draws a drag handle on the dismissing edge.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
    shadcnExample: "DrawerSwipeHandle",
  }),
  block("b-drawer-4", {
    title: "Nested Drawers",
    description:
      "Drawers stacked on one edge: the ones behind shrink, and closing the front one returns to its parent.",
    categories: ["drawer-examples"],
    deps: ["drawer", "use-mobile", "button"],
    shadcnExample: "DrawerNested",
  }),
  block("b-drawer-5", {
    title: "Non-modal Drawer",
    description: "A drawer without a backdrop that leaves the page usable.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
    shadcnExample: "DrawerNonModal",
  }),
  block("b-drawer-6", {
    title: "Drawer Snap Points",
    description:
      "A bottom sheet that rests at a peek and snaps to full height when dragged up.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
    shadcnExample: "DrawerSnapPoints",
  }),
  block("b-drawer-7", {
    title: "Drawer Dialog",
    description:
      "One task on two surfaces: a centered Dialog on wide screens and a bottom Drawer on phones, sharing the open state and the form.",
    categories: ["drawer-examples"],
    deps: [
      "drawer",
      "button",
      "dialog",
      "field",
      "input",
      "use-mobile",
      "utils",
    ],
    shadcnExample: "DrawerDialogDemo",
    shadcnAdapted: "stock use-mobile instead of a site-only use-media-query",
  }),
  block("b-drawer-8", {
    title: "Basic Drawer",
    description:
      "The default bottom sheet: a named header, a body of text and a footer whose one button closes it.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
  }),
  block("b-drawer-9", {
    title: "Edge-to-Edge Drawer",
    description:
      "Media that meets the surface edges, with a visually hidden header that still names the drawer and a close button over the photo.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
  }),
  block("b-drawer-10", {
    title: "Custom Size Drawer",
    description:
      "Drawers of custom size: fixed and half-screen heights on the vertical edges, wide and narrow widths on the side edges, the body scrolling when text outgrows them.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "utils"],
  }),
  block("b-drawer-11", {
    title: "Scrollable Drawer",
    description:
      "Long text on every edge: the body owns the scroll while the header and the footer stay pinned; Accept or Decline records the answer in a status line, while a plain dismissal leaves it unanswered.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
  }),
  block("b-drawer-12", {
    title: "Navigation Drawer",
    description:
      "A left navigation drawer whose `initialFocus` lands on the current page's link; a pick becomes the current page, a header close button offers an exit, and closing returns focus to the menu button.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "utils"],
  }),
  block("b-drawer-13", {
    title: "Snap Drawer with Expand Control",
    description:
      "A route sheet with two snap points, a peek with the trip summary and full height with every step, plus a Show steps / Show less button for anyone who can't drag.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button"],
  }),
  block("b-drawer-14", {
    title: "Unsaved Changes Drawer",
    description:
      "An edit drawer that commits only on Save; with unsaved changes Escape, an outside press, a swipe or Cancel are held and an inline prompt offers Keep editing or Discard.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "field", "input"],
  }),
  block("b-drawer-15", {
    title: "Record Detail Drawer",
    description:
      "A non-modal drawer that follows the picked order while the list stays usable; title, details, a per-order note draft and the Mark shipped action change together.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "field", "textarea"],
  }),
  block("b-drawer-16", {
    title: "Filters Drawer with Apply",
    description:
      "Filter choices stay a draft until Apply; Cancel, Escape or a swipe drop the draft, Reset clears only the draft, and the trigger counts the applied filters.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "checkbox", "field"],
  }),
  block("b-drawer-17", {
    title: "Loading Drawer with Retry",
    description:
      "The drawer opens with its title and exits while the order loads; a failure offers Retry, and a reply that lands after the drawer closed is dropped.",
    categories: ["drawer-examples"],
    deps: ["drawer", "button", "utils"],
  }),
];
