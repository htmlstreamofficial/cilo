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
  EventCalendarViewSwitch,
  type EventCalendarEvent as EventData,
  type EventCalendarProps,
  type EventCalendarResource,
  type EventCalendarUpdate,
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";
import {
  EventCalendarTimeGrid,
  type EventCalendarTimeGridProps,
} from "@/components/cilo/event-calendar/event-calendar-time-grid";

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
    id: "check-in-27",
    title: "Morning check-in",
    start: at(27, 9),
    end: at(27, 9, 15),
  },
  {
    id: "check-in-28",
    title: "Morning check-in",
    start: at(28, 9),
    end: at(28, 9, 15),
  },
  {
    id: "review",
    title: "Sprint demo",
    start: at(27, 13),
    end: at(27, 14, 30),
    color: "var(--chart-2)",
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
    start: at(28, 11, 30),
    end: at(28, 12, 30),
    color: "var(--chart-4)",
  },
  {
    id: "sync",
    title: "Vendor sync",
    start: at(28, 10, 30),
    end: at(28, 11),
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
    id: "offsite",
    title: "Offsite",
    start: at(29, 0),
    end: at(31, 0),
    allDay: true,
    color: "var(--success)",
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
    start: at(28, 22),
    end: at(29, 0),
    color: "var(--destructive)",
  },
];

const ROOMS: EventCalendarResource[] = [
  { id: "north", title: "North room" },
  { id: "south", title: "South room" },
  { id: "attic", title: "Attic" },
];

const ROOM_EVENTS: EventData[] = [
  {
    id: "r1",
    title: "Board prep",
    start: at(28, 9),
    end: at(28, 10, 30),
    resourceId: "north",
  },
  {
    id: "r2",
    title: "Sales call",
    start: at(28, 11),
    end: at(28, 12),
    resourceId: "south",
    color: "var(--chart-2)",
  },
  {
    id: "r3",
    title: "Sketching session",
    start: at(28, 13),
    end: at(28, 16),
    resourceId: "attic",
    color: "var(--chart-4)",
  },
  {
    id: "r4",
    title: "Carpet cleaning",
    start: at(28, 0),
    end: at(29, 0),
    allDay: true,
    resourceId: "attic",
    color: "var(--info)",
  },
  {
    id: "r5",
    title: "Roadmap chat",
    start: at(27, 14),
    end: at(27, 15),
    resourceId: "south",
    color: "var(--chart-3)",
  },
];

const PEOPLE: EventCalendarResource[] = [
  { id: "margit", title: "Margit" },
  { id: "lorcan", title: "Lorcan" },
];

const PEOPLE_EVENTS: EventData[] = [
  {
    id: "p1",
    title: "Brake job",
    start: at(26, 9),
    end: at(26, 12),
    resourceId: "margit",
  },
  {
    id: "p2",
    title: "Oil change",
    start: at(26, 10),
    end: at(26, 11),
    resourceId: "lorcan",
    color: "var(--chart-2)",
  },
  {
    id: "p3",
    title: "Tyre swap",
    start: at(28, 13),
    end: at(28, 15),
    resourceId: "lorcan",
    color: "var(--chart-4)",
  },
  {
    id: "p4",
    title: "Course day",
    start: at(29, 0),
    end: at(31, 0),
    allDay: true,
    resourceId: "margit",
    color: "var(--success)",
  },
];

const TIME_GRID_VIEWS: EventCalendarView[] = ["day", "days", "week"];

function Toolbar() {
  return (
    <div className="border-b">
      <EventCalendarToolbar>
        <EventCalendarTitle render={<h3 />} widest="Wednesday, September 23" />
        <div className="ms-auto flex items-center gap-1">
          <EventCalendarToday />
          <EventCalendarPrevious />
          <EventCalendarNext />
        </div>
        <EventCalendarViewSwitch variant="outline" size="sm" />
      </EventCalendarToolbar>
    </div>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-150 w-full max-w-4xl flex-col overflow-hidden rounded-xl border bg-background">
      {children}
    </div>
  );
}

// Hours counted from the start's own midnight, so an end past midnight reads as past 22:00.
function outsideOpenHours({ start, end }: { start: Date; end: Date }) {
  const midnight = Date.UTC(
    start.getUTCFullYear(),
    start.getUTCMonth(),
    start.getUTCDate(),
  );

  return (
    (+start - midnight) / 3_600_000 < 7 || (+end - midnight) / 3_600_000 > 22
  );
}

// The story keeps its events in state, writes back each accepted change and says what happened.
function Live({
  events: initial = EVENTS,
  grid,
  editable = true,
  ...calendar
}: Partial<EventCalendarProps> & {
  events?: EventData[];
  grid?: EventCalendarTimeGridProps;
  editable?: boolean;
}) {
  const [events, setEvents] = React.useState(initial);
  const [status, setStatus] = React.useState(
    "Drag an event, or drag on an empty hour.",
  );
  const commit = (update: EventCalendarUpdate) => {
    setEvents((list) =>
      list.map((each) =>
        each.id === update.event.id
          ? {
              ...each,
              start: update.start,
              end: update.end,
              allDay: update.allDay,
              resourceId: update.resourceId,
            }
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
    defaultView: "week",
    views: TIME_GRID_VIEWS,
    ...(editable
      ? {
          onEventUpdate: commit,
          canDropEvent: (update: EventCalendarUpdate) =>
            !update.allDay && outsideOpenHours(update)
              ? "outside 7:00-22:00"
              : true,
          onDropRefused: (
            update: EventCalendarUpdate,
            { reason }: { reason?: string },
          ) =>
            setStatus(
              `Didn't move ${update.event.title}: ${reason ?? "no room there"}.`,
            ),
          onDragBlocked: (occurrence: { event: EventData }) =>
            setStatus(`${occurrence.event.title} can't be moved.`),
          onSlotSelect: (slot: {
            start: Date;
            end: Date;
            resourceId: string | undefined;
          }) => {
            setEvents((list) => [
              ...list,
              {
                id: `new-${list.length}`,
                title: "Draft event",
                start: slot.start,
                end: slot.end,
                resourceId: slot.resourceId,
              },
            ]);
            setStatus("Added a draft event.");
          },
        }
      : {}),
    ...calendar,
  } as EventCalendarProps;

  return (
    <div className="flex w-full max-w-4xl flex-col gap-2">
      <Frame>
        <EventCalendar {...props} className="min-h-0 flex-1">
          <Toolbar />
          <EventCalendarPanel value={TIME_GRID_VIEWS}>
            <EventCalendarTimeGrid {...grid} />
          </EventCalendarPanel>
        </EventCalendar>
      </Frame>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

function workHours(day: Date) {
  const weekday = day.getUTCDay();
  if (weekday === 6) return [{ start: 600, end: 840 }];

  return [{ start: 540, end: 1080 }];
}

function roomHours(_day: Date, resource?: EventCalendarResource) {
  return resource?.id === "attic"
    ? [{ start: 720, end: 1200 }]
    : [{ start: 480, end: 1080 }];
}

const meta: Meta = {
  title: "Components/Event Calendar/Time Grid",
};

export default meta;

type Story = StoryObj;

export const Week: Story = { render: () => <Live /> };

export const Day: Story = { render: () => <Live defaultView="day" /> };

export const ThreeDays: Story = {
  name: "Three days",
  render: () => <Live defaultView="days" dayCount={3} />,
};

export const WorkWeek: Story = {
  name: "Hidden Sunday, 08:00-23:00, open hours",
  render: () => (
    <Live
      hiddenDays={[0]}
      grid={{ dayStart: 480, dayEnd: 1380, openHours: workHours }}
    />
  ),
};

export const OverlapColumns: Story = {
  name: "Overlap columns",
  render: () => <Live defaultView="day" />,
};

export const OverlapCascade: Story = {
  name: "Overlap cascade",
  render: () => <Live defaultView="day" grid={{ overlap: "cascade" }} />,
};

export const AllDayOnly: Story = {
  name: "All-day only",
  render: () => <Live grid={{ allDay: "only" }} />,
};

export const NoAllDayLane: Story = {
  name: "No all-day lane",
  render: () => <Live grid={{ allDay: "hide" }} />,
};

export const ResourcesColumns: Story = {
  name: "Resources as columns",
  render: () => (
    <Live
      defaultView="day"
      events={ROOM_EVENTS}
      grid={{
        resources: ROOMS,
        openHours: roomHours,
        renderResourceHeader: ({ resource }) => (
          <span className="font-medium">{resource.title}</span>
        ),
      }}
    />
  ),
};

export const ResourcesColumnsWeek: Story = {
  name: "Resources as columns, a week",
  render: () => <Live events={ROOM_EVENTS} grid={{ resources: ROOMS }} />,
};

export const ResourcesLanes: Story = {
  name: "Resources as lanes",
  render: () => (
    <Live
      events={PEOPLE_EVENTS}
      grid={{
        resources: PEOPLE,
        resourceLayout: "lanes",
        renderDayHeader: ({ defaultContent, resources }) => (
          <span className="flex min-w-0 items-center gap-2">
            {defaultContent}
            <span className="truncate font-normal text-muted-foreground">
              {resources.map((person) => person.title).join(" · ")}
            </span>
          </span>
        ),
      }}
    />
  ),
};

export const ReadOnly: Story = {
  name: "Read-only",
  render: () => <Live editable={false} />,
};

export const NaturalHeight: Story = {
  name: "Natural height",
  render: () => (
    <div className="w-full max-w-4xl rounded-xl border bg-background">
      <EventCalendar
        events={EVENTS}
        now={NOW}
        timeZone="UTC"
        defaultView="days"
        dayCount={3}
        views={TIME_GRID_VIEWS}
      >
        <Toolbar />
        <EventCalendarPanel value={TIME_GRID_VIEWS}>
          <EventCalendarTimeGrid scroll="none" dayStart={480} dayEnd={1080} />
        </EventCalendarPanel>
      </EventCalendar>
    </div>
  ),
};

export const NowOnToday: Story = {
  name: "Now line on today only",
  render: () => <Live grid={{ nowIndicator: "today" }} />,
};

export const FallBack: Story = {
  name: "DST week (New York, 1 Nov 2026)",
  render: () => (
    <Live
      timeZone="America/New_York"
      now={new Date("2026-11-01T15:00:00Z")}
      defaultDate={new Date("2026-11-01T15:00:00Z")}
      events={[
        {
          id: "fold",
          title: "Night shift",
          start: new Date("2026-11-01T04:30:00Z"),
          end: new Date("2026-11-01T08:30:00Z"),
        },
        {
          id: "after",
          title: "Brunch",
          start: new Date("2026-11-01T16:00:00Z"),
          end: new Date("2026-11-01T17:30:00Z"),
          color: "var(--chart-2)",
        },
      ]}
      grid={{ scrollToTime: 0 }}
    />
  ),
};

export const MidnightGap: Story = {
  name: "Midnight-gap week (Santiago, 6 Sep 2026)",
  render: () => (
    <Live
      timeZone="America/Santiago"
      now={new Date("2026-09-06T15:00:00Z")}
      defaultDate={new Date("2026-09-06T15:00:00Z")}
      events={[
        {
          id: "early",
          title: "Early run",
          start: new Date("2026-09-06T05:00:00Z"),
          end: new Date("2026-09-06T06:30:00Z"),
        },
      ]}
      grid={{ scrollToTime: 0 }}
    />
  ),
};

export const RightToLeft: Story = {
  name: "RTL",
  render: () => (
    <div dir="rtl" className="w-full max-w-4xl">
      <Live />
    </div>
  ),
};

// Below 32rem the week folds to a day; the narrow gutter takes over under the grid's own sm width.
export const NarrowFold: Story = {
  name: "Narrow fold",
  render: () => (
    <div className="w-90">
      <Live collapse={{ below: 512, view: "day" }} />
    </div>
  ),
};
