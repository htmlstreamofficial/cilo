import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const PROGRESS_BLOCKS = [
  block("b-progress-1", {
    title: "Progress Demo",
    description: "A progress bar that moves from 13 to 66 percent after mount.",
    categories: ["progress-examples"],
    deps: ["progress"],
    shadcnExample: "ProgressDemo",
  }),
  block("b-progress-2", {
    title: "Progress with Label",
    description:
      "A bar named by ProgressLabel with its value in ProgressValue.",
    categories: ["progress-examples"],
    deps: ["progress"],
    shadcnExample: "ProgressWithLabel",
  }),
  block("b-progress-3", {
    title: "Controlled Progress",
    description: "A progress bar driven by a Slider through shared state.",
    categories: ["progress-examples"],
    deps: ["progress", "slider"],
    shadcnExample: "ProgressControlled",
    shadcnAdapted: "value passed as an array, not two thumbs",
  }),
  block("b-progress-4", {
    title: "Progress Bar",
    description:
      "Five progress bars at 0, 25, 50, 75 and 100 percent; the empty track at zero is a valid start.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
  block("b-progress-5", {
    title: "Indeterminate Progress",
    description:
      "A labeled progress bar with an unknown amount of work (value null): the stock track stays empty, so the readout and announcement say the size is not known yet, and no percent is shown.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
  block("b-progress-6", {
    title: "Progress Task Rows",
    description:
      "Rows of labeled bars each counting its own units with a fraction readout; a failed row says so in its readout and announcement and offers Retry, naming its task, which resumes from the kept count.",
    categories: ["progress-examples"],
    deps: ["progress", "button", "utils"],
  }),
  block("b-progress-7", {
    title: "Unknown Then Measured Progress",
    description:
      "An import counts photos while the folder is still being counted (no percent, an open-ended count), then the same bar turns measured once the total is known, without restarting.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
  block("b-progress-8", {
    title: "Revised Total Progress",
    description:
      "A sync finds more records partway through: the total grows from 400 to 520, the fill moves back to match, and a status line explains the new scope.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
  block("b-progress-9", {
    title: "Pause and Cancel Progress",
    description:
      "An export progress bar that pauses and resumes where it is, with Cancel waiting for the job to confirm and saying how many records were kept.",
    categories: ["progress-examples"],
    deps: ["progress", "button"],
  }),
  block("b-progress-10", {
    title: "Retry from Kept Work Progress",
    description:
      "A batch stopped at 62 of 100 on one failed row: Retry goes on from the kept rows, Start over says it goes back to 0, and the status line names what was imported and what failed.",
    categories: ["progress-examples"],
    deps: ["progress", "button"],
  }),
  block("b-progress-11", {
    title: "Phases Progress",
    description:
      "A backup in ordered phases, each measured in its own unit (files scanned, GB copied, waiting to verify), with the running phase marked and no overall percent over work that is not comparable.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
  block("b-progress-12", {
    title: "Finishing Progress",
    description:
      "A migration whose copy reaches 100% while the job still rebuilds its index: the full bar says Copied · finishing, and Migration complete with Open workspace appears only once the job confirms.",
    categories: ["progress-examples"],
    deps: ["progress", "button", "utils"],
  }),
  block("b-progress-13", {
    title: "Headline Figure Progress",
    description:
      "A large figure over its total (3,120 of 6,717 jugs), the bar beneath it and one sentence saying what closes the gap.",
    categories: ["progress-examples"],
    deps: ["progress"],
  }),
];
