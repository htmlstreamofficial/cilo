import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const DIALOG_BLOCKS = [
  block("b-dialog-1", {
    title: "Dialog Demo",
    description:
      "An edit profile form in a dialog: labeled name and username fields, Cancel and Save changes in the footer.",
    categories: ["dialog-examples"],
    deps: ["dialog", "field", "input", "label", "button"],
    shadcnExample: "DialogDemo",
  }),
  block("b-dialog-2", {
    title: "Dialog Close Button",
    description:
      "A share link dialog with your own Close button in the footer through DialogClose.",
    categories: ["dialog-examples"],
    deps: ["dialog", "input", "label", "button"],
    shadcnExample: "DialogCloseButton",
  }),
  block("b-dialog-3", {
    title: "Dialog No Close Button",
    description:
      "A dialog with showCloseButton set to false: it holds only a title and a description, with no corner close button and no footer, so Escape or a press outside closes it.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button"],
    shadcnExample: "DialogNoCloseButton",
  }),
  block("b-dialog-4", {
    title: "Dialog Sticky Footer",
    description:
      "The body scrolls while the footer and its action stay in view.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button"],
    shadcnExample: "DialogStickyFooter",
  }),
  block("b-dialog-5", {
    title: "Dialog Scrollable Content",
    description:
      "Long content scrolls inside the dialog while the header stays in view.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button"],
    shadcnExample: "DialogScrollableContent",
  }),
  block("b-dialog-6", {
    title: "Select in Dialog",
    description:
      "A Select inside the dialog: its popup layers above the modal, Escape closes the picker before the dialog, and the chosen value survives reopening.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "select"],
  }),
  block("b-dialog-7", {
    title: "Drill-down Dialog from a Tile",
    description:
      "A metric tile whose label is the DialogTrigger stretched over the whole Card, opening the figure with its range and the biggest days, focus starting at the top of the dialog.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "card"],
  }),
  block("b-dialog-8", {
    title: "Final Focus Dialog",
    description:
      "A create-or-edit dialog whose finalFocus sends focus to the row it just made or renamed rather than back to New code; it stays open on a code that already exists.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "input"],
  }),
  block("b-dialog-9", {
    title: "Two-View Dialog",
    description:
      "A two-view snooze dialog: presets snooze at once and Custom… swaps the body for a date and time view, with Back and focus moving between the views.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "input"],
  }),
  block("b-dialog-10", {
    title: "Apply Preferences Dialog",
    description:
      "A notification preferences dialog that edits a draft copied from the applied values on every open: Apply preferences commits once, while Cancel, Escape, close and an outside press drop the draft.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "checkbox"],
  }),
  block("b-dialog-11", {
    title: "Save with Pending and Failure",
    description:
      "A rename dialog that stays open while saving: a spinner on Save, no double press, a failed save keeps the typed name and offers Save again, and success closes with a status line.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "input", "spinner"],
  }),
  block("b-dialog-12", {
    title: "Whole-Surface Reading Dialog",
    description:
      "Release notes with headings and a list where the whole dialog scrolls within the viewport instead of a capped body, focus opening at the top and Got it at the end of the reading.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button"],
  }),
  block("b-dialog-13", {
    title: "Dependent Chooser Layer",
    description:
      "A new project dialog whose Choose owner… opens a second dialog that Escape or Cancel closes alone, focus back on its trigger, while the typed project name survives.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button", "field", "input", "radio-group"],
  }),
  block("b-dialog-14", {
    title: "Hidden Title Photo Preview",
    description:
      "Thumbnails open a large photo with no visible heading: a visually hidden title still names the dialog, the caption is its description, and closing returns focus to the thumbnail that opened it.",
    categories: ["dialog-examples"],
    deps: ["dialog", "button"],
  }),
];
