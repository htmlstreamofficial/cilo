import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const QUESTIONNAIRE_BLOCKS = [
  block("b-questionnaire-1", {
    title: "Questionnaire",
    description:
      "A three-question questionnaire with progress, single and optional multiple choices, a freeform input, Previous/Skip/Next/Submit and letter shortcuts.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireDemo",
    shadcnAdapted:
      "choice text in QuestionnaireChoiceDescription; a status line, not a toast",
  }),
  block("b-questionnaire-2", {
    title: "Multiple Selection Questionnaire",
    description:
      "A `multiple` item whose choices are checkboxes; the form submits every checked value under the item's name.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireMultiple",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-3", {
    title: "Freeform Answer Questionnaire",
    description:
      "A QuestionnaireInput among the choices answers the same question in the user's own words.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireFreeform",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-4", {
    title: "Questionnaire with Skip",
    description:
      "An optional item skipped on purpose with QuestionnaireSkip; `onStatusChange` tells a skipped item from an unanswered one.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireSkipExample",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-5", {
    title: "Questionnaire Shortcuts",
    description:
      "The `shortcuts` prop switched live between letters, numbers and none; each choice shows the key that picks it.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "native-select"],
    shadcnExample: "QuestionnaireShortcuts",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-6", {
    title: "Questionnaire Custom Validation",
    description:
      "A rule across two answers checked on submit: the item gets `invalid`, the message fills its QuestionnaireError, and the controlled `item` jumps back to it.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireValidation",
    shadcnAdapted:
      "plain check, not zod; no Card, default progress; a status line, not a toast",
  }),
  block("b-questionnaire-7", {
    title: "Controlled Questionnaire",
    description:
      "The host owns the active item through `item` and `onItemChange` and shows the current checkpoint.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireControlled",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-8", {
    title: "Resumable Questionnaire",
    description:
      "A saved draft: `defaultChecked` and `defaultValue` restore the answers, `defaultItem` resumes mid-flow and a reset button brings them back.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "button"],
    shadcnExample: "QuestionnaireResume",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-9", {
    title: "Conditional Questionnaire",
    description:
      "An item `disabled` until an earlier answer makes it apply; progress and navigation skip it meanwhile.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireConditional",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-10", {
    title: "Questionnaire Navigation State",
    description:
      "Next and Submit stay disabled until the current item is answered, driven by each item's `onStatusChange`.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireNavigationState",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-11", {
    title: "Questionnaire Custom Progress",
    description:
      'QuestionnaireProgress `render` draws a segmented bar and a "Checkpoint n of m" line from the current position and total.',
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "utils"],
    shadcnExample: "QuestionnaireProgressExample",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-12", {
    title: "Animated Questionnaire",
    description:
      "A three-question flow whose choices and error fade and slide in each time a question becomes active, with nothing moving under prefers-reduced-motion.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
    shadcnExample: "QuestionnaireAnimated",
    shadcnAdapted:
      "entrance on an answers wrapper (the item owns motion); status line, not toast",
  }),
  block("b-questionnaire-13", {
    title: "Questionnaire in Card",
    description:
      "Each item fills a Card's header, content and footer, with Title and Description rendered as CardTitle and CardDescription and progress in the CardAction.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "card"],
    shadcnExample: "QuestionnaireCard",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-14", {
    title: "Questionnaire in Dialog",
    description:
      "The questionnaire as a Dialog's body: Title and Description render as DialogTitle and DialogDescription, and submitting closes the dialog.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "dialog", "button"],
    shadcnExample: "QuestionnaireDialog",
    shadcnAdapted: "a status line instead of a sonner toast",
  }),
  block("b-questionnaire-15", {
    title: "Approval Steps",
    description:
      "Approval steps asked one at a time: answered steps collapse to lines you can jump back to, and the irreversible last step states its consequence and needs an acknowledgement.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "button"],
  }),
  block("b-questionnaire-16", {
    title: "Review Before Submit",
    description:
      "A questionnaire that opens a review of every answer before submitting: a skipped one reads Skipped, Change returns to that question with focus on it, and Send answers ends the flow.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire", "button"],
  }),
  block("b-questionnaire-17", {
    title: "Branching Path",
    description:
      "A questionnaire whose first answer picks one of two follow-up paths of different lengths: the progress total changes and a status line names the questions added and removed.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
  }),
  block("b-questionnaire-18", {
    title: "Submit Failure and Retry",
    description:
      "A questionnaire submit that reads Submitting… while sending; a failed send keeps every answer, raises an alert and turns Submit into Retry without moving off the step.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
  }),
  block("b-questionnaire-19", {
    title: "Auto-Advance Questionnaire",
    description:
      "A questionnaire whose single-choice questions move on as soon as an answer is picked, which each description says up front; Previous keeps the answer, the last needs Submit.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
  }),
  block("b-questionnaire-20", {
    title: "Open-Ended Question",
    description:
      "An optional question answered in several lines: a textarea where Enter adds a line and Ctrl or ⌘ + Enter finishes the questionnaire; Skip leaves it empty on purpose.",
    categories: ["questionnaire-examples"],
    deps: ["questionnaire"],
  }),
];
