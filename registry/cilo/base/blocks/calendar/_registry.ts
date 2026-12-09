import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const CALENDAR_BLOCKS = [
  block("b-calendar-1", {
    title: "Calendar Demo",
    description:
      "A single-date calendar with month and year dropdowns in the caption, today selected.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    shadcnExample: "CalendarDemo",
  }),
  block("b-calendar-2", {
    title: "Persian Calendar",
    description:
      "The Persian (Jalali) calendar system on the stock Calendar through react-day-picker's dateLib.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["@daypicker/persian"],
    shadcnExample: "CalendarHijri",
    shadcnAdapted:
      "Persian calendar on the stock Calendar, not its own DayPicker",
  }),
  block("b-calendar-3", {
    title: "Basic Calendar",
    description: "The calendar in single mode with nothing else set.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    shadcnExample: "CalendarBasic",
  }),
  block("b-calendar-4", {
    title: "Range Calendar",
    description:
      "A date range across two months, starting on January 12 and running thirty days.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["date-fns", "react-day-picker"],
    shadcnExample: "CalendarRange",
  }),
  block("b-calendar-5", {
    title: "Month and Year Selector",
    description:
      "captionLayout dropdown turns the caption into month and year selects.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    shadcnExample: "CalendarCaption",
  }),
  block("b-calendar-6", {
    title: "Calendar with Presets",
    description:
      "A calendar in a card whose footer buttons jump to today, tomorrow and later days, paging the month to follow.",
    categories: ["calendar-examples"],
    deps: ["calendar", "card", "button"],
    npm: ["date-fns"],
    shadcnExample: "CalendarWithPresets",
  }),
  block("b-calendar-7", {
    title: "Date and Time Picker",
    description:
      "A calendar in a card with start and end time inputs in the footer.",
    categories: ["calendar-examples"],
    deps: ["calendar", "card", "field", "input-group"],
    shadcnExample: "CalendarWithTime",
  }),
  block("b-calendar-8", {
    title: "Booked Dates",
    description:
      "Booked days disabled and struck through by a modifier of their own.",
    categories: ["calendar-examples"],
    deps: ["calendar", "card"],
    shadcnExample: "CalendarBookedDates",
  }),
  block("b-calendar-9", {
    title: "Custom Cell Size",
    description:
      "Larger cells whose day buttons carry a price under the date, weekends higher.",
    categories: ["calendar-examples"],
    deps: ["calendar", "card"],
    npm: ["date-fns", "react-day-picker"],
    shadcnExample: "CalendarCustomDays",
  }),
  block("b-calendar-10", {
    title: "Week Numbers",
    description:
      "showWeekNumber adds a leading column that heads each week row.",
    categories: ["calendar-examples"],
    deps: ["calendar", "card"],
    shadcnExample: "CalendarWeekNumbers",
  }),
  block("b-calendar-11", {
    title: "Multiple Dates Calendar",
    description:
      "mode multiple: every click toggles one more day in or out of the selection.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    shadcnExample: "CalendarMultiple",
    shadcnAdapted: "controlled, no Card",
  }),
  block("b-calendar-12", {
    title: "Range Multiple Months Calendar",
    description:
      "A range over three months in a react-day-picker locale (Spanish), padded to six weeks with fixedWeeks.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["react-day-picker"],
  }),
  block("b-calendar-13", {
    title: "Data Window Range Calendar",
    description:
      "A range limited to the days that have data: startMonth/endMonth stop navigation, days outside are disabled and today is the last data day.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["react-day-picker"],
  }),
  block("b-calendar-14", {
    title: "Offer End Date",
    description:
      "A required end date for an offer: weeks start on Monday, days before the start are disabled and can't be paged to, and the run length follows the pick.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["date-fns"],
  }),
  block("b-calendar-15", {
    title: "Calendar with Event Dots",
    description:
      "Days with events carry a dot and say how many in their name; picking a day lists its events under the grid.",
    categories: ["calendar-examples"],
    deps: ["calendar", "utils"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-calendar-16", {
    title: "Constrained Stay Calendar",
    description:
      "A stay of 2 to 7 nights that can't cross a booked night: booked days are struck and named, and a line says what's still missing.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-calendar-17", {
    title: "Async Month Availability",
    description:
      "Each month's availability loads on its own: days stay unpickable until it arrives, a stale answer is dropped, and a failed month offers Retry.",
    categories: ["calendar-examples"],
    deps: ["calendar", "button"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-calendar-18", {
    title: "Unavailable Days with Reasons",
    description:
      "Every unavailable day says why in its name (closed, holiday, fully booked), and a legend under the grid repeats it.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-calendar-19", {
    title: "Read-Only Calendar",
    description:
      "A saved range that can be browsed but not changed: the handler drops every pick, months still page, and a note says who locked it.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
  }),
  block("b-calendar-20", {
    title: "Time-Zone Pinned Calendar",
    description:
      "Days counted in the venue's zone (timeZone) whatever the viewer's clock, a daylight-saving day named, and the answer as a plain date.",
    categories: ["calendar-examples"],
    deps: ["calendar"],
    npm: ["date-fns", "react-day-picker"],
  }),
  block("b-calendar-21", {
    title: "Season Window Calendar",
    description:
      "A read-only season calendar month: a tinted window across the season's days, today filled, up to three dots per day by kind with event tooltips, and a legend.",
    categories: ["calendar-examples"],
    deps: ["calendar", "tooltip", "utils"],
    npm: ["date-fns", "react-day-picker"],
    cssVars: STATUS_CSS_VARS,
  }),
];
