import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { Progress } from "@/components/ui/progress";
import {
  EventCalendar,
  EventCalendarNext,
  EventCalendarPanel,
  EventCalendarPrevious,
  EventCalendarTitle,
  EventCalendarToday,
  EventCalendarToolbar,
  type EventCalendarEvent as EventData,
  type EventCalendarProps,
  type EventCalendarUpdate,
} from "@/components/cilo/event-calendar/event-calendar";
import {
  EventCalendarMonth,
  type EventCalendarMonthProps,
} from "@/components/cilo/event-calendar/event-calendar-month";

// One month of plans in UTC, a fixed clock on Wednesday the 28th, colours from the theme's tokens.
const NOW = new Date("2026-10-28T09:30:00Z");
const at = (day: number, hour: number, minute = 0, month = 9) =>
  new Date(Date.UTC(2026, month, day, hour, minute));

const EVENTS: EventData[] = [
  { id: "start", title: "Project start", start: at(5, 10), end: at(5, 11) },
  {
    id: "conference",
    title: "Design conference",
    start: at(7, 0),
    end: at(10, 0),
    allDay: true,
    color: "var(--info)",
  },
  {
    id: "review",
    title: "Sprint demo",
    start: at(8, 13),
    end: at(8, 14, 30),
    color: "var(--chart-2)",
  },
  {
    id: "check-in-13",
    title: "Morning check-in",
    start: at(13, 9),
    end: at(13, 9, 15),
  },
  {
    id: "panel",
    title: "Hiring panel",
    start: at(14, 10),
    end: at(14, 12),
    color: "var(--chart-3)",
  },
  {
    id: "lunch",
    title: "Lunch with Margit",
    start: at(14, 12, 30),
    end: at(14, 13, 30),
    color: "var(--chart-4)",
  },
  { id: "sync", title: "Vendor sync", start: at(14, 15), end: at(14, 15, 30) },
  {
    id: "look-back",
    title: "Sprint look-back",
    start: at(14, 16),
    end: at(14, 17),
    color: "var(--chart-2)",
  },
  {
    id: "drinks",
    title: "Team drinks",
    start: at(14, 18),
    end: at(14, 20),
    color: "var(--warning)",
  },
  {
    id: "yoga",
    title: "Yoga class",
    start: at(22, 15),
    end: at(22, 17),
    tentative: true,
    color: "var(--warning)",
  },
  {
    id: "offsite",
    title: "Offsite",
    start: at(29, 0),
    end: at(3, 0, 0, 10),
    allDay: true,
    color: "var(--success)",
  },
  {
    id: "gutter",
    title: "Gutter check",
    start: at(27, 10),
    end: at(27, 11),
    readOnly: true,
    color: "var(--info)",
  },
];

function Toolbar() {
  return (
    <div className="border-b">
      <EventCalendarToolbar>
        <EventCalendarTitle render={<h3 />} widest="September 2029" />
        <div className="ms-auto flex items-center gap-1">
          <EventCalendarToday />
          <EventCalendarPrevious />
          <EventCalendarNext />
        </div>
      </EventCalendarToolbar>
    </div>
  );
}

const dayName = (day: Date) =>
  day.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

// The story keeps its events in state, writes back each accepted change and says what happened.
function Live({
  events: initial = EVENTS,
  month,
  editable = true,
  height = "h-150",
  reportDays = false,
  ...calendar
}: Partial<EventCalendarProps> & {
  events?: EventData[];
  month?: EventCalendarMonthProps;
  editable?: boolean;
  height?: "h-150" | "h-auto";
  reportDays?: boolean;
}) {
  const [events, setEvents] = React.useState(initial);
  const [status, setStatus] = React.useState("Drag an event to another day.");
  const commit = (update: EventCalendarUpdate) => {
    setEvents((list) =>
      list.map((each) =>
        each.id === update.event.id
          ? { ...each, start: update.start, end: update.end }
          : each,
      ),
    );
    setStatus(`${update.event.title}: ${update.gesture} by ${update.input}.`);
  };
  const props = {
    events,
    now: NOW,
    timeZone: "UTC",
    defaultDate: NOW,
    defaultView: "month",
    views: ["month"],
    ...(editable
      ? {
          onEventUpdate: commit,
          onDragBlocked: (occurrence: { event: EventData }) =>
            setStatus(`${occurrence.event.title} can't be moved.`),
        }
      : {}),
    ...calendar,
  } as EventCalendarProps;

  return (
    <div className="flex w-full max-w-4xl flex-col gap-2">
      <div
        data-height={height}
        className="flex h-150 w-full flex-col overflow-hidden rounded-xl border bg-background data-[height=h-auto]:h-auto"
      >
        <EventCalendar {...props} className="min-h-0 flex-1">
          <Toolbar />
          <EventCalendarPanel value="month" className="min-h-0 flex-1">
            <EventCalendarMonth
              {...month}
              {...(reportDays
                ? {
                    onDayClick: (day: Date) =>
                      setStatus(`You picked ${dayName(day)}.`),
                  }
                : {})}
            />
          </EventCalendarPanel>
        </EventCalendar>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

// A day's planned hours against an eight-hour day, drawn under the date through renderCell.
function load(occurrences: readonly { start: Date; end: Date }[]) {
  const hours = occurrences.reduce(
    (sum, each) => sum + (+each.end - +each.start) / 3_600_000,
    0,
  );

  return Math.min(100, Math.round((hours / 8) * 100));
}

const meta: Meta = {
  title: "Components/Event Calendar/Month",
};

export default meta;

type Story = StoryObj;

export const Default: Story = { render: () => <Live /> };

export const BarsAndMore: Story = {
  name: "Multi-day bars and N more",
  render: () => <Live month={{ maxEvents: 2 }} />,
};

// The popover lists only the day's hidden events; its chips drag out to another day.
export const MoreOpen: Story = {
  name: "N more open",
  render: () => <Live month={{ maxEvents: 2 }} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      await canvas.findByRole("button", { name: /more on Wednesday, Oct/ }),
    );
  },
};

export const OffDays: Story = {
  name: "Off days with reasons",
  render: () => (
    <Live
      offDays={{
        weekdays: [0, 6],
        isOffDay: (day) =>
          day.getUTCMonth() === 9 && day.getUTCDate() === 12
            ? "Company holiday"
            : false,
      }}
    />
  ),
};

export const DayPress: Story = {
  name: "Day press reported",
  render: () => <Live reportDays />,
};

export const CustomCells: Story = {
  name: "Custom cells",
  render: () => (
    <Live
      month={{
        renderCell: ({ occurrences, defaultContent }) => (
          <>
            {defaultContent}
            <div className="mt-auto px-2 pb-2">
              <Progress
                value={load(occurrences)}
                aria-label="Hours planned"
                className="h-1"
              />
            </div>
          </>
        ),
      }}
    />
  ),
};

export const PerDayChips: Story = {
  name: "Per-day chips",
  render: () => <Live month={{ allDayDisplay: "chips" }} />,
};

export const VariableWeeks: Story = {
  name: "Variable weeks, hidden outside days",
  render: () => (
    <Live
      height="h-auto"
      month={{ fixedWeeks: false, outsideDays: "hidden", scroll: "none" }}
    />
  ),
};

export const ReadOnly: Story = {
  name: "Read-only",
  render: () => <Live editable={false} />,
};

export const RightToLeft: Story = {
  name: "RTL",
  render: () => (
    <div dir="rtl" className="w-full max-w-4xl">
      <Live />
    </div>
  ),
};

// Under 36rem the weekdays take their narrow forms and the chips their titles alone.
export const Narrow: Story = {
  render: () => (
    <div className="w-90">
      <Live month={{ maxEvents: 1 }} />
    </div>
  ),
};
