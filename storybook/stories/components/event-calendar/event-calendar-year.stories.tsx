import * as React from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  EventCalendarYear,
  EventCalendarYearDay,
  getHeatLevel,
  type EventCalendarYearDayState,
  type EventCalendarYearLevel,
} from "@/components/cilo/event-calendar/event-calendar-year";

// A pool's swimmers over 2026 and a rain gauge over the last 52 weeks, in UTC, a fixed clock.
const NOW = new Date("2026-10-28T12:00:00Z");
const DAY_MS = 86_400_000;
const POOL_CAPACITY = 400;
const SERVICE_FROM = Date.UTC(2026, 2, 9);
const SERVICE_TO = Date.UTC(2026, 2, 15);

const iso = (day: Date) => day.toISOString().slice(0, 10);

// A fixed fraction per day and salt, so every load draws the same grid.
function dayFraction(day: Date, salt: number) {
  const n = Math.floor(+day / DAY_MS) * 9301 + salt * 49297;

  return (((n % 233280) + 233280) % 233280) / 233280;
}

// Shut every Monday, and for one week in March while the pool is serviced.
function closedReason(day: Date) {
  if (+day >= SERVICE_FROM && +day <= SERVICE_TO) return "Pool maintenance";

  return day.getUTCDay() === 1 ? "Closed Mondays" : null;
}

function swimmersOn(day: Date) {
  if (closedReason(day)) return null;
  const summer = 0.6 + 0.35 * Math.sin(((day.getUTCMonth() - 3) / 6) * Math.PI);
  const weekend = day.getUTCDay() === 0 || day.getUTCDay() === 6 ? 0.15 : 0;
  const share = Math.min(
    1,
    (summer + weekend) * (0.6 + 0.4 * dayFraction(day, 3)),
  );

  return Math.round(POOL_CAPACITY * share);
}

function poolDay(day: Date): EventCalendarYearDayState {
  const swimmers = swimmersOn(day);
  if (swimmers === null) return { off: closedReason(day) ?? true };

  return {
    level: getHeatLevel(swimmers, POOL_CAPACITY),
    label: `${swimmers} swimmers`,
    tentative: +day > +NOW,
  };
}

function averageSwimmers(days: readonly Date[]) {
  const open = days.flatMap((day) => swimmersOn(day) ?? []);

  return open.length
    ? Math.round(open.reduce((sum, each) => sum + each, 0) / open.length)
    : 0;
}

function Months() {
  const [chosen, setChosen] = React.useState<Date | null>(NOW);
  const [pointed, setPointed] = React.useState<Date | null>(null);
  const shown = pointed ?? chosen;
  const state = shown ? poolDay(shown) : null;

  return (
    <div className="flex w-full max-w-5xl flex-col gap-4 rounded-xl border bg-card p-4">
      <h3 className="text-sm font-medium">Pool swimmers a day, 2026</h3>
      <EventCalendarYear
        year={2026}
        timeZone="UTC"
        now={NOW}
        weekStartsOn={1}
        getDay={poolDay}
        selected={chosen}
        onSelectedChange={setChosen}
        selectionFollowsFocus
        onActiveDayChange={setPointed}
        labels={{ tentative: "forecast" }}
        renderMonthHeader={({ days, defaultContent }) => (
          <>
            <span>{defaultContent}</span>
            <span className="font-normal text-muted-foreground tabular-nums">
              avg {averageSwimmers(days)}
            </span>
          </>
        )}
        style={
          { "--event-calendar-surface": "var(--card)" } as React.CSSProperties
        }
      />
      <p role="status" className="text-sm text-muted-foreground tabular-nums">
        {shown && state
          ? `${iso(shown)}: ${
              typeof state.off === "string"
                ? state.off
                : `${state.label}${state.tentative ? " (forecast)" : ""}`
            }`
          : "Hover or focus a day to read it."}
      </p>
    </div>
  );
}

// The rain gauge: millimetres a day, offline days hollow, a chosen band dims the others.
const TO = new Date(Date.UTC(2026, 9, 28));
const FROM = new Date(+TO - 363 * DAY_MS);
const OFFLINE: Record<string, string> = {
  "2026-02-17": "Gauge offline",
  "2026-02-18": "Gauge offline",
  "2026-06-30": "Battery swap",
};
const RAIN_EDGES = [0, 0.5, 4, 10, 20];
const RAIN_BANDS = ["Dry", "Light rain", "Showers", "Steady rain", "Downpour"];
const INITIALS = ["M", "T", "W", "T", "F", "S", "S"];

function rainOn(day: Date) {
  if (OFFLINE[iso(day)]) return null;
  const roll = dayFraction(day, 11);
  if (roll < 0.55) return 0;

  return Math.round(((roll - 0.55) / 0.45) ** 2 * 300) / 10;
}

function rainLevel(mm: number) {
  return (RAIN_EDGES.filter((edge) => mm >= edge).length -
    1) as EventCalendarYearLevel;
}

const tip = TooltipPrimitive.createHandle<string>();

function Weeks({ rtl = false }: { rtl?: boolean }) {
  const [band, setBand] = React.useState<number | null>(null);
  const getDay = React.useCallback(
    (day: Date): EventCalendarYearDayState => {
      const mm = rainOn(day);
      if (mm === null) return { off: OFFLINE[iso(day)] };
      const level = rainLevel(mm);

      return {
        level,
        label: `${mm} mm`,
        dim: band !== null && level !== band,
      };
    },
    [band],
  );

  return (
    <div
      dir={rtl ? "rtl" : undefined}
      className="flex w-full max-w-5xl flex-col gap-4 rounded-xl border bg-card p-4"
    >
      <h3 className="text-sm font-medium">Rain, every day for 52 weeks</h3>
      <TooltipProvider>
        <EventCalendarYear
          layout="weeks"
          from={FROM}
          to={TO}
          timeZone="UTC"
          now={NOW}
          weekStartsOn={1}
          getDay={getDay}
          formatters={{ yearWeekday: (_day, index) => INITIALS[index] ?? "" }}
          renderDay={(props, { day, state }) => (
            <TooltipTrigger
              handle={tip}
              payload={`${iso(day)}: ${typeof state.off === "string" ? state.off : state.label}`}
              render={<EventCalendarYearDay {...props} />}
            />
          )}
          style={
            {
              "--event-calendar-surface": "var(--card)",
              "--event-calendar-heat": "var(--chart-2)",
            } as React.CSSProperties
          }
        />
        <Tooltip handle={tip}>
          {({ payload }) => (
            <TooltipContent>
              {typeof payload === "string" ? payload : null}
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
      <ToggleGroup
        aria-label="Highlight a band"
        variant="outline"
        size="sm"
        value={band === null ? [] : [String(band)]}
        onValueChange={(value) =>
          setBand(value[0] === undefined ? null : Number(value[0]))
        }
      >
        {RAIN_BANDS.map((label, index) => (
          <ToggleGroupItem key={label} value={String(index)}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

// Every state the component draws, one October.
const STATE_DAYS: Record<number, EventCalendarYearDayState> = {
  5: { level: 0, label: "level 0" },
  6: { level: 1, label: "level 1" },
  7: { level: 2, label: "level 2" },
  8: { level: 3, label: "level 3" },
  9: { level: 4, label: "level 4" },
  12: { off: "Closed for repairs" },
  13: { level: 2, tentative: true },
  14: { level: 4, dim: true },
  15: { level: 3, dim: true },
};

const meta: Meta = {
  title: "Components/Event Calendar/Year",
};

export default meta;

type Story = StoryObj;

export const MonthsHeat: Story = {
  name: "Months heat grid with selection and readout",
  render: () => <Months />,
};

export const WeeksHeat: Story = {
  name: "Weeks heat grid (rolling 52 weeks)",
  render: () => <Weeks />,
};

export const States: Story = {
  render: () => (
    <div className="flex w-full max-w-xs flex-col gap-3 rounded-xl border bg-card p-4">
      <h3 className="text-sm font-medium">
        Levels 0 to 4, off, tentative, dim, today and chosen
      </h3>
      <EventCalendarYear
        from={new Date(Date.UTC(2026, 9, 1))}
        to={new Date(Date.UTC(2026, 9, 31))}
        timeZone="UTC"
        now={NOW}
        weekStartsOn={1}
        getDay={(day) => STATE_DAYS[day.getUTCDate()]}
        defaultSelected={new Date(Date.UTC(2026, 9, 20))}
        style={
          { "--event-calendar-surface": "var(--card)" } as React.CSSProperties
        }
      />
    </div>
  ),
};

export const RightToLeft: Story = {
  name: "RTL",
  render: () => (
    <div dir="rtl" className="flex w-full max-w-5xl flex-col gap-6">
      <Months />
      <Weeks rtl />
    </div>
  ),
};

export const Narrow: Story = {
  name: "Narrow (390px: numbers hidden under 12rem a month)",
  render: () => (
    <div className="w-full max-w-sm">
      <Months />
    </div>
  ),
};
