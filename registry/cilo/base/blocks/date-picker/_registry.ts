import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const DATE_PICKER_BLOCKS = [
  block("b-date-picker-1", {
    title: "Date Picker Demo",
    description:
      "An outline button that opens a calendar in a popover and shows the picked date.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button"],
    npm: ["date-fns"],
    shadcnExample: "DatePickerDemo",
  }),
  block("b-date-picker-2", {
    title: "Basic Date Picker",
    description: "A labeled field whose button opens a single-date calendar.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field"],
    npm: ["date-fns"],
    shadcnExample: "DatePickerSimple",
  }),
  block("b-date-picker-3", {
    title: "Date Range Picker",
    description:
      "A labeled field opening a two-month range calendar, the range written in the button.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field"],
    npm: ["date-fns", "react-day-picker"],
    shadcnExample: "DatePickerWithRange",
  }),
  block("b-date-picker-4", {
    title: "Date of Birth Picker",
    description:
      "Month and year dropdowns for far-off dates; a pick closes the popover.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field"],
    shadcnExample: "DatePickerDob",
  }),
  block("b-date-picker-5", {
    title: "Date Input Picker",
    description:
      "A typed date in an InputGroup; ArrowDown or the calendar addon opens the picker and a pick writes the date back.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "field", "input-group"],
    shadcnExample: "DatePickerInput",
  }),
  block("b-date-picker-6", {
    title: "Date and Time Picker",
    description:
      "A date and time picker: a labeled Date field opening a calendar with month and year dropdowns beside a labeled native Time input with seconds.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field", "input"],
    npm: ["date-fns"],
    shadcnExample: "DatePickerTime",
  }),
  block("b-date-picker-7", {
    title: "Natural Language Date Picker",
    description:
      "Phrases like tomorrow or next week parsed by chrono-node, the resolved date spelled out under the field.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "field", "input-group"],
    npm: ["chrono-node"],
    shadcnExample: "DatePickerNaturalLanguage",
  }),
  block("b-date-picker-8", {
    title: "Multiple Date Picker",
    description:
      "A labeled date picker selecting several non-adjacent dates, the trigger counting them, every date listed under it and a Clear all in the popup.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-9", {
    title: "Range Date Picker with Presets",
    description:
      "A date-range picker with quick preset ranges beside the calendar, above it on narrow screens.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-date-picker-10", {
    title: "Range Date Picker with Time",
    description:
      "A date-range picker with a labeled time input for each end of the range that survives re-picking days, flagging an end time before the start.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "input", "field"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-date-picker-11", {
    title: "Date Picker Inside Scrollable Container",
    description:
      "A date picker whose popup stays correctly positioned inside a scrolling ancestor.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-12", {
    title: "Start and End Date Pickers",
    description:
      "Two pickers where the end opens on the start's month and disables days before it; a start moved past the end keeps the end and flags it.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "field"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-13", {
    title: "Ends on a Date Picker",
    description:
      "An ends-on date picker whose popover lists one-click spans (Never, In 7 days, In 30 days) with On a date… last, which turns the list into a calendar from today onwards.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-14", {
    title: "Strict Typed Date Picker",
    description:
      "A typed date in one declared format, parsed strictly on Enter or blur: an impossible or malformed date keeps the text with an error and the last valid date stays saved.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "field", "input-group"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-15", {
    title: "Clearable Date Picker",
    description:
      "An optional date with a separate Clear button beside the trigger; clearing returns focus to the trigger and says so.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "button-group", "utils"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-16", {
    title: "Date Selector",
    description:
      "Previous and Next day around a date that opens a picker, plus Today; steps stop at the days with data and say why.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button", "button-group"],
    npm: ["date-fns"],
  }),
  block("b-date-picker-17", {
    title: "Range Date Picker with Apply",
    description:
      "A range edited as a draft that only Apply commits, Apply waiting for an end; Cancel, Escape or an outside click keep the applied range.",
    categories: ["date-picker-examples"],
    deps: ["calendar", "popover", "button"],
    npm: ["date-fns", "react-day-picker"],
  }),
];
