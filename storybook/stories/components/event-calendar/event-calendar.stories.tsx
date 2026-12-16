import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { TZDate } from "@date-fns/tz";
import { de } from "date-fns/locale/de";
import { enGB } from "date-fns/locale/en-GB";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  EventCalendar,
  EventCalendarNext,
  EventCalendarPanel,
  EventCalendarPrevious,
  EventCalendarTitle,
  EventCalendarToday,
  EventCalendarToolbar,
  EventCalendarViewSwitch,
  useEventCalendarNow,
  useEventCalendarView,
  type EventCalendarEvent as EventData,
  type EventCalendarLabels,
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";
import { EventCalendarAgenda } from "@/components/cilo/event-calendar/event-calendar-agenda";
import { EventCalendarMonth } from "@/components/cilo/event-calendar/event-calendar-month";
import { EventCalendarTimeGrid } from "@/components/cilo/event-calendar/event-calendar-time-grid";

// Each view on its part: day, days and week on the time grid, month on the month, agenda on the agenda.
const NOW = new Date("2026-10-28T09:30:00Z");
const at = (day: number, hour: number, minute = 0) =>
  new Date(Date.UTC(2026, 9, day, hour, minute));

const EVENTS: EventData[] = [
  {
    id: "standup",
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
    id: "yoga",
    title: "Yoga class",
    start: at(28, 15),
    end: at(28, 17),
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
];

const VIEWS: EventCalendarView[] = ["day", "days", "week", "month", "agenda"];
const GRID_VIEWS: EventCalendarView[] = ["day", "days", "week"];

function Views() {
  return (
    <>
      <EventCalendarPanel value={GRID_VIEWS}>
        <EventCalendarTimeGrid />
      </EventCalendarPanel>
      <EventCalendarPanel value="month">
        <EventCalendarMonth />
      </EventCalendarPanel>
      <EventCalendarPanel value="agenda">
        <EventCalendarAgenda />
      </EventCalendarPanel>
    </>
  );
}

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
    <div className="flex h-150 w-full max-w-2xl flex-col overflow-hidden rounded-xl border bg-background *:min-h-0 *:flex-1">
      {children}
    </div>
  );
}

function Default() {
  return (
    <div className="flex h-150 w-full max-w-2xl flex-col overflow-hidden rounded-xl border bg-background">
      <EventCalendar
        events={EVENTS}
        now={NOW}
        timeZone="UTC"
        defaultView="week"
        views={VIEWS}
        className="min-h-0 flex-1"
      >
        <Toolbar />
        <Views />
      </EventCalendar>
    </div>
  );
}

function Controlled() {
  const [date, setDate] = React.useState(NOW);
  const [view, setView] = React.useState<EventCalendarView>("week");

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setDate(new Date("2026-12-24T00:00:00Z"))}
        >
          Go to Christmas Eve
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setView(view === "week" ? "month" : "week")}
        >
          Show {view === "week" ? "the month" : "the week"}
        </Button>
        <span role="status" className="text-sm text-muted-foreground">
          {view}, {date.toISOString().slice(0, 10)}
        </span>
      </div>
      <Frame>
        <EventCalendar
          events={EVENTS}
          now={NOW}
          timeZone="UTC"
          views={VIEWS}
          view={view}
          onViewChange={setView}
          date={date}
          onDateChange={setDate}
        >
          <Toolbar />
          <Views />
        </EventCalendar>
      </Frame>
    </div>
  );
}

// Your own controls through the hooks: a menu of views and a segmented capsule.
function ViewMenu() {
  const { view, views, dayCount, setView } = useEventCalendarView();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        {view === "days" ? `${dayCount} days` : view}
        <IconPlaceholder
          lucide="ChevronDownIcon"
          tabler="IconChevronDown"
          hugeicons="ArrowDown01Icon"
          phosphor="CaretDownIcon"
          remixicon="RiArrowDownSLine"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={view}
          onValueChange={(next) => setView(next as EventCalendarView)}
        >
          {views.map((each) => (
            <DropdownMenuRadioItem key={each} value={each}>
              {each === "days" ? `${dayCount} days` : each}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Capsule() {
  const { view, views, setView } = useEventCalendarView();

  return (
    <ToggleGroup
      aria-label="View"
      value={[view]}
      onValueChange={(value) =>
        value[0] && setView(value[0] as EventCalendarView)
      }
    >
      {views.map((each) => (
        <ToggleGroupItem key={each} value={each} size="sm">
          {each.charAt(0).toUpperCase() + each.slice(1)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function CustomToolbar() {
  return (
    <Frame>
      <EventCalendar
        events={EVENTS}
        now={NOW}
        timeZone="UTC"
        views={["day", "week", "month"]}
      >
        <div className="border-b">
          <EventCalendarToolbar>
            <EventCalendarTitle />
            <div className="ms-auto flex items-center gap-2">
              <Capsule />
              <ViewMenu />
            </div>
          </EventCalendarToolbar>
        </div>
        <Views />
      </EventCalendar>
    </Frame>
  );
}

const GERMAN: Partial<EventCalendarLabels> = {
  today: "Heute",
  previous: ({ view }) => (view === "week" ? "Vorherige Woche" : "Zurück"),
  next: ({ view }) => (view === "week" ? "Nächste Woche" : "Weiter"),
  view: "Ansicht",
  views: ({ view, dayCount }) =>
    ({
      day: "Tag",
      days: `${dayCount} Tage`,
      week: "Woche",
      month: "Monat",
      agenda: "Liste",
    })[view],
  allDay: "Ganztägig",
  readOnly: "schreibgeschützt",
  tentative: "vorläufig",
};

// An all-day event starts at midnight in the calendar's own zone: Berlin's copy keeps the same dates.
const berlinDay = (date: Date) =>
  new TZDate(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
    "Europe/Berlin",
  );
const BERLIN_EVENTS = EVENTS.map((event) =>
  event.allDay
    ? { ...event, start: berlinDay(event.start), end: berlinDay(event.end) }
    : event,
);

function LabelsAndLocale() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Frame>
        <EventCalendar
          events={EVENTS}
          now={NOW}
          timeZone="Europe/London"
          locale={enGB}
          views={["week", "month"]}
        >
          <Toolbar />
          <Views />
        </EventCalendar>
      </Frame>
      <Frame>
        <EventCalendar
          events={BERLIN_EVENTS}
          now={NOW}
          timeZone="Europe/Berlin"
          locale={de}
          labels={GERMAN}
          views={["week", "month"]}
        >
          <Toolbar />
          <Views />
        </EventCalendar>
      </Frame>
    </div>
  );
}

// Previous and Next turn natively disabled at a bound; the focus a press dropped goes to the other.
function Bounds() {
  return (
    <Frame>
      <EventCalendar
        events={EVENTS}
        now={NOW}
        timeZone="UTC"
        minDate={new Date("2026-10-19T00:00:00Z")}
        maxDate={new Date("2026-11-08T00:00:00Z")}
      >
        <Toolbar />
        <Views />
      </EventCalendar>
    </Frame>
  );
}

// Below 32rem the week folds to a day; a view chosen while folded holds until the width crosses back.
function WidthFold() {
  return (
    <div className="flex h-150 w-full max-w-2xl resize-x flex-col overflow-auto rounded-xl border bg-background *:min-h-0 *:flex-1">
      <EventCalendar
        events={EVENTS}
        now={NOW}
        timeZone="UTC"
        views={["day", "week"]}
        collapse={{ below: 512, view: "day" }}
      >
        <Toolbar />
        <Views />
      </EventCalendar>
    </div>
  );
}

function Clock() {
  const now = useEventCalendarNow();

  return (
    <p role="status" className="px-4 pb-3 text-muted-foreground">
      {now
        ? `Now ${now.toISOString().slice(11, 16)} UTC`
        : "Waiting for the clock"}
    </p>
  );
}

function Clocks() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="w-full rounded-xl border bg-background">
        <EventCalendar
          events={EVENTS}
          now={NOW}
          timeZone="UTC"
          defaultView="day"
        >
          <Toolbar />
          <Clock />
        </EventCalendar>
      </div>
      <div className="w-full rounded-xl border bg-background">
        <EventCalendar events={EVENTS} timeZone="UTC" defaultView="day">
          <Toolbar />
          <Clock />
        </EventCalendar>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Event Calendar/Core",
};

export default meta;

type Story = StoryObj;

export const DefaultStory: Story = {
  name: "Default",
  render: () => <Default />,
};

export const ControlledStory: Story = {
  name: "Controlled",
  render: () => <Controlled />,
};

export const CustomToolbarStory: Story = {
  name: "Custom toolbar",
  render: () => <CustomToolbar />,
};

export const LabelsAndLocaleStory: Story = {
  name: "Labels and locale",
  render: () => <LabelsAndLocale />,
};

export const BoundsStory: Story = { name: "Bounds", render: () => <Bounds /> };

export const WidthFoldStory: Story = {
  name: "Width fold",
  render: () => <WidthFold />,
};

export const ClocksStory: Story = {
  name: "Fixed clock vs live clock",
  render: () => <Clocks />,
};
