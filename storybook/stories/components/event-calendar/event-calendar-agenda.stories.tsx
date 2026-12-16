import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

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
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";
import {
  EventCalendarAgenda,
  type EventCalendarAgendaProps,
} from "@/components/cilo/event-calendar/event-calendar-agenda";

// One week of plans in UTC, a fixed clock on Wednesday morning, colours from the theme's tokens.
const NOW = new Date("2026-10-28T09:30:00Z");
const at = (day: number, hour: number, minute = 0) =>
  new Date(Date.UTC(2026, 9, day, hour, minute));

const EVENTS: EventData[] = [
  {
    id: "check-in-26",
    title: "Morning check-in",
    start: at(26, 9),
    end: at(26, 9, 15),
  },
  {
    id: "review",
    title: "Sprint demo",
    start: at(27, 13),
    end: at(27, 14, 30),
    color: "var(--chart-2)",
  },
  {
    id: "check-in-28",
    title: "Morning check-in",
    start: at(28, 9),
    end: at(28, 9, 15),
  },
  {
    id: "panel",
    title: "Hiring panel",
    start: at(28, 10),
    end: at(28, 12),
    color: "var(--chart-3)",
  },
  {
    id: "lunch",
    title: "Lunch with Margit",
    start: at(28, 12, 30),
    end: at(28, 13, 30),
    color: "var(--chart-4)",
  },
  {
    id: "offsite",
    title: "Offsite",
    start: at(29, 0),
    end: at(31, 0),
    allDay: true,
    color: "var(--success)",
  },
  {
    id: "yoga",
    title: "Yoga class",
    start: at(29, 15),
    end: at(29, 17),
    tentative: true,
    color: "var(--warning)",
  },
  {
    id: "gutter",
    title: "Gutter check",
    start: at(30, 10),
    end: at(30, 11),
    readOnly: true,
    color: "var(--info)",
  },
  {
    id: "release",
    title: "Release night",
    start: new Date(Date.UTC(2026, 10, 2, 22)),
    end: new Date(Date.UTC(2026, 10, 2, 23)),
    color: "var(--destructive)",
  },
];

function Toolbar() {
  return (
    <div className="border-b">
      <EventCalendarToolbar>
        <EventCalendarTitle render={<h3 />} widest="Oct 28 – Nov 3, 2026" />
        <div className="ms-auto flex items-center gap-1">
          <EventCalendarToday />
          <EventCalendarPrevious />
          <EventCalendarNext />
        </div>
      </EventCalendarToolbar>
    </div>
  );
}

function Live({
  agenda,
  view = "agenda",
  fold = false,
  ...calendar
}: Partial<EventCalendarProps> & {
  agenda?: EventCalendarAgendaProps;
  view?: EventCalendarView;
  fold?: boolean;
}) {
  const [status, setStatus] = React.useState("Press an event.");
  const props = {
    events: EVENTS,
    now: NOW,
    timeZone: "UTC",
    defaultDate: NOW,
    defaultView: view,
    views: [view],
    agendaDays: 7,
    onEventClick: (occurrence: { event: EventData }) =>
      setStatus(`${occurrence.event.title} pressed.`),
    ...calendar,
  } as EventCalendarProps;

  return (
    <div className="flex w-full max-w-4xl flex-col gap-2">
      <div className="flex h-150 w-full flex-col overflow-hidden rounded-xl border bg-background">
        <EventCalendar {...props} className="min-h-0 flex-1">
          <Toolbar />
          <EventCalendarPanel value={view}>
            {fold ? <Folding /> : <EventCalendarAgenda {...agenda} />}
          </EventCalendarPanel>
        </EventCalendar>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Event Calendar/Agenda",
};

export default meta;

type Story = StoryObj;

export const List: Story = { render: () => <Live /> };

export const Columns: Story = {
  name: "Columns (a week)",
  render: () => (
    <Live
      view="week"
      offDays={{ weekdays: [0, 6] }}
      agenda={{ layout: "columns", showEmptyDays: true }}
    />
  ),
};

export const EmptyDays: Story = {
  name: "Empty days",
  render: () => <Live agenda={{ showEmptyDays: true }} />,
};

export const MergedEmptyDays: Story = {
  name: "Empty days merged",
  render: () => <Live agenda={{ showEmptyDays: "merged" }} />,
};

export const HeadsBeside: Story = {
  name: "Heads beside, a slim column",
  render: () => (
    <div className="w-80">
      <Live
        view="week"
        agenda={{
          heads: "beside",
          showEmptyDays: "merged",
          renderEmpty: () => "Free day",
        }}
      />
    </div>
  ),
};

export const NothingPlanned: Story = {
  name: "Nothing planned",
  render: () => (
    <Live
      events={[]}
      agenda={{ renderEmpty: () => "Nothing planned this week." }}
    />
  ),
};

export const OneDayWithNow: Story = {
  name: "One day with now",
  render: () => <Live view="day" agenda={{ showEmptyDays: true }} />,
};

export const RightToLeft: Story = {
  name: "RTL",
  render: () => (
    <div dir="rtl" className="w-full max-w-4xl">
      <Live view="week" agenda={{ layout: "columns", showEmptyDays: true }} />
    </div>
  ),
};

// Columns fold to the list below 48rem: both rendered, one shown by a container query (the hidden twin).
function Folding() {
  return (
    <div className="@container/fold h-full">
      <EventCalendarAgenda
        layout="columns"
        showEmptyDays
        className="@max-3xl/fold:hidden"
      />
      <EventCalendarAgenda showEmptyDays className="@3xl/fold:hidden" />
    </div>
  );
}

export const Fold: Story = {
  render: () => (
    <div className="w-full max-w-4xl resize-x overflow-auto">
      <Live view="week" fold />
    </div>
  ),
};
