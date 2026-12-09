import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const SLIDER_BLOCKS = [
  block("b-slider-1", {
    title: "Slider Demo",
    description: "A single-thumb slider starting at 75.",
    categories: ["slider-examples"],
    deps: ["slider"],
    shadcnExample: "SliderDemo",
  }),
  block("b-slider-2", {
    title: "Range Slider",
    description: "Two thumbs marking the ends of a range.",
    categories: ["slider-examples"],
    deps: ["slider"],
    shadcnExample: "SliderRange",
  }),
  block("b-slider-3", {
    title: "Multiple Thumbs Slider",
    description: "Three thumbs on one track.",
    categories: ["slider-examples"],
    deps: ["slider"],
    shadcnExample: "SliderMultiple",
  }),
  block("b-slider-4", {
    title: "Vertical Slider",
    description: "Two sliders standing vertically.",
    categories: ["slider-examples"],
    deps: ["slider"],
    shadcnExample: "SliderVertical",
  }),
  block("b-slider-5", {
    title: "Controlled Slider",
    description: "A labeled range whose values are read back above the track.",
    categories: ["slider-examples"],
    deps: ["slider", "label"],
    shadcnExample: "SliderControlled",
  }),
  block("b-slider-6", {
    title: "Disabled Slider",
    description:
      "A single-thumb slider at 50 of 100, disabled: it cannot be dragged or moved with the keyboard and the stock style draws it dimmed.",
    categories: ["slider-examples"],
    deps: ["slider"],
    shadcnExample: "SliderDisabled",
  }),
  block("b-slider-7", {
    title: "Slider with Named Stops",
    description:
      "A slider with four named stops (Fastest to Smartest), a tick under each: the current stop's name and hint follow the value, and a live region announces each change.",
    categories: ["slider-examples"],
    deps: ["slider", "label"],
  }),
  block("b-slider-8", {
    title: "Percent Slider",
    description:
      'A 0–1 value with `format={{ style: "percent" }}`: the thumb announces 60% instead of 0.6, the readout uses the same format, and the value sets a top image layer\'s opacity.',
    categories: ["slider-examples"],
    deps: ["slider", "label"],
  }),
  block("b-slider-9", {
    title: "Range Slider with Inputs",
    description:
      "A price range whose two thumbs and Min / Max number inputs stay in sync both ways; typed prices are clamped on blur or Enter, the thumbs never cross, and unparseable text falls back to the last price.",
    categories: ["slider-examples"],
    deps: ["slider", "field", "input"],
  }),
  block("b-slider-10", {
    title: "Suggested Value Slider",
    description:
      "An overbooking limit whose suggested value is marked under the track and named with where it comes from; a Use button appears only while the value differs and adopts it.",
    categories: ["slider-examples"],
    deps: ["slider", "label", "button"],
  }),
  block("b-slider-11", {
    title: "Range Slider with a Minimum Gap",
    description:
      "Heating and cooling setpoints kept at least 2 °C apart (`minStepsBetweenValues`): a dragged thumb pushes the other, a key press stops short of it, and the thumbs read degrees Celsius through `format`.",
    categories: ["slider-examples"],
    deps: ["slider", "label"],
  }),
  block("b-slider-12", {
    title: "Slider with Step Buttons",
    description:
      "A zoom level with − and + buttons that move one 10% step without dragging; each is disabled at its bound, a press is announced, and Page Up / Page Down jump 50% (`largeStep`).",
    categories: ["slider-examples"],
    deps: ["slider", "label", "button"],
  }),
  block("b-slider-13", {
    title: "Optional Limit Slider",
    description:
      "A maximum commute whose answer can be empty: No limit is its own state with no slider shown, Set a limit shows the slider and focuses the thumb, and Remove limit goes back and focuses Set a limit.",
    categories: ["slider-examples"],
    deps: ["slider", "label", "button"],
  }),
  block("b-slider-14", {
    title: "Time Scrubber Slider",
    description:
      "A time scrubber over a day from 6 AM to midnight in 5-minute steps, with hour labels, a now tick, Play to run the day and Back to now.",
    categories: ["slider-examples"],
    deps: ["slider", "label", "button", "utils"],
  }),
  block("b-slider-15", {
    title: "Billing Start Month Slider",
    description:
      "A slider choosing the month a new price is first billed: thirteen stops on the edges of a twelve-month strip, and a line saying how many months stay at the old price.",
    categories: ["slider-examples"],
    deps: ["slider", "label", "utils"],
  }),
  block("b-slider-16", {
    title: "Charge Limit Slider",
    description:
      "A car's charge limit on a 0–100% track, solid up to the charge now and paler to the thumb for what tonight adds, held between 50 and 100 with the miles and +N% tonight readouts following it.",
    categories: ["slider-examples"],
    deps: ["slider", "label"],
  }),
  block("b-slider-17", {
    title: "Histogram Range Slider",
    description:
      "A rent range slider over a histogram of listed homes: bins in the range fill as the two thumbs move, a count of homes kept, and From and To inputs in step.",
    categories: ["slider-examples"],
    deps: ["slider", "input", "label", "utils"],
  }),
];
