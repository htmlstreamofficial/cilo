import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const BUTTON_BLOCKS = [
  block("b-button-1", {
    title: "Button Demo",
    description:
      "shadcn's button demo: an outline label button beside an outline icon button with an aria-label.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-button-2", {
    title: "Button Sizes",
    description:
      "Every size as a pair: the xs, sm, default and lg label button beside the matching icon-xs, icon-sm, icon and icon-lg icon button.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonSize",
    shadcnAdapted: "sizes rendered from a list",
  }),
  block("b-button-3", {
    title: "Default Button",
    description:
      "The default variant: the solid primary button for the main action.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonDefault",
  }),
  block("b-button-4", {
    title: "Outline Button",
    description:
      "The outline variant: a bordered button for a secondary action that sits beside the primary one.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonOutline",
  }),
  block("b-button-5", {
    title: "Secondary Button",
    description:
      "The secondary variant: a button filled with the secondary colour, for an action with less emphasis than the primary one.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonSecondary",
  }),
  block("b-button-6", {
    title: "Ghost Button",
    description:
      "The ghost variant: a button with no border or fill until it is hovered, for low-emphasis actions such as toolbar or inline commands.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonGhost",
  }),
  block("b-button-7", {
    title: "Destructive Button",
    description:
      "The destructive variant for an action that removes or cannot be undone.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonDestructive",
  }),
  block("b-button-8", {
    title: "Link Variant Button",
    description: "The link variant: a button drawn as underlined text.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonLink",
  }),
  block("b-button-9", {
    title: "Icon Button",
    description:
      "One outline icon button at the icon size, named for assistive tech.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonIcon",
    shadcnAdapted: "aria-label added",
  }),
  block("b-button-10", {
    title: "Leading and Trailing Icon Buttons",
    description:
      "An icon that reinforces the action before the label and one that shows direction after it, both inside the label's gap.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonWithIcon",
    shadcnAdapted: "own labels and variant",
  }),
  block("b-button-11", {
    title: "Rounded Buttons",
    description:
      "A 9999rem --radius on the wrapper turns a label button into a pill and an outline icon button into a circle.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonRounded",
    shadcnAdapted: "rounded through --radius, aria-label added",
  }),
  block("b-button-12", {
    title: "Button with Spinner",
    description:
      "shadcn's spinner button: a disabled outline Generating with the spinner leading and a disabled secondary Downloading with it trailing.",
    categories: ["button-examples"],
    deps: ["button", "spinner"],
    shadcnExample: "ButtonLoading",
    shadcnAdapted: "second spinner at the end",
  }),
  block("b-button-13", {
    title: "Link Button",
    description:
      "Navigation under a button surface: a plain anchor styled with buttonVariants, so it stays a link to assistive technology and the browser.",
    categories: ["button-examples"],
    deps: ["button"],
    shadcnExample: "ButtonRender",
    shadcnAdapted: "href prop, own label and variant, marked use client",
  }),
  block("b-button-14", {
    title: "Invalid Picker Button",
    description:
      "A picker trigger in an invalid field: the outline button carries aria-invalid, takes the destructive border and ring, and is described by the field's error.",
    categories: ["button-examples"],
    deps: ["button", "field"],
  }),
  block("b-button-15", {
    title: "Button as Link",
    description:
      "An external link styled with buttonVariants, a trailing arrow icon and target _blank, so it keeps the link role.",
    categories: ["button-examples"],
    deps: ["button"],
  }),
  block("b-button-16", {
    title: "Copy Button",
    description:
      "A button that states the real result of its action: Copy becomes Copied with a check, or Couldn't copy with an alert when the write fails, for a moment, announced through a polite live region.",
    categories: ["button-examples"],
    deps: ["button"],
  }),
  block("b-button-17", {
    title: "On the Line Button",
    description:
      "An outline link button for a call still running while another record is open, named by where it goes, with a ticking clock kept out of its name.",
    categories: ["button-examples"],
    deps: ["button", "tooltip"],
  }),
  block("b-button-18", {
    title: "Hang Up Button",
    description:
      "A live call as a control: a capsule with the phone icon and a ticking clock ends in a destructive icon button; hanging up is one way, leaving Call ended with the final time and focus on it.",
    categories: ["button-examples"],
    deps: ["button"],
  }),
  block("b-button-19", {
    title: "Sent Button",
    description:
      "A send that stays sent: Send to Ana becomes a secondary Sent to Ana with a check, disabled, its label saying the result.",
    categories: ["button-examples"],
    deps: ["button"],
  }),
  block("b-button-20", {
    title: "Listening Button",
    description:
      "A dictation button: the mic icon button starts listening, the control becomes a Listening · Stop pill with level bars that respect reduced motion, and stopping shows the transcript.",
    categories: ["button-examples"],
    deps: ["button", "utils"],
  }),
  block("b-button-21", {
    title: "Save with Outcome Button",
    description:
      "A Save button disabled through Saving… so a second click does nothing, ending on the real outcome: saved, Retry save, or Check status for an unanswered save.",
    categories: ["button-examples"],
    deps: ["button", "spinner"],
  }),
];
