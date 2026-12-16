"use client";

import * as React from "react";
import { tzOffset } from "@date-fns/tz";
import type { Day, Locale } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Public types

type EventCalendarYearLocale = Locale;
type EventCalendarYearWeekday = Day;
type EventCalendarYearLevel = 0 | 1 | 2 | 3 | 4;
type EventCalendarYearLayout = "months" | "weeks";

interface EventCalendarYearDayState {
  level?: EventCalendarYearLevel;
  label?: string;
  off?: boolean | string;
  tentative?: boolean;
  dim?: boolean;
}

interface EventCalendarYearLabels {
  edge: string;
  offDay: (args: { reason?: string }) => string;
  tentative: string;
}

interface EventCalendarYearFormatContext {
  timeZone: string;
  locale: EventCalendarYearLocale;
  weekStartsOn: EventCalendarYearWeekday;
  labels: EventCalendarYearLabels;
}

interface EventCalendarYearFormatters {
  yearDayLabel: (
    day: Date,
    state: EventCalendarYearDayState,
    ctx: EventCalendarYearFormatContext,
  ) => string;
  weekday: (
    day: Date,
    options: { narrow: boolean },
    ctx: EventCalendarYearFormatContext,
  ) => string;
  yearWeekday: (
    day: Date,
    index: number,
    ctx: EventCalendarYearFormatContext,
  ) => string;
  month: (
    month: Date,
    options: { short: boolean },
    ctx: EventCalendarYearFormatContext,
  ) => string;
  range: (
    range: { from: Date; to: Date },
    ctx: EventCalendarYearFormatContext,
  ) => string;
}

interface EventCalendarYearChangeDetails<R extends string> {
  reason: R;
  event: Event | undefined;
}

type EventCalendarYearSelectReason = "press" | "keyboard";
type EventCalendarYearActiveReason = "pointer" | "focus" | "leave";

interface EventCalendarYearDayInfo {
  day: Date;
  state: EventCalendarYearDayState;
  isToday: boolean;
  isSelected: boolean;
}

interface EventCalendarYearMonthHeaderProps {
  month: Date;
  days: readonly Date[];
  defaultContent: React.ReactNode;
}

// Words

const EVENT_CALENDAR_YEAR_LABELS: EventCalendarYearLabels = {
  edge: "No further in this direction.",
  offDay: ({ reason }) => reason ?? "closed",
  tentative: "tentative",
};

const LABEL_KEYS = Object.keys(
  EVENT_CALENDAR_YEAR_LABELS,
) as (keyof EventCalendarYearLabels)[];

// Intl formatters are costly to build: one per locale, zone and option set.
const FORMATS = new Map<string, Intl.DateTimeFormat>();

function intl(
  ctx: EventCalendarYearFormatContext,
  options: Intl.DateTimeFormatOptions,
) {
  const key = `${ctx.locale.code}\u0001${ctx.timeZone}\u0001${JSON.stringify(options)}`;
  let format = FORMATS.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(ctx.locale.code, {
      ...options,
      timeZone: ctx.timeZone,
    });
    FORMATS.set(key, format);
  }

  return format;
}

const EVENT_CALENDAR_YEAR_FORMATTERS: EventCalendarYearFormatters = {
  yearDayLabel: (day, state, ctx) =>
    [
      intl(ctx, { weekday: "short", month: "short", day: "numeric" }).format(
        day,
      ),
      state.off
        ? ctx.labels.offDay({
            reason: typeof state.off === "string" ? state.off : undefined,
          })
        : "",
      state.label ?? "",
      state.tentative ? ctx.labels.tentative : "",
    ]
      .filter(Boolean)
      .join(", "),
  weekday: (day, { narrow }, ctx) =>
    intl(ctx, { weekday: narrow ? "narrow" : "short" }).format(day),
  yearWeekday: (day, _index, ctx) =>
    intl(ctx, { weekday: "short" }).format(day),
  month: (month, { short }, ctx) =>
    intl(ctx, { month: short ? "short" : "long" }).format(month),
  range: ({ from, to }, ctx) => {
    const format = intl(ctx, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    // Node writes a range's thin spaces, Chromium plain ones: plain, so a server render hydrates.
    return +from === +to
      ? format.format(from)
      : format.formatRange(from, to).replace(/[\u2009\u202f]/g, " ");
  },
};

const FORMATTER_KEYS = Object.keys(
  EVENT_CALENDAR_YEAR_FORMATTERS,
) as (keyof EventCalendarYearFormatters)[];

// The heat helper: an empty day, then four steps of busy by quarters of the most a day can hold.
function getHeatLevel(value: number, max: number): EventCalendarYearLevel {
  const share = max > 0 ? value / max : 0;
  if (!(share > 0)) return 0;
  if (share < 0.25) return 1;
  if (share < 0.5) return 2;

  return share < 0.75 ? 3 : 4;
}

// Dates: integer day keys (days since 1970-01-01 on the wall clock), the year's own small copy

const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;
const QUARTER_MS = 900_000;

interface EventCalendarYearDates {
  timeZone: string;
  weekStartsOn: EventCalendarYearWeekday;
  localDay: (t: number | Date) => number;
  dayStart: (dayKey: number) => Date;
  weekday: (dayKey: number) => number;
  weekStart: (dayKey: number) => number;
  addMonths: (dayKey: number, months: number) => number;
  fields: (dayKey: number) => { year: number; month: number; day: number };
  keyOf: (year: number, month: number, day: number) => number;
}

function floorMod(value: number, by: number) {
  return ((value % by) + by) % by;
}

function keyOfFields(year: number, month: number, day: number) {
  const wall = new Date(0);
  wall.setUTCFullYear(year, month, day);

  return Math.round(wall.getTime() / DAY_MS);
}

function fieldsOfKey(dayKey: number) {
  const wall = new Date(dayKey * DAY_MS);

  return {
    year: wall.getUTCFullYear(),
    month: wall.getUTCMonth(),
    day: wall.getUTCDate(),
  };
}

// Offsets come from the zone alone, so every host agrees; a day starts at its first wall minute.
function createEventCalendarYearDates({
  timeZone,
  weekStartsOn = 0,
}: {
  timeZone: string;
  weekStartsOn?: EventCalendarYearWeekday;
}): EventCalendarYearDates {
  const offsets = new Map<number, number>();
  const starts = new Map<number, Date>();
  const offset = (t: number) => {
    const bucket = Math.floor(t / QUARTER_MS);
    let minutes = offsets.get(bucket);
    if (minutes === undefined) {
      minutes = tzOffset(timeZone, new Date(bucket * QUARTER_MS));
      if (Number.isNaN(minutes)) minutes = 0;
      if (offsets.size > 50_000) offsets.clear();
      offsets.set(bucket, minutes);
    }

    return minutes;
  };
  const wallOf = (t: number) => t + offset(t) * MINUTE_MS;
  const weekday = (dayKey: number) => floorMod(dayKey + 4, 7);
  const dayStart = (dayKey: number) => {
    let start = starts.get(dayKey);
    if (!start) {
      const wall = dayKey * DAY_MS;
      const before = offset(wall - DAY_MS);
      const after = offset(wall + DAY_MS);
      let found: number | null = null;
      for (const each of before === after ? [before] : [before, after]) {
        const candidate = wall - each * MINUTE_MS;
        if (wallOf(candidate) === wall && (found === null || candidate < found))
          found = candidate;
      }
      start = new Date(found ?? wall - before * MINUTE_MS);
      if (starts.size > 5_000) starts.clear();
      starts.set(dayKey, start);
    }

    return start;
  };

  return {
    timeZone,
    weekStartsOn,
    localDay: (t) => Math.floor(wallOf(+t) / DAY_MS),
    dayStart,
    weekday,
    weekStart: (dayKey) => dayKey - floorMod(weekday(dayKey) - weekStartsOn, 7),
    addMonths: (dayKey, months) => {
      const { year, month, day } = fieldsOfKey(dayKey);
      const last = fieldsOfKey(keyOfFields(year, month + months + 1, 0)).day;

      return keyOfFields(year, month + months, Math.min(day, last));
    },
    fields: fieldsOfKey,
    keyOf: keyOfFields,
  };
}

function knownZone(zone: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zone });

    return true;
  } catch {
    return false;
  }
}

// The clock: one store for every year, quantised to 15 minutes (every zone's midnight falls on one).
const clockListeners = new Set<() => void>();
let clockQuarter = Math.floor(Date.now() / QUARTER_MS);
let clockTimer: ReturnType<typeof setInterval> | null = null;

function tickClock() {
  const quarter = Math.floor(Date.now() / QUARTER_MS);
  if (quarter === clockQuarter) return;
  clockQuarter = quarter;
  clockListeners.forEach((listener) => listener());
}

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockListeners.size === 1) {
    tickClock();
    clockTimer = setInterval(tickClock, 60_000);
    document.addEventListener("visibilitychange", tickClock);
    window.addEventListener("focus", tickClock);
  }

  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size) return;
    if (clockTimer !== null) clearInterval(clockTimer);
    clockTimer = null;
    document.removeEventListener("visibilitychange", tickClock);
    window.removeEventListener("focus", tickClock);
  };
}

function clockSnapshot() {
  if (!clockListeners.size) clockQuarter = Math.floor(Date.now() / QUARTER_MS);

  return clockQuarter * QUARTER_MS;
}

const subscribeNothing = () => () => {};
let hostZoneCache: string | null = null;

function hostZone() {
  hostZoneCache ??= Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  return hostZoneCache;
}

const serverZone = () => "UTC";

// Custom properties the year reads, set once on its root; your app overrides any through `style`.
const EVENT_CALENDAR_YEAR_VARS = {
  "--event-calendar-surface": "var(--background)",
  "--event-calendar-heat": "var(--primary)",
  "--event-calendar-heat-track": "var(--muted)",
  "--event-calendar-heat-1": "6%",
  "--event-calendar-heat-2": "22%",
  "--event-calendar-heat-3": "40%",
  "--event-calendar-heat-4": "62%",
  "--event-calendar-heat-5": "84%",
  "--event-calendar-heat-foreground-1": "var(--foreground)",
  "--event-calendar-heat-foreground-2": "var(--foreground)",
  "--event-calendar-heat-foreground-3": "var(--foreground)",
  "--event-calendar-heat-foreground-4": "var(--primary-foreground)",
  "--event-calendar-heat-foreground-5": "var(--primary-foreground)",
  "--event-calendar-year-off": "transparent",
  "--event-calendar-year-off-ring": "var(--border)",
  "--event-calendar-cell": "0.75rem",
  "--event-calendar-cell-gap": "3px",
} as const;

// One day of the year: its heat, closed, pencilled, dim, today and chosen looks.
type EventCalendarYearDayProps = useRender.ComponentProps<"div"> & {
  state?: EventCalendarYearDayState;
  layout?: EventCalendarYearLayout;
  isToday?: boolean;
  isSelected?: boolean;
};

const yearDayVariants = cva(
  "relative flex aspect-square min-w-0 items-center justify-center text-xs tabular-nums focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-solid focus-visible:outline-ring forced-colors:focus-visible:outline-offset-2 data-tentative:outline-1 data-tentative:-outline-offset-1 data-tentative:outline-dashed data-tentative:outline-primary/70 data-today:ring-2 data-today:ring-primary data-today:ring-offset-1 data-today:ring-offset-(--event-calendar-surface) data-selected:ring-2 data-selected:ring-foreground data-selected:ring-offset-1 data-selected:ring-offset-(--event-calendar-surface) data-today:data-selected:ring-primary forced-colors:data-today:outline-1 forced-colors:data-today:outline-solid forced-colors:data-selected:outline-2 forced-colors:data-selected:outline-solid",
  {
    variants: {
      layout: {
        months: "rounded-sm",
        weeks: "rounded-xs",
      },
      fill: {
        none: "text-foreground",
        off: "bg-(--event-calendar-year-off) text-muted-foreground/70 inset-ring inset-ring-(--event-calendar-year-off-ring)",
        dim: "bg-(--event-calendar-heat-track) text-foreground",
        "0": "bg-(--event-calendar-heat)/(--event-calendar-heat-1) text-(--event-calendar-heat-foreground-1)",
        "1": "bg-(--event-calendar-heat)/(--event-calendar-heat-2) text-(--event-calendar-heat-foreground-2)",
        "2": "bg-(--event-calendar-heat)/(--event-calendar-heat-3) text-(--event-calendar-heat-foreground-3)",
        "3": "bg-(--event-calendar-heat)/(--event-calendar-heat-4) text-(--event-calendar-heat-foreground-4)",
        "4": "bg-(--event-calendar-heat)/(--event-calendar-heat-5) text-(--event-calendar-heat-foreground-5)",
      },
    },
  },
);

function fillOf(state: EventCalendarYearDayState | undefined) {
  if (state?.off) return "off";
  if (state?.dim) return "dim";
  if (state?.level === undefined) return "none";

  return String(state.level) as "0" | "1" | "2" | "3" | "4";
}

function EventCalendarYearDay({
  state,
  layout = "months",
  isToday = false,
  isSelected = false,
  render,
  className,
  ...props
}: EventCalendarYearDayProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-year-day",
        "data-layout": layout,
        "data-level": state?.level,
        "data-off": state?.off ? true : undefined,
        "data-tentative": state?.tentative || undefined,
        "data-dim": state?.dim || undefined,
        "data-today": isToday || undefined,
        "data-selected": isSelected ? "true" : undefined,
        className: cn(
          yearDayVariants({ layout, fill: fillOf(state) }),
          className,
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// The year

type EventCalendarYearSelectionProps =
  | { selected: Date | null; defaultSelected?: never }
  | { selected?: undefined; defaultSelected?: Date | null };

type EventCalendarYearOwnProps = {
  layout?: EventCalendarYearLayout;
  year?: number;
  from?: Date;
  to?: Date;
  getDay?: (day: Date) => EventCalendarYearDayState | undefined;
  onSelectedChange?: (
    day: Date,
    details: EventCalendarYearChangeDetails<EventCalendarYearSelectReason>,
  ) => void;
  selectionFollowsFocus?: boolean;
  defaultActiveDay?: Date;
  onActiveDayChange?: (
    day: Date | null,
    details: EventCalendarYearChangeDetails<EventCalendarYearActiveReason>,
  ) => void;
  renderDay?: (
    props: EventCalendarYearDayProps,
    info: EventCalendarYearDayInfo,
  ) => React.ReactElement;
  renderMonthHeader?: (
    props: EventCalendarYearMonthHeaderProps,
  ) => React.ReactNode;
  timeZone?: string;
  now?: Date;
  weekStartsOn?: EventCalendarYearWeekday;
  locale?: EventCalendarYearLocale;
  labels?: Partial<EventCalendarYearLabels>;
  formatters?: Partial<EventCalendarYearFormatters>;
};

type EventCalendarYearProps = Omit<
  useRender.ComponentProps<"div">,
  "children"
> &
  EventCalendarYearOwnProps &
  EventCalendarYearSelectionProps;

// What every cell of one year shares, memoised so a key press redraws only the cells it changes.
interface Shared {
  dates: EventCalendarYearDates;
  ctx: EventCalendarYearFormatContext;
  formatters: EventCalendarYearFormatters;
  states: ReadonlyMap<number, EventCalendarYearDayState>;
  layout: EventCalendarYearLayout;
  todayKey: number | null;
  selectable: boolean;
  renderDay?: EventCalendarYearOwnProps["renderDay"];
}

const NO_STATE: EventCalendarYearDayState = {};
const KEY_ATTR = "data-event-calendar-year-key";

function keyOfTarget(target: EventTarget, root: HTMLElement) {
  const node =
    target instanceof Element
      ? target.closest<HTMLElement>(`[${KEY_ATTR}]`)
      : null;
  if (!node || !root.contains(node)) return null;
  const key = Number(node.getAttribute(KEY_ATTR));

  return Number.isFinite(key) ? key : null;
}

// Arrows step a day or a week (sideways in the weeks layout), Home and End a row, Page keys a month.
function moveYearKey(
  key: number,
  event: React.KeyboardEvent,
  rtl: boolean,
  layout: EventCalendarYearLayout,
  dates: EventCalendarYearDates,
  bounds: { first: number; last: number },
) {
  const forward = rtl ? "ArrowLeft" : "ArrowRight";
  const backward = rtl ? "ArrowRight" : "ArrowLeft";
  const across = layout === "months" ? 1 : 7;
  const down = layout === "months" ? 7 : 1;
  switch (event.key) {
    case forward:
      return key + across;
    case backward:
      return key - across;
    case "ArrowDown":
      return key + down;
    case "ArrowUp":
      return key - down;
    case "PageDown":
      return dates.addMonths(key, 1);
    case "PageUp":
      return dates.addMonths(key, -1);
    case "Home":
    case "End": {
      const toEnd = event.key === "End";
      if (layout === "weeks") {
        const steps = Math.floor(
          (toEnd ? bounds.last - key : key - bounds.first) / 7,
        );

        return key + (toEnd ? 7 : -7) * steps;
      }
      const start = dates.weekStart(key);
      const { year, month } = dates.fields(key);
      const monthFirst = dates.keyOf(year, month, 1);
      const monthLast = dates.keyOf(year, month + 1, 0);

      return toEnd
        ? Math.min(start + 6, monthLast, bounds.last)
        : Math.max(start, monthFirst, bounds.first);
    }
    default:
      return undefined;
  }
}

// Scrolls a weeks layout so a cell clears the sticky weekday column on the inline start.
function revealCell(scroller: HTMLElement, cell: HTMLElement, rtl: boolean) {
  const box = scroller.getBoundingClientRect();
  const rect = cell.getBoundingClientRect();
  const head =
    scroller.querySelector<HTMLElement>("[role=rowheader]")?.offsetWidth ?? 0;
  const start = rtl ? box.right - head : box.left + head;
  if (!rtl && rect.left < start) scroller.scrollLeft -= start - rect.left;
  else if (!rtl && rect.right > box.right)
    scroller.scrollLeft += rect.right - box.right;
  else if (rtl && rect.right > start) scroller.scrollLeft += rect.right - start;
  else if (rtl && rect.left < box.left)
    scroller.scrollLeft -= box.left - rect.left;
}

const yearVariants = cva("@container/event-calendar-year min-w-0");

// A hook's result is frozen for the React Compiler, so the memos below may hold the day maths.
function useYearDates(timeZone: string, weekStartsOn: Day) {
  return React.useMemo(
    () => createEventCalendarYearDates({ timeZone, weekStartsOn }),
    [timeZone, weekStartsOn],
  );
}

// A heat grid of a year or a range of days, as twelve months or as weeks of weekday rows.
function EventCalendarYear({
  layout = "months",
  year,
  from,
  to,
  getDay,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  selectionFollowsFocus = false,
  defaultActiveDay,
  onActiveDayChange,
  renderDay,
  renderMonthHeader,
  timeZone: zoneProp,
  now: nowProp,
  weekStartsOn: weekStartsOnProp,
  locale = enUS,
  labels: labelsProp,
  formatters: formattersProp,
  render,
  className,
  style,
  ref,
  ...props
}: EventCalendarYearProps) {
  const host = React.useSyncExternalStore(
    subscribeNothing,
    hostZone,
    serverZone,
  );
  const wantedZone = zoneProp ?? host;
  const zoneKnown = React.useMemo(() => knownZone(wantedZone), [wantedZone]);
  const timeZone = zoneKnown ? wantedZone : "UTC";
  const weekStartsOn =
    weekStartsOnProp ?? ((locale.options?.weekStartsOn ?? 0) as Day);
  const dates = useYearDates(timeZone, weekStartsOn);
  const fixedNow =
    nowProp instanceof Date && !Number.isNaN(+nowProp) ? +nowProp : null;
  const nowMs = React.useSyncExternalStore(
    fixedNow === null ? subscribeClock : subscribeNothing,
    () => fixedNow ?? clockSnapshot(),
    () => fixedNow,
  );
  const labels = React.useMemo(() => {
    const merged = { ...EVENT_CALENDAR_YEAR_LABELS };
    for (const key of LABEL_KEYS)
      (merged as Record<string, unknown>)[key] =
        labelsProp?.[key] ?? EVENT_CALENDAR_YEAR_LABELS[key];

    return merged;
  }, [labelsProp]);
  const formatters = React.useMemo(() => {
    const merged = { ...EVENT_CALENDAR_YEAR_FORMATTERS };
    for (const key of FORMATTER_KEYS)
      (merged as Record<string, unknown>)[key] =
        formattersProp?.[key] ?? EVENT_CALENDAR_YEAR_FORMATTERS[key];

    return merged;
  }, [formattersProp]);
  const ctx = React.useMemo<EventCalendarYearFormatContext>(
    () => ({ timeZone, locale, weekStartsOn, labels }),
    [timeZone, locale, weekStartsOn, labels],
  );

  const todayKey = nowMs === null ? null : dates.localDay(nowMs);
  const fromKey =
    from instanceof Date && !Number.isNaN(+from) ? dates.localDay(from) : null;
  const toKey =
    to instanceof Date && !Number.isNaN(+to) ? dates.localDay(to) : null;
  // Memo results are frozen for the React Compiler, so the keys read off them stay plain values.
  const bounds = React.useMemo(() => {
    if (fromKey !== null && toKey !== null)
      return {
        first: Math.min(fromKey, toKey),
        last: Math.max(fromKey, toKey),
      };
    const shown =
      year ?? (todayKey === null ? null : dates.fields(todayKey).year);

    return shown === null
      ? null
      : { first: dates.keyOf(shown, 0, 1), last: dates.keyOf(shown, 11, 31) };
  }, [fromKey, toKey, year, todayKey, dates]);
  const first = bounds?.first ?? null;
  const months = React.useMemo(() => {
    const keys: number[] = [];
    if (!bounds || layout !== "months") return keys;
    const firstFields = dates.fields(bounds.first);
    const lastFields = dates.fields(bounds.last);
    for (
      let index = firstFields.year * 12 + firstFields.month;
      index <= lastFields.year * 12 + lastFields.month;
      index += 1
    )
      keys.push(dates.keyOf(Math.floor(index / 12), index % 12, 1));

    return keys;
  }, [bounds, layout, dates]);

  // Selection: the trio, controlled-ness decided at the first render.
  const [controlled] = React.useState(selectedProp !== undefined);
  const [held, setHeld] = React.useState<Date | null>(defaultSelected ?? null);
  const selectedValue = controlled ? (selectedProp ?? null) : held;
  const selectable =
    controlled ||
    defaultSelected !== undefined ||
    onSelectedChange !== undefined;
  const selectedKey =
    selectedValue instanceof Date && !Number.isNaN(+selectedValue)
      ? dates.localDay(selectedValue)
      : null;

  const states = React.useMemo(() => {
    const map = new Map<number, EventCalendarYearDayState>();
    if (!getDay || !bounds) return map;
    for (let key = bounds.first; key <= bounds.last; key += 1) {
      const state = getDay(dates.dayStart(key));
      if (state) map.set(key, state);
    }

    return map;
  }, [getDay, dates, bounds]);

  const inRange = (key: number | null): key is number =>
    key !== null &&
    bounds !== null &&
    key >= bounds.first &&
    key <= bounds.last;
  const [activeKey, setActiveKey] = React.useState<number | null>(null);
  const [pendingFocus, setPendingFocus] = React.useState<{
    key: number;
  } | null>(null);
  const [message, setMessage] = React.useState<{
    text: string;
    seq: number;
  } | null>(null);
  const openKey =
    defaultActiveDay instanceof Date && !Number.isNaN(+defaultActiveDay)
      ? dates.localDay(defaultActiveDay)
      : null;
  // Without a day to open on, the weeks open on the range's latest day, as a rolling year reads.
  let stop: number | null = layout === "weeks" ? (bounds?.last ?? null) : first;
  if (inRange(activeKey)) stop = activeKey;
  else if (inRange(selectedKey)) stop = selectedKey;
  else if (inRange(openKey)) stop = openKey;
  else if (inRange(todayKey)) stop = todayKey;

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const scrollerRef = React.useRef<HTMLDivElement | null>(null);
  const lastActive = React.useRef<number | null>(null);
  const logged = React.useRef(new Set<string>());

  React.useEffect(() => {
    const report = (key: string, text: string) => {
      if (logged.current.has(key)) return;
      logged.current.add(key);
      console.error(text);
    };
    if (!zoneKnown)
      report(
        `zone\u0001${wantedZone}`,
        `EventCalendarYear: "${wantedZone}" is not a time zone this browser knows; UTC is used.`,
      );
    if (controlled !== (selectedProp !== undefined))
      report(
        "selected",
        "EventCalendarYear: selected changed between controlled and uncontrolled after the first render; the first mode is kept.",
      );
  }, [zoneKnown, wantedZone, controlled, selectedProp]);

  React.useLayoutEffect(() => {
    if (!pendingFocus) return;
    const cell = rootRef.current?.querySelector<HTMLElement>(
      `[${KEY_ATTR}="${pendingFocus.key}"]`,
    );
    cell?.focus({ preventScroll: layout === "weeks" });
  }, [pendingFocus, layout]);

  // The weeks open at the inline end, then reveal the stop.
  React.useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (layout !== "weeks" || !scroller || !bounds) return;
    const rtl = getComputedStyle(scroller).direction === "rtl";
    scroller.scrollLeft = rtl ? -scroller.scrollWidth : scroller.scrollWidth;
    const cell = scroller.querySelector<HTMLElement>('[tabindex="0"]');
    if (cell) revealCell(scroller, cell, rtl);
  }, [layout, bounds]);

  const reportActive = (
    key: number | null,
    reason: EventCalendarYearActiveReason,
    event: Event,
  ) => {
    if (lastActive.current === key) return;
    lastActive.current = key;
    onActiveDayChange?.(key === null ? null : dates.dayStart(key), {
      reason,
      event,
    });
  };
  const select = (
    key: number,
    reason: EventCalendarYearSelectReason,
    event: Event,
  ) => {
    if (!selectable || key === selectedKey) return;
    const day = dates.dayStart(key);
    if (!controlled) setHeld(day);
    onSelectedChange?.(day, { reason, event });
  };
  const say = (text: string) => {
    if (text) setMessage((last) => ({ text, seq: (last?.seq ?? 0) + 1 }));
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || !bounds) return;
    const key = keyOfTarget(event.target, event.currentTarget);
    if (key === null) return;
    if (event.key === "Enter" || event.key === " ") {
      if (event.nativeEvent.isComposing || !selectable) return;
      event.preventDefault();
      event.stopPropagation();
      select(key, "keyboard", event.nativeEvent);

      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const rtl = getComputedStyle(event.target as Element).direction === "rtl";
    const next = moveYearKey(key, event, rtl, layout, dates, bounds);
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    if (!inRange(next) || next === key) {
      say(labels.edge);

      return;
    }
    setActiveKey(next);
    setPendingFocus({ key: next });
    if (selectionFollowsFocus) select(next, "keyboard", event.nativeEvent);
  };
  const onFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const key = keyOfTarget(event.target, event.currentTarget);
    if (key === null) return;
    if (key !== activeKey) setActiveKey(key);
    reportActive(key, "focus", event.nativeEvent);
    const scroller = scrollerRef.current;
    if (layout === "weeks" && scroller && event.target instanceof HTMLElement)
      revealCell(
        scroller,
        event.target,
        getComputedStyle(scroller).direction === "rtl",
      );
  };
  const onPointerOver = (event: React.PointerEvent<HTMLDivElement>) => {
    const key = keyOfTarget(event.target, event.currentTarget);
    if (key !== null) reportActive(key, "pointer", event.nativeEvent);
  };
  const onPointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    reportActive(null, "leave", event.nativeEvent);
  };
  const onClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const key = keyOfTarget(event.target, event.currentTarget);
    if (key === null || event.detail > 1) return;
    if (key !== activeKey) setActiveKey(key);
    select(key, "press", event.nativeEvent);
  };

  const shared = React.useMemo<Shared>(
    () => ({
      dates,
      ctx,
      formatters,
      states,
      layout,
      todayKey,
      selectable,
      renderDay,
    }),
    [dates, ctx, formatters, states, layout, todayKey, selectable, renderDay],
  );

  let body: React.ReactNode = null;
  if (bounds && layout === "months") {
    body = (
      <div
        data-slot="event-calendar-year-months"
        className="grid grid-cols-2 gap-x-4 gap-y-5 @3xl/event-calendar-year:grid-cols-3 @3xl/event-calendar-year:gap-x-6 @5xl/event-calendar-year:grid-cols-4"
      >
        {months.map((month) => (
          <YearMonth
            key={month}
            shared={shared}
            month={month}
            bounds={bounds}
            stop={stop}
            selectedKey={selectedKey}
            renderMonthHeader={renderMonthHeader}
          />
        ))}
      </div>
    );
  } else if (bounds) {
    body = (
      <div
        ref={scrollerRef}
        data-slot="event-calendar-year-scroller"
        className="overflow-x-auto pb-1"
      >
        <YearWeeks
          shared={shared}
          bounds={bounds}
          stop={stop}
          selectedKey={selectedKey}
        />
      </div>
    );
  }

  return useRender({
    defaultTagName: "div",
    render,
    ref: ref ? [ref, rootRef] : rootRef,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-year",
        "data-layout": layout,
        className: cn(yearVariants(), className),
        style: { ...EVENT_CALENDAR_YEAR_VARS, ...style },
        children: (
          <>
            <div
              data-slot="event-calendar-year-body"
              onKeyDown={onKeyDown}
              onFocus={onFocus}
              onPointerOver={onPointerOver}
              onPointerLeave={onPointerLeave}
              onClick={onClick}
            >
              {body}
            </div>
            <div role="status" aria-live="polite" className="sr-only">
              {message ? <span key={message.seq}>{message.text}</span> : null}
            </div>
          </>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// One cell, redrawn only when its stop, selection or the year's shared values change.
const YearCell = React.memo(function YearCell({
  shared,
  dayKey,
  isStop,
  isSelected,
}: {
  shared: Shared;
  dayKey: number;
  isStop: boolean;
  isSelected: boolean;
}) {
  const { dates, ctx, formatters, todayKey, selectable, layout } = shared;
  const day = dates.dayStart(dayKey);
  const state = shared.states.get(dayKey) ?? NO_STATE;
  const isToday = dayKey === todayKey;
  const props: EventCalendarYearDayProps = {
    role: "gridcell",
    tabIndex: isStop ? 0 : -1,
    "aria-label": formatters.yearDayLabel(day, state, ctx),
    "aria-selected": selectable ? isSelected : undefined,
    "aria-current": isToday ? "date" : undefined,
    [KEY_ATTR]: dayKey,
    state,
    layout,
    isToday,
    isSelected: selectable && isSelected,
    children:
      layout === "months" ? (
        <span
          aria-hidden
          className="@max-[12rem]/event-calendar-year-month:sr-only"
        >
          {dates.fields(dayKey).day}
        </span>
      ) : undefined,
  } as EventCalendarYearDayProps;
  const info = { day, state, isToday, isSelected: selectable && isSelected };

  return shared.renderDay ? (
    shared.renderDay(props, info)
  ) : (
    <EventCalendarYearDay {...props} />
  );
});

function YearMonth({
  shared,
  month,
  bounds,
  stop,
  selectedKey,
  renderMonthHeader,
}: {
  shared: Shared;
  month: number;
  bounds: { first: number; last: number };
  stop: number | null;
  selectedKey: number | null;
  renderMonthHeader?: EventCalendarYearOwnProps["renderMonthHeader"];
}) {
  const { dates, ctx, formatters } = shared;
  const labelId = React.useId();
  const { year, month: index } = dates.fields(month);
  const monthLast = dates.keyOf(year, index + 1, 0);
  const gridStart = dates.weekStart(month);
  const days = React.useMemo(() => {
    const list: Date[] = [];
    for (let key = month; key <= monthLast; key += 1)
      if (key >= bounds.first && key <= bounds.last)
        list.push(dates.dayStart(key));

    return list;
  }, [dates, month, monthLast, bounds.first, bounds.last]);
  const name = formatters.month(dates.dayStart(month), { short: false }, ctx);
  const initials = Array.from({ length: 7 }, (_, column) =>
    formatters.weekday(
      dates.dayStart(gridStart + column),
      { narrow: true },
      ctx,
    ),
  );

  return (
    <div
      data-slot="event-calendar-year-month"
      className="@container/event-calendar-year-month flex min-w-0 flex-col"
    >
      <div
        id={labelId}
        data-slot="event-calendar-year-month-header"
        className="mb-1.5 flex items-baseline justify-between gap-x-2 text-xs font-medium"
      >
        {renderMonthHeader
          ? renderMonthHeader({
              month: dates.dayStart(month),
              days,
              defaultContent: name,
            })
          : name}
      </div>
      <div
        role="grid"
        aria-labelledby={labelId}
        data-slot="event-calendar-year-grid"
        className="flex flex-col gap-0.5"
      >
        <div
          aria-hidden
          data-slot="event-calendar-year-weekdays"
          className="grid grid-cols-7 gap-0.5 pb-0.5 text-center text-xs text-muted-foreground"
        >
          {initials.map((initial, column) => (
            <span key={column}>{initial}</span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div
            key={row}
            role="row"
            data-slot="event-calendar-year-row"
            className="grid grid-cols-7 gap-0.5"
          >
            {Array.from({ length: 7 }, (_, column) => {
              const key = gridStart + row * 7 + column;
              const drawn =
                key >= month &&
                key <= monthLast &&
                key >= bounds.first &&
                key <= bounds.last;

              return drawn ? (
                <YearCell
                  key={column}
                  shared={shared}
                  dayKey={key}
                  isStop={key === stop}
                  isSelected={key === selectedKey}
                />
              ) : (
                <div key={column} role="gridcell" className="aspect-square" />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function YearWeeks({
  shared,
  bounds,
  stop,
  selectedKey,
}: {
  shared: Shared;
  bounds: { first: number; last: number };
  stop: number | null;
  selectedKey: number | null;
}) {
  const { dates, ctx, formatters } = shared;
  const start = dates.weekStart(bounds.first);
  const weeks = Math.ceil((bounds.last - start + 1) / 7);
  const columns = `2rem repeat(${weeks}, minmax(var(--event-calendar-cell), 1fr))`;
  const months: { column: number; name: string }[] = [];
  for (let week = 0; week < weeks; week += 1)
    for (let row = 0; row < 7; row += 1) {
      const key = start + week * 7 + row;
      if (key < bounds.first || key > bounds.last) continue;
      if (dates.fields(key).day === 1)
        months.push({
          column: week + 2,
          name: formatters.month(dates.dayStart(key), { short: true }, ctx),
        });
    }
  const label = formatters.range(
    { from: dates.dayStart(bounds.first), to: dates.dayStart(bounds.last) },
    ctx,
  );

  return (
    <div
      data-slot="event-calendar-year-weeks"
      className="flex w-max min-w-full flex-col gap-(--event-calendar-cell-gap) text-xs text-muted-foreground"
      style={{ "--event-calendar-year-cols": columns } as React.CSSProperties}
    >
      <div
        aria-hidden
        data-slot="event-calendar-year-months"
        className="grid grid-cols-(--event-calendar-year-cols) gap-x-(--event-calendar-cell-gap)"
      >
        <span className="sticky start-0 z-10 col-start-1 row-start-1 bg-(--event-calendar-surface)" />
        {months.map((month) => (
          <span
            key={month.column}
            className="col-start-(--event-calendar-year-col) row-start-1 w-0 pb-1 whitespace-nowrap"
            style={
              {
                "--event-calendar-year-col": month.column,
              } as React.CSSProperties
            }
          >
            {month.name}
          </span>
        ))}
      </div>
      <div
        role="grid"
        aria-label={label}
        data-slot="event-calendar-year-grid"
        className="flex flex-col gap-(--event-calendar-cell-gap)"
      >
        {Array.from({ length: 7 }, (_, row) => {
          const weekday = dates.dayStart(start + row);
          const short = formatters.yearWeekday(weekday, row, ctx);
          const long = intl(ctx, { weekday: "long" }).format(weekday);

          return (
            <div
              key={row}
              role="row"
              data-slot="event-calendar-year-row"
              className="grid grid-cols-(--event-calendar-year-cols) gap-x-(--event-calendar-cell-gap)"
            >
              <div
                role="rowheader"
                className="sticky start-0 z-10 flex items-center bg-(--event-calendar-surface) pe-1.5 leading-none"
              >
                <span aria-hidden>{short}</span>
                <span className="sr-only">{long}</span>
              </div>
              {Array.from({ length: weeks }, (_, week) => {
                const key = start + week * 7 + row;

                return key >= bounds.first && key <= bounds.last ? (
                  <YearCell
                    key={week}
                    shared={shared}
                    dayKey={key}
                    isStop={key === stop}
                    isSelected={key === selectedKey}
                  />
                ) : (
                  <div key={week} role="gridcell" className="aspect-square" />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export {
  EVENT_CALENDAR_YEAR_FORMATTERS,
  EVENT_CALENDAR_YEAR_LABELS,
  EVENT_CALENDAR_YEAR_VARS,
  EventCalendarYear,
  EventCalendarYearDay,
  createEventCalendarYearDates,
  getHeatLevel,
};

export type {
  EventCalendarYearActiveReason,
  EventCalendarYearChangeDetails,
  EventCalendarYearDates,
  EventCalendarYearDayInfo,
  EventCalendarYearDayProps,
  EventCalendarYearDayState,
  EventCalendarYearFormatContext,
  EventCalendarYearFormatters,
  EventCalendarYearLabels,
  EventCalendarYearLayout,
  EventCalendarYearLevel,
  EventCalendarYearLocale,
  EventCalendarYearMonthHeaderProps,
  EventCalendarYearProps,
  EventCalendarYearSelectReason,
  EventCalendarYearWeekday,
};
