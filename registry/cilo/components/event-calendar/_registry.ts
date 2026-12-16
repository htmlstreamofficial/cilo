import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The event calendar's core and its views, one item each: a view depends on the core, never on another view.
// @dnd-kit/core is pinned exactly: the core cancels drags through its sensors, tested on this version.
export const EVENT_CALENDAR_COMPONENT = [
  component("event-calendar", {
    title: "Event Calendar",
    description:
      "An event calendar's core: your events in one time zone, a toolbar and navigation, and the one commit where moves, resizes and new events made by pointer, touch or keyboard are checked.",
    files: ["event-calendar.tsx"],
    deps: ["button", "toggle-group", "utils"],
    npm: [
      "@dnd-kit/core@6.3.1",
      "@date-fns/tz",
      "date-fns",
      "@base-ui/react",
      "class-variance-authority",
    ],
    docs: "Cilo's event calendar pins @dnd-kit/core to exactly 6.3.1, since it cancels a refused grab inside the engine's sensors: if this project had another version, its own drag and drop now runs on 6.3.1. Keep that version when you update other packages.",
  }),
  component("event-calendar-time-grid", {
    title: "Event Calendar Time Grid",
    description:
      "The event calendar's day, days and week view: hours in a scrolling grid, an all-day lane, overlaps side by side, a now line, resources as columns or lanes, drag to move, resize and create.",
    files: ["event-calendar-time-grid.tsx"],
    deps: ["@cilo/event-calendar", "scroll-area", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
  component("event-calendar-month", {
    title: "Event Calendar Month",
    description:
      'The event calendar\'s month view: weeks of day cells, events and multi-day bars in lanes, "N more" opening a popover, off days, drag to another day and grid keys across months.',
    files: ["event-calendar-month.tsx"],
    deps: ["@cilo/event-calendar", "popover", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
  component("event-calendar-agenda", {
    title: "Event Calendar Agenda",
    description:
      "The event calendar's agenda: the range's days in order as a list or as columns, each day's events with their times, a multi-day event once, a now rule, empty days on request.",
    files: ["event-calendar-agenda.tsx"],
    deps: ["@cilo/event-calendar", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
  // Unlike the other views, the year installs on its own, with its own day maths, since
  // a heat grid reads no events, drags nothing and is drawn without a calendar around it.
  component("event-calendar-year", {
    title: "Event Calendar Year",
    description:
      "A year of days as a heat grid, twelve small months or weeks of weekday rows: five levels, closed, pencilled and dimmed days, today and a chosen day. It works on its own, without the calendar.",
    files: ["event-calendar-year.tsx"],
    deps: ["utils"],
    npm: [
      "@date-fns/tz",
      "date-fns",
      "@base-ui/react",
      "class-variance-authority",
    ],
  }),
];
