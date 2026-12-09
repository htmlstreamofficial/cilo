import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const RADIO_GROUP_BLOCKS = [
  block("b-radio-group-1", {
    title: "Radio Group Demo",
    description:
      "Three options, each a radio beside its Label, one chosen by default.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "label"],
    shadcnExample: "RadioGroupDemo",
  }),
  block("b-radio-group-2", {
    title: "Radio Group with Description",
    description:
      "Options with a label and a description stacked in FieldContent.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
    shadcnExample: "RadioGroupDescription",
  }),
  block("b-radio-group-3", {
    title: "Radio Group Choice Card",
    description: "Options as cards: a FieldLabel wraps each horizontal Field.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
    shadcnExample: "RadioGroupChoiceCard",
  }),
  block("b-radio-group-4", {
    title: "Radio Group with FieldSet",
    description:
      "A FieldSet with a legend and description over the radio options.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
    shadcnExample: "RadioGroupFieldset",
  }),
  block("b-radio-group-5", {
    title: "Disabled Radio Option",
    description:
      "A three-option radio group whose first option, labeled Disabled, cannot be chosen: its radio is disabled and its label dims. Option 2 is selected by default, and Option 3 is still available.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
    shadcnExample: "RadioGroupDisabled",
  }),
  block("b-radio-group-6", {
    title: "Invalid Radio Group",
    description:
      "aria-invalid on the options and data-invalid on their fields show the error state.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
    shadcnExample: "RadioGroupInvalid",
  }),
  block("b-radio-group-7", {
    title: "Recommended Radio Option",
    description:
      "A recommendation as a radio question: the recommended answer starts selected and is marked, alternatives with their trade-off one click away, and the Accept button's label follows the choice.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "button"],
  }),
  block("b-radio-group-8", {
    title: "Radio Group with Consequence",
    description:
      "Three choice cards (Resell, Seconds, Write off; stacked below sm) with a live line under them stating in figures what the picked grade will do, linked to the group by aria-describedby.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
  }),
  block("b-radio-group-9", {
    title: "Radio Options with Fields",
    description:
      "An Ends question (Never, On a date, After a number of occurrences) where only the chosen answer's field is enabled, both fields keep their drafts, and a line under the group states the combined value.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "input"],
  }),
  block("b-radio-group-10", {
    title: "Color Swatch Radio Group",
    description:
      "A product's colors as small choice cards, each a radio beside a swatch and the color's name, the swatch colored from catalog data.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
  }),
  block("b-radio-group-11", {
    title: "Labeled Scale Radio Group",
    description:
      "A five-point fit question for a product review, the radios in one row with only the two ends and the middle labeled, every point still named in full.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "utils"],
  }),
  block("b-radio-group-12", {
    title: "Saved Answer No Longer Offered",
    description:
      "An order's saved delivery answer stays selected though it is no longer offered, disabled with its reason; the person can move to an available answer but not back, and a note under the group says so.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
  }),
  block("b-radio-group-13", {
    title: "Optional Radio Group with Clear",
    description:
      "An optional question that starts unanswered, where 'Prefer not to say' is a real answer and a Clear answer button returns to no answer; a line under the group states which.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "button"],
  }),
  block("b-radio-group-14", {
    title: "Required Radio Group on Submit",
    description:
      "A required question with no default: Continue with nothing chosen shows one FieldError for the group, marks the group invalid and moves focus into it; picking an answer removes the error.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "button"],
  }),
  block("b-radio-group-15", {
    title: "Plan Options with Details Link",
    description:
      "Plans in two columns (one below sm), each a radio with its name, a wrapping description and its own Compare features link, so reading the details never picks the plan.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field"],
  }),
  block("b-radio-group-16", {
    title: "Floor Picker Radio Group",
    description:
      "A floor picker, top floor first, whose choice cards each carry the floor's rooms as a split bar by state (clean, cleaning, dirty, occupied), the cleans done and who is on the floor.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "field", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-radio-group-17", {
    title: "Appearance Picker",
    description:
      "A theme setting as three choice cards (Light, Dark, Match my device), each with a small drawing of the page in that theme, saved as chosen with Saving then Saved in its foot.",
    categories: ["radio-group-examples"],
    deps: ["radio-group", "card", "field", "spinner", "utils"],
    cssVars: {
      light: {
        "radio-group-paper": "oklch(1 0 0)",
        "radio-group-paper-edge": "oklch(0.922 0 0)",
        "radio-group-paper-mute": "oklch(0.87 0 0)",
        "radio-group-night": "oklch(0.205 0 0)",
        "radio-group-night-edge": "oklch(0.301 0 0)",
        "radio-group-night-mute": "oklch(0.371 0 0)",
        "radio-group-day-accent": "oklch(0.546 0.215 262.881)",
        "radio-group-night-accent": "oklch(0.714 0.143 254.624)",
        "radio-group-harbour": "oklch(0.514 0.047 241.201)",
        "radio-group-gorse": "oklch(0.777 0.147 85.305)",
        "radio-group-seaglass": "oklch(0.792 0.049 172.649)",
        "radio-group-rowan": "oklch(0.52 0.147 32.115)",
        "radio-group-stitch": "oklch(0.663 0.042 241.376)",
      },
      dark: {
        "radio-group-paper": "oklch(1 0 0)",
        "radio-group-paper-edge": "oklch(0.922 0 0)",
        "radio-group-paper-mute": "oklch(0.87 0 0)",
        "radio-group-night": "oklch(0.205 0 0)",
        "radio-group-night-edge": "oklch(0.301 0 0)",
        "radio-group-night-mute": "oklch(0.371 0 0)",
        "radio-group-day-accent": "oklch(0.546 0.215 262.881)",
        "radio-group-night-accent": "oklch(0.714 0.143 254.624)",
        "radio-group-harbour": "oklch(0.514 0.047 241.201)",
        "radio-group-gorse": "oklch(0.777 0.147 85.305)",
        "radio-group-seaglass": "oklch(0.792 0.049 172.649)",
        "radio-group-rowan": "oklch(0.52 0.147 32.115)",
        "radio-group-stitch": "oklch(0.663 0.042 241.376)",
      },
    },
  }),
];
