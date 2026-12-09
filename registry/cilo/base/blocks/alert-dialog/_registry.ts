import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const ALERT_DIALOG_BLOCKS = [
  block("b-alert-dialog-1", {
    title: "Alert Dialog Demo",
    description:
      "shadcn's alert dialog demo (the same dialog as its Basic example): Are you absolutely sure? with Cancel and Continue, opened from an outline button.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
    shadcnExample: "AlertDialogDemo",
  }),
  block("b-alert-dialog-2", {
    title: "Small Alert Dialog",
    description:
      "shadcn's Small example: a compact (size sm) confirmation asking whether to allow a USB accessory to connect, with Don't allow and Allow side by side, opened from an outline button.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
    shadcnExample: "AlertDialogSmall",
  }),
  block("b-alert-dialog-3", {
    title: "Alert Dialog with Media",
    description:
      "shadcn's Media example: an icon in AlertDialogMedia above the title of a share confirmation.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
    shadcnExample: "AlertDialogWithMedia",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-dialog-4", {
    title: "Small Alert Dialog with Media",
    description:
      "shadcn's Small with Media example: a compact confirmation asking to allow a USB accessory to connect, with a Bluetooth icon above the title.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
    shadcnExample: "AlertDialogSmallWithMedia",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-dialog-5", {
    title: "Destructive Alert Dialog",
    description:
      "shadcn's Destructive example: a destructive trigger and action with a destructive-tinted media icon.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
    shadcnExample: "AlertDialogDestructive",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-alert-dialog-6", {
    title: "Alert Dialog in Dialog",
    description:
      "shadcn's In Dialog example: an alert dialog opened from a Dialog's footer stacks above it; Escape closes the alert first, then the dialog.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button", "dialog"],
    shadcnExample: "AlertDialogInDialog",
  }),
  block("b-alert-dialog-7", {
    title: "Alert Dialog with Alternative",
    description:
      "A delete confirmation offering the safer outcome as a third response: Cancel, Archive and a destructive Delete, with the outcome announced beside the project.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
  }),
  block("b-alert-dialog-8", {
    title: "Required Choice Alert Dialog",
    description:
      "A refund confirmation whose action stays disabled until a required radio choice is made, with initial focus on the safe response and a trigger that reads Refunded once done.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button", "radio-group", "field"],
  }),
  block("b-alert-dialog-9", {
    title: "Send Preview Alert Dialog",
    description:
      "A send confirmation that shows who receives it and the message as they will read it, focuses the title so a stray Enter sends nothing, and cannot send twice.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button"],
  }),
  block("b-alert-dialog-10", {
    title: "Pending and Failure Alert Dialog",
    description:
      "A workspace delete alert dialog that stays open through pending and failure: both responses lock while deleting, a failure stays beside Try again, and success closes it.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button", "spinner"],
  }),
  block("b-alert-dialog-11", {
    title: "Unsaved Changes Alert Dialog",
    description:
      "An edit Dialog whose close asks Discard changes to your profile? only when the form has changes; Keep editing returns to the form as typed, and a clean form closes without asking.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button", "dialog", "field", "input"],
  }),
  block("b-alert-dialog-12", {
    title: "Blocked Continuation Alert Dialog",
    description:
      "A document deleted while it is being edited: no Cancel, since staying is impossible, two routes that say what happens to unsaved edits, Escape refused, and focus that follows the chosen route.",
    categories: ["alert-dialog-examples"],
    deps: ["alert-dialog", "button", "field", "textarea"],
  }),
];
