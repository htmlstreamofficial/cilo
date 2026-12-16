"use client";

import * as React from "react";
import { createPortal, flushSync } from "react-dom";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  TraversalOrder,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type Collision,
  type CollisionDetection,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
  type KeyboardCoordinateGetter,
  type KeyboardSensorOptions,
  type Modifier,
  type MouseSensorOptions,
  type SensorContext,
  type SensorProps,
  type TouchSensorOptions,
} from "@dnd-kit/core";
import { tzOffset } from "@date-fns/tz";
import type { Day, Locale } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Public types

type EventCalendarView = "day" | "days" | "week" | "month" | "agenda";

// Half-open: start is the first instant inside, end the first instant after.
interface EventCalendarRange {
  start: Date;
  end: Date;
}

interface EventCalendarEvent<TData = unknown> {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  color?: string;
  resourceId?: string;
  readOnly?: boolean;
  tentative?: boolean;
  data?: TData;
}

interface EventCalendarResource {
  id: string;
  title: string;
}

// Every view and callback deals in occurrences: today one per event, keyed by the event's id.
interface EventCalendarOccurrence<TData = unknown> {
  key: string;
  event: EventCalendarEvent<TData>;
  start: Date;
  end: Date;
  allDay: boolean;
}

type EventCalendarGesture = "move" | "resize-start" | "resize-end";
type EventCalendarInput = "pointer" | "touch" | "keyboard";

interface EventCalendarUpdate<TData = unknown> {
  occurrence: EventCalendarOccurrence<TData>;
  event: EventCalendarEvent<TData>;
  start: Date;
  end: Date;
  allDay: boolean;
  resourceId: string | undefined;
  gesture: EventCalendarGesture;
  input: EventCalendarInput;
}

interface EventCalendarSlot {
  start: Date;
  end: Date;
  allDay: false;
  resourceId: string | undefined;
  input: EventCalendarInput;
}

// A blocked grab comes from a pointer or touch: the keyboard never picks up a chip that cannot move.
interface EventCalendarBlockedDetails {
  gesture: "move" | "resize";
  reason: "read-only" | "interactions-off";
  input: "pointer" | "touch";
}

// A drop the calendar refused: canDropEvent's reason, or none for its own bounds.
interface EventCalendarRefusedDetails {
  reason: string | undefined;
}

interface EventCalendarChangeDetails<R extends string> {
  reason: R;
  event: Event | undefined;
}

type EventCalendarDateReason =
  "previous" | "next" | "today" | "goto" | "keyboard" | "bounds";
type EventCalendarViewReason = "switch" | "fold" | "api";

interface EventCalendarOffDays {
  weekdays?: readonly number[];
  dates?: readonly Date[];
  isOffDay?: (day: Date) => boolean | string;
}

// date-fns's types under the calendar's names, so a part imports nothing from date-fns.
type EventCalendarLocale = Locale;
type EventCalendarWeekday = Day;

interface EventCalendarInteractions {
  move?: boolean;
  resize?: boolean;
  create?: boolean;
}

interface EventCalendarCollapse {
  below: number;
  view: EventCalendarView;
}

interface EventCalendarActions {
  focusEvent(id: string): void;
  focusDay(day: Date): void;
  scrollToTime(minutes: number): void;
  announce(text: string): void;
  cancelDrag(): void;
}

interface EventCalendarRangeChange {
  view: EventCalendarView;
  activeRange: EventCalendarRange;
  visibleRange: EventCalendarRange;
}

interface EventCalendarLabels {
  today: string;
  previous: (args: { view: EventCalendarView }) => string;
  next: (args: { view: EventCalendarView }) => string;
  view: string;
  views: (args: { view: EventCalendarView; dayCount: number }) => string;
  allDay: string;
  more: (args: { count: number }) => string;
  moreLabel: (args: { count: number; day: string }) => string;
  noEvents: string;
  events: (args: { count: number }) => string;
  continues: string;
  readOnly: string;
  tentative: string;
  eventRole: string;
  instructions: (args: {
    layout: "time" | "lane" | "month";
    resize: boolean;
  }) => string;
  createInstructions: string;
  pickedUp: (args: { label: string }) => string;
  over: (args: { label: string; refused?: string }) => string;
  moved: (args: { label: string }) => string;
  resized: (args: { label: string }) => string;
  refused: (args: { reason?: string }) => string;
  hint: (args: { reason?: string }) => string;
  cancelled: (args: { title: string }) => string;
  draft: (args: { label: string }) => string;
  draftCancelled: string;
  created: (args: { label: string }) => string;
  edge: string;
  offDay: (args: { reason?: string }) => string;
  now: (args: { time: string; part: "time-grid" | "agenda" }) => string;
}

interface EventCalendarFormatContext {
  timeZone: string;
  locale: EventCalendarLocale;
  weekStartsOn: EventCalendarWeekday;
  labels: EventCalendarLabels;
}

interface EventCalendarTitleArgs {
  view: EventCalendarView;
  date: Date;
  activeRange: EventCalendarRange;
  visibleDays: readonly Date[];
}

interface EventCalendarFormatters {
  title: (
    args: EventCalendarTitleArgs,
    ctx: EventCalendarFormatContext,
  ) => string;
  dayHeader: (day: Date, ctx: EventCalendarFormatContext) => string;
  dayLabel: (day: Date, ctx: EventCalendarFormatContext) => string;
  weekday: (
    day: Date,
    options: { narrow: boolean },
    ctx: EventCalendarFormatContext,
  ) => string;
  hour: (minutes: number, ctx: EventCalendarFormatContext) => string;
  time: (date: Date, ctx: EventCalendarFormatContext) => string;
  timeRange: (
    start: Date,
    end: Date,
    ctx: EventCalendarFormatContext,
  ) => string;
  eventLabel: (
    occurrence: EventCalendarOccurrence,
    ctx: EventCalendarFormatContext,
    options?: { time?: string },
  ) => string;
}

// Words

const UNITS: Record<EventCalendarView, string> = {
  day: "day",
  days: "days",
  week: "week",
  month: "month",
  agenda: "period",
};

const EVENT_CALENDAR_LABELS: EventCalendarLabels = {
  today: "Today",
  previous: ({ view }) => `Previous ${UNITS[view]}`,
  next: ({ view }) => `Next ${UNITS[view]}`,
  view: "View",
  views: ({ view, dayCount }) =>
    view === "days"
      ? `${dayCount} days`
      : view.charAt(0).toUpperCase() + view.slice(1),
  allDay: "All day",
  more: ({ count }) => `${count} more`,
  moreLabel: ({ count, day }) => `${count} more on ${day}`,
  noEvents: "No events",
  events: ({ count }) =>
    count === 0 ? "no events" : count === 1 ? "1 event" : `${count} events`,
  continues: "continues",
  readOnly: "read-only",
  tentative: "tentative",
  eventRole: "movable event",
  instructions: ({ layout, resize }) =>
    `Press Space to pick up the event. ${
      layout === "lane"
        ? "Use the left and right arrow keys to move it"
        : "Use the arrow keys to move it"
    }${
      !resize || layout === "month"
        ? ""
        : layout === "lane"
          ? " and Shift with them to change its length"
          : " and Shift with the up and down arrow keys to change its length"
    }. Press Space or Enter to drop it, Escape to cancel.`,
  createInstructions:
    "Press Space or Enter to add an event here. A draft opens: use the arrow keys to move it and Shift with the up and down arrow keys to change its length, then press Space or Enter to add it or Escape to cancel.",
  draftCancelled: "New event cancelled.",
  pickedUp: ({ label }) => `Picked up ${label}.`,
  over: ({ label, refused }) =>
    refused === undefined ? `${label}.` : `${label}. ${refused}`,
  moved: ({ label }) => `Moved to ${label}.`,
  resized: ({ label }) => `Changed to ${label}.`,
  refused: ({ reason }) =>
    reason ? `Can't place here: ${reason}.` : "Can't place here.",
  hint: ({ reason }) =>
    reason ? `Can't place here: ${reason}.` : "Can't place here.",
  cancelled: ({ title }) => `${title} not moved.`,
  draft: ({ label }) => `New event, ${label}.`,
  created: ({ label }) => `Added ${label}.`,
  edge: "No further in this direction.",
  offDay: ({ reason }) => reason ?? "closed",
  now: ({ time, part }) => (part === "agenda" ? `Now · ${time}` : time),
};

const LABEL_KEYS = Object.keys(
  EVENT_CALENDAR_LABELS,
) as (keyof EventCalendarLabels)[];

// Intl formatters are costly to build: one per locale, zone and option set.
const FORMATS = new Map<string, Intl.DateTimeFormat>();

function intl(
  ctx: EventCalendarFormatContext,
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

// Node writes a range's thin and narrow spaces, Chromium plain ones: plain, so a server render hydrates.
function formatRange(format: Intl.DateTimeFormat, start: Date, end: Date) {
  return +start === +end
    ? format.format(start)
    : format.formatRange(start, end).replace(/[\u2009\u202f]/g, " ");
}

// A whole-day range's last day: one millisecond before its exclusive end.
function lastInstant(range: EventCalendarRange) {
  return new Date(Math.max(+range.start, +range.end - 1));
}

// An occurrence whose first and last instants fall on different days in the zone.
function spansDays(
  occurrence: EventCalendarOccurrence,
  ctx: EventCalendarFormatContext,
) {
  const day = intl(ctx, { year: "numeric", month: "numeric", day: "numeric" });

  return day.format(occurrence.start) !== day.format(lastInstant(occurrence));
}

// Weekday and day number in the order the locale writes a full date: en-US and en-GB "Thu 29".
function weekdayAndDay(day: Date, ctx: EventCalendarFormatContext) {
  const parts = intl(ctx, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).formatToParts(day);

  return parts
    .filter((part) => part.type === "weekday" || part.type === "day")
    .map((part) => part.value)
    .join(" ");
}

const EVENT_CALENDAR_FORMATTERS: EventCalendarFormatters = {
  title: ({ view, date, activeRange }, ctx) => {
    if (view === "day")
      return intl(ctx, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }).format(date);
    if (view === "month")
      return intl(ctx, { month: "long", year: "numeric" }).format(date);

    return formatRange(
      intl(ctx, { month: "short", day: "numeric", year: "numeric" }),
      activeRange.start,
      lastInstant(activeRange),
    );
  },
  dayHeader: (day, ctx) => weekdayAndDay(day, ctx),
  dayLabel: (day, ctx) =>
    intl(ctx, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(day),
  weekday: (day, { narrow }, ctx) =>
    intl(ctx, { weekday: narrow ? "narrow" : "short" }).format(day),
  hour: (minutes, ctx) => {
    const probe = intl(ctx, { hour: "numeric" });
    const cycle = probe.resolvedOptions().hourCycle;
    const at = new Date(Date.UTC(2000, 0, 1, 0, minutes));
    const options: Intl.DateTimeFormatOptions =
      cycle === "h11" || cycle === "h12"
        ? { hour: "numeric", timeZone: "UTC" }
        : { hour: "2-digit", minute: "2-digit", timeZone: "UTC" };

    return new Intl.DateTimeFormat(ctx.locale.code, options).format(at);
  },
  time: (date, ctx) =>
    intl(ctx, { hour: "numeric", minute: "2-digit" }).format(date),
  timeRange: (start, end, ctx) =>
    formatRange(intl(ctx, { hour: "numeric", minute: "2-digit" }), start, end),
  // options.time: the time a row shows before the title (the agenda's); the name then starts with it.
  eventLabel: (occurrence, ctx, { time } = {}) => {
    const when = occurrence.allDay
      ? ctx.labels.allDay
      : EVENT_CALENDAR_FORMATTERS.timeRange(
          occurrence.start,
          occurrence.end,
          ctx,
        );
    const words =
      time === undefined
        ? [occurrence.event.title, when]
        : [time, occurrence.event.title, time === when ? "" : when];
    if (occurrence.event.tentative) words.push(ctx.labels.tentative);
    if (spansDays(occurrence, ctx)) words.push(ctx.labels.continues);
    if (occurrence.event.readOnly) words.push(ctx.labels.readOnly);

    return words.filter(Boolean).join(", ");
  },
};

const FORMATTER_KEYS = Object.keys(
  EVENT_CALENDAR_FORMATTERS,
) as (keyof EventCalendarFormatters)[];

// Dates: integer day keys (days since 1970-01-01 on the wall clock), zoned only at the edges

const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;
const QUARTER_MS = 900_000;

interface EventCalendarDayFields {
  year: number;
  month: number;
  day: number;
}

interface EventCalendarDates {
  timeZone: string;
  weekStartsOn: EventCalendarWeekday;
  offset: (t: number) => number;
  localDay: (t: number | Date) => number;
  wallMinute: (t: number | Date) => number;
  instantAt: (dayKey: number, minute: number) => number;
  dayStart: (dayKey: number) => Date;
  dayLength: (dayKey: number) => number;
  dayKeys: (first: number, count: number) => number[];
  weekday: (dayKey: number) => number;
  weekStart: (dayKey: number) => number;
  monthStart: (dayKey: number) => number;
  addMonths: (dayKey: number, months: number) => number;
  monthGrid: (dayKey: number, fixedWeeks?: boolean) => number[];
  fields: (dayKey: number) => EventCalendarDayFields;
  keyOf: (year: number, month: number, day: number) => number;
}

interface EventCalendarDatesOptions {
  timeZone: string;
  weekStartsOn?: EventCalendarWeekday;
}

function floorMod(value: number, by: number) {
  return ((value % by) + by) % by;
}

function keyOfFields(year: number, month: number, day: number) {
  const wall = new Date(0);
  wall.setUTCFullYear(year, month, day);

  return Math.round(wall.getTime() / DAY_MS);
}

function fieldsOfKey(dayKey: number): EventCalendarDayFields {
  const wall = new Date(dayKey * DAY_MS);

  return {
    year: wall.getUTCFullYear(),
    month: wall.getUTCMonth(),
    day: wall.getUTCDate(),
  };
}

function weekdayOfKey(dayKey: number) {
  return floorMod(dayKey + 4, 7);
}

// Zoned maths with no host zone in it: offsets come from the zone alone, so every machine agrees.
function createEventCalendarDates({
  timeZone,
  weekStartsOn = 0,
}: EventCalendarDatesOptions): EventCalendarDates {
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
  const localDay = (t: number | Date) => Math.floor(wallOf(+t) / DAY_MS);
  const wallMinute = (t: number | Date) =>
    floorMod(wallOf(+t), DAY_MS) / MINUTE_MS;

  // A wall time read back in the zone: a gap moves forward, a fold takes the earlier offset.
  const instantAt = (dayKey: number, minute: number) => {
    const wall = dayKey * DAY_MS + minute * MINUTE_MS;
    const before = offset(wall - DAY_MS);
    const after = offset(wall + DAY_MS);
    let found: number | null = null;
    for (const each of before === after ? [before] : [before, after]) {
      const candidate = wall - each * MINUTE_MS;
      if (wallOf(candidate) === wall && (found === null || candidate < found))
        found = candidate;
    }

    return found ?? wall - before * MINUTE_MS;
  };
  const dayStart = (dayKey: number) => {
    let start = starts.get(dayKey);
    if (!start) {
      start = new Date(instantAt(dayKey, 0));
      if (starts.size > 5_000) starts.clear();
      starts.set(dayKey, start);
    }

    return start;
  };
  const weekStart = (dayKey: number) =>
    dayKey - floorMod(weekdayOfKey(dayKey) - weekStartsOn, 7);
  const monthStart = (dayKey: number) => {
    const { year, month } = fieldsOfKey(dayKey);

    return keyOfFields(year, month, 1);
  };
  const addMonths = (dayKey: number, months: number) => {
    const { year, month, day } = fieldsOfKey(dayKey);
    const last = fieldsOfKey(keyOfFields(year, month + months + 1, 0)).day;

    return keyOfFields(year, month + months, Math.min(day, last));
  };
  const monthGrid = (dayKey: number, fixedWeeks = true) => {
    const first = monthStart(dayKey);
    const end = addMonths(first, 1);
    const from = weekStart(first);
    const weeks = fixedWeeks ? 6 : Math.ceil((end - from) / 7);

    return Array.from({ length: weeks * 7 }, (_, index) => from + index);
  };

  return {
    timeZone,
    weekStartsOn,
    offset,
    localDay,
    wallMinute,
    instantAt,
    dayStart,
    dayLength: (dayKey) =>
      (+dayStart(dayKey + 1) - +dayStart(dayKey)) / MINUTE_MS,
    dayKeys: (first, count) =>
      Array.from({ length: Math.max(0, count) }, (_, i) => first + i),
    weekday: weekdayOfKey,
    weekStart,
    monthStart,
    addMonths,
    monthGrid,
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

// The index: valid occurrences bucketed by day, the timed ones cut into one segment per day.
interface EventCalendarSegment<TData = unknown> {
  occurrence: EventCalendarOccurrence<TData>;
  dayKey: number;
  top: number;
  bottom: number;
  isStart: boolean;
  isEnd: boolean;
}

interface EventCalendarProblem {
  key: string;
  text: string;
}

interface EventCalendarIndex<TData = unknown> {
  occurrences: readonly EventCalendarOccurrence<TData>[];
  byKey: ReadonlyMap<string, EventCalendarOccurrence<TData>>;
  first: number;
  last: number;
  isBar: (occurrence: EventCalendarOccurrence<TData>) => boolean;
  firstDay: (occurrence: EventCalendarOccurrence<TData>) => number;
  lastDay: (occurrence: EventCalendarOccurrence<TData>) => number;
  onDay: (dayKey: number) => readonly EventCalendarOccurrence<TData>[];
  segments: (dayKey: number) => readonly EventCalendarSegment<TData>[];
  bars: readonly EventCalendarOccurrence<TData>[];
  problems: readonly EventCalendarProblem[];
}

const NO_OCCURRENCES: readonly never[] = [];

function validDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(+value);
}

function atMidnight(dates: EventCalendarDates, t: number) {
  return +dates.dayStart(dates.localDay(t)) === t;
}

function buildEventCalendarIndex<TData>(
  events: readonly EventCalendarEvent<TData>[],
  dates: EventCalendarDates,
  range: { first: number; last: number },
): EventCalendarIndex<TData> {
  const problems: EventCalendarProblem[] = [];
  const byKey = new Map<string, EventCalendarOccurrence<TData>>();
  const firsts = new Map<string, number>();
  const lasts = new Map<string, number>();
  const bar = new Set<string>();
  const occurrences: EventCalendarOccurrence<TData>[] = [];
  for (const event of events) {
    const id = String(event.id);
    if (byKey.has(id)) {
      problems.push({
        key: `duplicate\u0001${id}`,
        text: `EventCalendar: two events have the id "${id}"; the second is not drawn.`,
      });
      continue;
    }
    if (
      !validDate(event.start) ||
      !validDate(event.end) ||
      +event.end < +event.start
    ) {
      problems.push({
        key: `invalid\u0001${id}`,
        text: `EventCalendar: event "${id}" ends before it starts or has an invalid date; it is not drawn.`,
      });
      continue;
    }
    let start = +event.start;
    let end = +event.end;
    const allDay = !!event.allDay;
    if (allDay) {
      if (!atMidnight(dates, start))
        problems.push({
          key: `midnight\u0001${id}`,
          text: `EventCalendar: all-day event "${id}" does not start at midnight in ${dates.timeZone}; it is drawn from the day it starts.`,
        });
      const startDay = dates.localDay(start);
      start = +dates.dayStart(startDay);
      const endDay = atMidnight(dates, end)
        ? dates.localDay(end)
        : dates.localDay(end) + 1;
      end = +dates.dayStart(Math.max(endDay, startDay + 1));
    }
    const occurrence: EventCalendarOccurrence<TData> = {
      key: id,
      event,
      start: start === +event.start ? event.start : new Date(start),
      end: end === +event.end ? event.end : new Date(end),
      allDay,
    };
    const firstDay = dates.localDay(start);
    byKey.set(id, occurrence);
    firsts.set(id, firstDay);
    lasts.set(id, dates.localDay(Math.max(start, end - 1)));
    if (allDay || end - start > dates.dayLength(firstDay) * MINUTE_MS)
      bar.add(id);
    occurrences.push(occurrence);
  }
  occurrences.sort(
    (a, b) =>
      +a.start - +b.start || +b.end - +a.end || compareText(a.key, b.key),
  );

  const days = new Map<number, EventCalendarOccurrence<TData>[]>();
  const segments = new Map<number, EventCalendarSegment<TData>[]>();
  const bars: EventCalendarOccurrence<TData>[] = [];
  for (const occurrence of occurrences) {
    const first = firsts.get(occurrence.key)!;
    const last = lasts.get(occurrence.key)!;
    if (last < range.first || first > range.last) continue;
    const isBar = bar.has(occurrence.key);
    if (isBar) bars.push(occurrence);
    const endDay = dates.localDay(occurrence.end);
    for (
      let day = Math.max(first, range.first);
      day <= Math.min(last, range.last);
      day += 1
    ) {
      let list = days.get(day);
      if (!list) days.set(day, (list = []));
      list.push(occurrence);
      if (isBar) continue;
      const top = first < day ? 0 : dates.wallMinute(occurrence.start);
      let bottom = endDay > day ? 1440 : dates.wallMinute(occurrence.end);
      // A fall-back day can end an event before it starts on the wall: drawn at its elapsed length.
      if (bottom <= top && +occurrence.end > +occurrence.start)
        bottom = Math.min(
          1440,
          top + (+occurrence.end - +occurrence.start) / MINUTE_MS,
        );
      let column = segments.get(day);
      if (!column) segments.set(day, (column = []));
      column.push({
        occurrence,
        dayKey: day,
        top,
        bottom,
        isStart: day === first,
        isEnd: day === last,
      });
    }
  }

  return {
    occurrences,
    byKey,
    first: range.first,
    last: range.last,
    isBar: (occurrence) => bar.has(occurrence.key),
    firstDay: (occurrence) =>
      firsts.get(occurrence.key) ?? dates.localDay(occurrence.start),
    lastDay: (occurrence) =>
      lasts.get(occurrence.key) ?? dates.localDay(occurrence.end),
    onDay: (dayKey) => days.get(dayKey) ?? NO_OCCURRENCES,
    segments: (dayKey) => segments.get(dayKey) ?? NO_OCCURRENCES,
    bars,
    problems,
  };
}

function compareText(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}

// Overlap inside one column: clusters, greedy columns, then each one spans the free columns.
interface EventCalendarColumnItem {
  key: string;
  top: number;
  bottom: number;
}

interface EventCalendarColumnPlacement {
  key: string;
  top: number;
  bottom: number;
  end: number;
  col: number;
  span: number;
  count: number;
  start: number;
  width: number;
}

interface EventCalendarColumnOptions {
  snapMinutes?: number;
  dayStart?: number;
  dayEnd?: number;
  overlap?: "columns" | "cascade";
}

function layoutEventCalendarColumn(
  items: readonly EventCalendarColumnItem[],
  {
    snapMinutes = 15,
    dayStart = 0,
    dayEnd = 1440,
    overlap = "columns",
  }: EventCalendarColumnOptions = {},
): EventCalendarColumnPlacement[] {
  const floor = Math.max(30, snapMinutes);
  // A segment wholly outside the hours shown is not drawn; a zero-length one at their start is.
  const cropped = items
    .filter(
      (item) =>
        item.top < dayEnd &&
        (item.bottom > dayStart ||
          (item.bottom === item.top && item.top === dayStart)),
    )
    .map((item) => {
      const top = Math.max(item.top, dayStart);
      const bottom = Math.min(item.bottom, dayEnd);

      return { key: item.key, top, bottom, end: Math.max(bottom, top + floor) };
    })
    .sort(
      (a, b) =>
        a.top - b.top || b.bottom - a.bottom || compareText(a.key, b.key),
    );

  const placed: EventCalendarColumnPlacement[] = [];
  let cluster: { item: (typeof cropped)[number]; col: number }[] = [];
  let columns: number[] = [];
  let reach = -Infinity;
  const flush = () => {
    const count = columns.length;
    for (const { item, col } of cluster) {
      let span = 1;
      if (overlap === "columns")
        while (
          col + span < count &&
          !cluster.some(
            (other) =>
              other.col === col + span &&
              other.item.top < item.end &&
              item.top < other.item.end,
          )
        )
          span += 1;
      const start =
        overlap === "cascade" ? Math.min(col * 30, 60) : (col / count) * 100;
      const width = overlap === "cascade" ? 100 - start : (span / count) * 100;
      placed.push({ ...item, col, span, count, start, width });
    }
    cluster = [];
    columns = [];
  };
  for (const item of cropped) {
    if (item.top >= reach) flush();
    let col = columns.findIndex((end) => end <= item.top);
    if (col === -1) {
      col = columns.length;
      columns.push(item.end);
    } else columns[col] = item.end;
    cluster.push({ item, col });
    reach = Math.max(reach, item.end);
  }
  flush();

  return placed;
}

// Lanes over a week row: the row's own items first, then first fit; nothing shared is mutated.
interface EventCalendarLaneItem {
  key: string;
  colStart: number;
  colSpan: number;
  startsHere: boolean;
  endsHere: boolean;
  bar: boolean;
  start: number;
}

interface EventCalendarPlacedLaneItem extends EventCalendarLaneItem {
  lane: number;
  hidden: boolean;
}

interface EventCalendarLanes {
  items: EventCalendarPlacedLaneItem[];
  lanes: number;
  hidden: number[];
  used: number[];
}

function packEventCalendarLanes(
  items: readonly EventCalendarLaneItem[],
  columns: number,
  maxLanes = Infinity,
): EventCalendarLanes {
  const order = [...items].sort(
    (a, b) =>
      Number(b.startsHere) - Number(a.startsHere) ||
      a.colStart - b.colStart ||
      b.colSpan - a.colSpan ||
      Number(b.bar) - Number(a.bar) ||
      a.start - b.start ||
      compareText(a.key, b.key),
  );
  const taken: boolean[][] = [];
  const hidden = Array.from({ length: columns }, () => 0);
  const used = Array.from({ length: columns }, () => 0);
  const placed: EventCalendarPlacedLaneItem[] = [];
  for (const item of order) {
    const from = Math.max(0, item.colStart);
    const to = Math.min(columns, item.colStart + Math.max(1, item.colSpan));
    let lane = 0;
    for (; ; lane += 1) {
      const row = (taken[lane] ??= Array.from(
        { length: columns },
        () => false,
      ));
      let free = true;
      for (let col = from; col < to; col += 1) if (row[col]) free = false;
      if (free) {
        for (let col = from; col < to; col += 1) row[col] = true;
        break;
      }
    }
    const isHidden = lane >= maxLanes;
    for (let col = from; col < to; col += 1) {
      if (isHidden) hidden[col] = (hidden[col] ?? 0) + 1;
      else used[col] = Math.max(used[col] ?? 0, lane + 1);
    }
    placed.push({
      ...item,
      colSpan: Math.max(1, item.colSpan),
      lane,
      hidden: isHidden,
    });
  }

  return { items: placed, lanes: taken.length, hidden, used };
}

// Each occurrence of a row clipped to its visible columns; days hidden from the row are skipped.
interface EventCalendarRowItem<TData = unknown> extends EventCalendarLaneItem {
  occurrence: EventCalendarOccurrence<TData>;
  continuesBefore: boolean;
  continuesAfter: boolean;
}

function eventCalendarRowItems<TData>(
  index: EventCalendarIndex<TData>,
  columns: readonly number[],
  {
    bars = true,
    timed = true,
    chips = false,
  }: { bars?: boolean; timed?: boolean; chips?: boolean } = {},
): EventCalendarRowItem<TData>[] {
  if (!columns.length) return [];
  const rowFirst = columns[0]!;
  const rowLast = columns[columns.length - 1]!;
  const seen = new Set<string>();
  const items: EventCalendarRowItem<TData>[] = [];
  for (const day of columns)
    for (const occurrence of index.onDay(day)) {
      if (seen.has(occurrence.key)) continue;
      seen.add(occurrence.key);
      const isBar = index.isBar(occurrence);
      if (isBar ? !bars : !timed) continue;
      const first = index.firstDay(occurrence);
      const last = isBar ? index.lastDay(occurrence) : first;
      const visible = columns
        .map((key, col) => ({ key, col }))
        .filter(({ key }) => key >= first && key <= last);
      if (!visible.length) continue;
      const base = {
        bar: isBar,
        start: +occurrence.start,
        occurrence,
        startsHere: first >= rowFirst,
        endsHere: last <= rowLast,
      };
      if (chips && isBar) {
        for (const { key, col } of visible)
          items.push({
            ...base,
            key: `${occurrence.key}\u0001${key}`,
            colStart: col,
            colSpan: 1,
            continuesBefore: false,
            continuesAfter: false,
          });
        continue;
      }
      const head = visible[0]!;
      const tail = visible[visible.length - 1]!;
      items.push({
        ...base,
        key: occurrence.key,
        colStart: head.col,
        colSpan: tail.col - head.col + 1,
        continuesBefore: first < head.key,
        continuesAfter: last > tail.key,
      });
    }

  return items;
}

// Proposals: every gesture's candidate, snapped in wall minutes and clamped to the hours shown.
type EventCalendarProposalGesture = EventCalendarGesture | "create";

interface EventCalendarTarget {
  kind: "time" | "day";
  dayKey: number;
  resourceId?: string;
  minute?: number;
}

interface EventCalendarProposalInput {
  dates: EventCalendarDates;
  gesture: EventCalendarProposalGesture;
  granularity: "time" | "day";
  target: EventCalendarTarget;
  occurrence?: EventCalendarOccurrence<unknown>;
  grab?: { dayOffset: number; minuteOffset: number };
  anchor?: { dayKey: number; minute: number; resourceId?: string };
  snapMinutes?: number;
  dayStart?: number;
  dayEnd?: number;
  minDay?: number;
  maxDay?: number;
}

interface EventCalendarProposal {
  start: number;
  end: number;
  allDay: boolean;
  resourceId: string | undefined;
  valid: boolean;
  unchanged: boolean;
}

function clampNumber(value: number, low: number, high: number) {
  return Math.min(Math.max(value, low), Math.max(low, high));
}

function snapEventCalendarMinute(minute: number, snapMinutes: number) {
  return Math.round(minute / snapMinutes) * snapMinutes;
}

// The latest wall minute a timed move may start at: an event that runs past the hours shown
// moves by its start alone, one that fits keeps fitting.
function latestTimedStart(
  dates: EventCalendarDates,
  occurrence: EventCalendarOccurrence<unknown>,
  dayStart: number,
  dayEnd: number,
  snap: number,
) {
  const length = (+occurrence.end - +occurrence.start) / MINUTE_MS;
  const overruns = dates.wallMinute(occurrence.start) + length > dayEnd;

  return overruns
    ? dayEnd - snap
    : dayEnd - Math.min(length, dayEnd - dayStart);
}

// A step of whole minutes on the wall clock; across a DST gap or fold it moves by elapsed time instead.
function stepEventCalendarMinute(
  dates: EventCalendarDates,
  instant: number,
  minutes: number,
) {
  const at = dates.localDay(instant);
  const wall = dates.instantAt(at, dates.wallMinute(instant) + minutes);
  const moved = minutes < 0 ? wall < instant : wall > instant;

  return moved ? wall : instant + minutes * MINUTE_MS;
}

function proposeEventCalendarChange({
  dates,
  gesture,
  granularity,
  target,
  occurrence,
  grab = { dayOffset: 0, minuteOffset: 0 },
  anchor,
  snapMinutes = 15,
  dayStart = 0,
  dayEnd = 1440,
  minDay,
  maxDay,
}: EventCalendarProposalInput): EventCalendarProposal | null {
  const snap = clampNumber(Math.round(snapMinutes), 1, 1440);
  const snapped = (minute: number) =>
    clampNumber(snapEventCalendarMinute(minute, snap), dayStart, dayEnd);
  const minute = target.minute ?? dayStart;
  let start: number;
  let end: number;
  let allDay = false;
  let resourceId = target.resourceId;
  let kindFits = target.kind === granularity;
  if (gesture === "create") {
    const from = anchor ?? {
      dayKey: target.dayKey,
      minute,
      resourceId: target.resourceId,
    };
    const low = clampNumber(
      Math.floor(from.minute / snap) * snap,
      dayStart,
      dayEnd - snap,
    );
    kindFits = target.kind === "time";
    // Over a day target the draft keeps its first slot: the lane has no minute to reach.
    const current = kindFits ? snapped(minute) : low;
    const a = Math.min(low, current);
    const b = Math.min(dayEnd, Math.max(low, current, low + snap));
    start = dates.instantAt(from.dayKey, a);
    end = dates.instantAt(from.dayKey, b);
    // Both ends inside a spring-forward gap read back as one instant: the slot keeps one snap.
    if (end <= start) end = start + snap * MINUTE_MS;
    resourceId = from.resourceId;
  } else {
    if (!occurrence) return null;
    const oldStart = +occurrence.start;
    const oldEnd = +occurrence.end;
    const elapsed = oldEnd - oldStart;
    allDay = occurrence.allDay;
    if (granularity === "time") {
      if (gesture === "move") {
        // Counted from the start's own day, so a grab on a later day's segment keeps its place.
        const m = clampNumber(
          snapEventCalendarMinute(
            minute - grab.minuteOffset + grab.dayOffset * 1440,
            snap,
          ),
          dayStart,
          latestTimedStart(dates, occurrence, dayStart, dayEnd, snap),
        );
        start = dates.instantAt(target.dayKey - grab.dayOffset, m);
        end = start + elapsed;
        resourceId = target.resourceId ?? occurrence.event.resourceId;
      } else {
        const edge = dates.instantAt(target.dayKey, snapped(minute));
        if (gesture === "resize-end") {
          start = oldStart;
          end = Math.max(edge, oldStart + snap * MINUTE_MS);
        } else {
          end = oldEnd;
          start = Math.min(edge, oldEnd - snap * MINUTE_MS);
        }
        resourceId = occurrence.event.resourceId;
      }
    } else {
      const firstDay = dates.localDay(oldStart);
      const lastDay = dates.localDay(Math.max(oldStart, oldEnd - 1));
      if (gesture === "move") {
        const shift = target.dayKey - grab.dayOffset - firstDay;
        if (allDay) {
          start = +dates.dayStart(firstDay + shift);
          end = +dates.dayStart(dates.localDay(oldEnd) + shift);
        } else {
          start = dates.instantAt(firstDay + shift, dates.wallMinute(oldStart));
          end = start + elapsed;
        }
        resourceId = target.resourceId ?? occurrence.event.resourceId;
      } else if (gesture === "resize-end") {
        start = oldStart;
        end = +dates.dayStart(Math.max(target.dayKey, firstDay) + 1);
        resourceId = occurrence.event.resourceId;
      } else {
        end = oldEnd;
        start = +dates.dayStart(Math.min(target.dayKey, lastDay));
        resourceId = occurrence.event.resourceId;
      }
    }
    // A target of the other kind moves nothing: the refused ghost stays on the source.
    if (!kindFits) {
      start = oldStart;
      end = oldEnd;
      resourceId = occurrence.event.resourceId;
    }
  }
  const firstKey = dates.localDay(start);
  const lastKey = dates.localDay(Math.max(start, end - 1));
  const inBounds =
    (minDay === undefined || firstKey >= minDay) &&
    (maxDay === undefined || lastKey <= maxDay);
  const unchanged =
    kindFits &&
    !!occurrence &&
    start === +occurrence.start &&
    end === +occurrence.end &&
    resourceId === occurrence.event.resourceId;

  return {
    start,
    end,
    allDay,
    resourceId,
    valid: inBounds && kindFits,
    unchanged,
  };
}

// Pointer to wall minute inside a time column, from its live rect and the raw pointer.
function eventCalendarPointerMinute(
  y: number,
  rect: { top: number; height: number },
  dayStart = 0,
  dayEnd = 1440,
) {
  if (rect.height <= 0) return dayStart;

  return clampNumber(
    ((y - rect.top) / rect.height) * (dayEnd - dayStart) + dayStart,
    dayStart,
    dayEnd,
  );
}

interface EventCalendarRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface EventCalendarHitTarget {
  id: string;
  kind: "time" | "day";
  rect: EventCalendarRect;
  clip?: EventCalendarRect | null;
}

function clipRect(
  rect: EventCalendarRect,
  clip: EventCalendarRect | null | undefined,
) {
  if (!clip) return rect;
  const left = Math.max(rect.left, clip.left);
  const top = Math.max(rect.top, clip.top);
  const right = Math.min(rect.left + rect.width, clip.left + clip.width);
  const bottom = Math.min(rect.top + rect.height, clip.top + clip.height);

  return {
    left,
    top,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
}

function inside(rect: EventCalendarRect, point: { x: number; y: number }) {
  return (
    point.x >= rect.left &&
    point.x < rect.left + rect.width &&
    point.y >= rect.top &&
    point.y < rect.top + rect.height
  );
}

// Day targets first, then clipped time columns, then the nearest column inside the root.
function hitEventCalendarTarget(
  pointer: { x: number; y: number } | null,
  targets: readonly EventCalendarHitTarget[],
  root: EventCalendarRect | null,
): string | null {
  if (!pointer) return null;
  const sized = targets.filter(
    (target) => target.rect.width > 0 && target.rect.height > 0,
  );
  for (const target of sized)
    if (target.kind === "day" && inside(target.rect, pointer)) return target.id;
  const columns = sized
    .filter((target) => target.kind === "time")
    .map((target) => ({
      id: target.id,
      rect: clipRect(target.rect, target.clip),
    }))
    .filter(({ rect }) => rect.width > 0 && rect.height > 0);
  for (const column of columns)
    if (inside(column.rect, pointer)) return column.id;
  if (!root || !inside(root, pointer)) return null;
  let best: string | null = null;
  let distance = Infinity;
  for (const { id, rect } of columns) {
    const away =
      pointer.x < rect.left
        ? rect.left - pointer.x
        : Math.max(0, pointer.x - (rect.left + rect.width));
    if (away < distance) {
      distance = away;
      best = id;
    }
  }

  return best;
}

// dnd-kit scrolls when the pointer is within threshold × height of an edge: past the sticky header.
function eventCalendarScrollThreshold({
  sticky,
  band,
  viewport,
}: {
  sticky: number;
  band: number;
  viewport: number;
}) {
  if (viewport <= 0) return 0.2;

  return clampNumber((sticky + band) / viewport, 0, 0.5);
}

// The clock: one store for every calendar, a number quantised to the minute, read after mount.
const clockListeners = new Set<() => void>();
let clockMinute = Math.floor(Date.now() / MINUTE_MS);
let clockTimer: ReturnType<typeof setInterval> | null = null;

function tickClock() {
  const minute = Math.floor(Date.now() / MINUTE_MS);
  if (minute === clockMinute) return;
  clockMinute = minute;
  clockListeners.forEach((listener) => listener());
}

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockListeners.size === 1) {
    tickClock();
    clockTimer = setInterval(tickClock, 30_000);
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
  if (!clockListeners.size) clockMinute = Math.floor(Date.now() / MINUTE_MS);

  return clockMinute;
}

const serverNull = () => null;
const subscribeNothing = () => () => {};
let hostZoneCache: string | null = null;

function hostZone() {
  hostZoneCache ??= Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  return hostZoneCache;
}

const serverZone = () => "UTC";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener?.("change", onChange);

  return () => query?.removeEventListener?.("change", onChange);
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia?.(REDUCED_MOTION)?.matches ?? false,
    () => false,
  );
}

// A tiny external store: parts select exactly the drag facts they draw.
interface Store<T> {
  get: () => T;
  set: (next: T) => void;
  subscribe: (listener: () => void) => () => void;
}

function createStore<T>(initial: T): Store<T> {
  let value = initial;
  const listeners = new Set<() => void>();

  return {
    get: () => value,
    set: (next) => {
      if (Object.is(next, value)) return;
      value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

type EventCalendarDragKind =
  "move" | "resize-start" | "resize-end" | "create" | "blocked";
type EventCalendarDragLayout = "time" | "lane" | "month";

interface EventCalendarDragData {
  kind: EventCalendarDragKind;
  part: string;
  dayKey: number;
  occurrenceKey?: string;
  resourceId?: string;
  granularity: "time" | "day";
  layout: EventCalendarDragLayout;
  dayStart: number;
  dayEnd: number;
  firstDay?: number;
  lastDay?: number;
  blocked?: {
    gesture: "move" | "resize";
    reason: "read-only" | "interactions-off";
  };
  renderCopy?: () => React.ReactNode;
}

interface EventCalendarDropData {
  kind: "time" | "day";
  part: string;
  dayKey: number;
  resourceId?: string;
  order: number;
  dayStart: number;
  dayEnd: number;
  clip?: () => EventCalendarRect | null;
}

interface EventCalendarDragState {
  active: {
    key: string;
    kind: EventCalendarDragKind;
    part: string;
    keyboard: boolean;
    dayKey: number;
    resourceId: string | undefined;
    granularity: "time" | "day";
  } | null;
  copy: (() => React.ReactNode) | null;
  proposal: {
    start: number;
    end: number;
    allDay: boolean;
    resourceId: string | undefined;
  } | null;
  refused: boolean;
  reason: string | undefined;
  pointer: { x: number; y: number } | null;
  blocked: boolean;
  fontSize: string;
}

const DRAG_IDLE: EventCalendarDragState = {
  active: null,
  copy: null,
  proposal: null,
  refused: false,
  reason: undefined,
  pointer: null,
  blocked: false,
  fontSize: "",
};

interface Session {
  data: EventCalendarDragData;
  occurrence: EventCalendarOccurrence<unknown> | undefined;
  keyboard: boolean;
  input: EventCalendarInput;
  rtl: boolean;
  grab: { dayOffset: number; minuteOffset: number };
  anchor: { dayKey: number; minute: number; resourceId?: string } | undefined;
  pointer: { x: number; y: number } | null;
  start: number;
  end: number;
  resourceId: string | undefined;
  proposal: EventCalendarProposal | null;
  verdict: { valid: boolean; reason: string | undefined };
  shown: string;
  overDay: boolean;
}

interface Message {
  key: number;
  text: string;
}

// A hand-off (a drop, a fold) may land on a part's active stop when no part draws the target.
interface FocusRequest {
  kind: "event" | "day";
  value: string | number;
  seq: number;
  handOff: boolean;
  candidates: HTMLElement[];
  fallbacks: HTMLElement[];
}

// Everything a handler reads: written by module functions only, read in render never.
interface Latest {
  onDateChange?: (
    date: Date,
    details: EventCalendarChangeDetails<EventCalendarDateReason>,
  ) => void;
  onViewChange?: (
    view: EventCalendarView,
    details: EventCalendarChangeDetails<EventCalendarViewReason>,
  ) => void;
  onRangeChange?: (range: EventCalendarRangeChange) => void;
  fold?: (folded: boolean) => void;
  onEventUpdate?: (update: EventCalendarUpdate<unknown>) => boolean | void;
  canDropEvent?: (update: EventCalendarUpdate<unknown>) => boolean | string;
  onDropRefused?: (
    update: EventCalendarUpdate<unknown>,
    details: EventCalendarRefusedDetails,
  ) => void;
  onDragBlocked?: (
    occurrence: EventCalendarOccurrence<unknown>,
    details: EventCalendarBlockedDetails,
  ) => void;
  onSlotSelect?: (slot: EventCalendarSlot) => void;
  canSelectSlot?: (slot: EventCalendarSlot) => boolean;
  onEventClick?: (
    occurrence: EventCalendarOccurrence<unknown>,
    details: {
      event: React.MouseEvent | React.KeyboardEvent;
      anchor: HTMLElement;
    },
  ) => void;
}

interface Controller {
  latest: Latest;
  settings: SettingsValue | null;
  index: EventCalendarIndex<unknown> | null;
  root: HTMLElement | null;
  title: HTMLElement | null;
  chevrons: { previous: HTMLElement | null; next: HTMLElement | null };
  navPress: "previous" | "next" | null;
  session: Session | null;
  drag: Store<EventCalendarDragState>;
  sensor: { instance: object | null; keyboard: boolean; dead: WeakSet<object> };
  endedAt: number;
  message: Message | null;
  drawn: number | null;
  nextKey: number;
  setMessage: (message: Message | null) => void;
  focus: Store<FocusRequest | null>;
  focusSeq: number;
  focusWasInside: boolean;
  scrollers: Set<(minutes: number) => void>;
  reported: Set<string>;
  unmounted: boolean;
  pendingFold: (() => void) | null;
  handOver: { kind: "event" | "day"; value: string | number } | null;
  wideView: EventCalendarView | null;
  threshold: Store<number>;
  blockedUntilRelease: boolean;
  actions: EventCalendarActions;
  listen: {
    escape: (event: KeyboardEvent) => void;
    focusIn: (event: FocusEvent) => void;
    pointerDown: (event: PointerEvent) => void;
    release: () => void;
    press: (event: Event) => void;
  };
}

function report(c: Controller, key: string, text: string) {
  if (c.reported.has(key)) return;
  c.reported.add(key);
  console.error(text);
}

// A message not drawn yet takes the next words beside it; a drawn one is replaced by a new node.
function announce(c: Controller, text: string) {
  if (!text || c.unmounted) return;
  const last = c.message;
  c.message =
    last && last.key !== c.drawn
      ? { key: last.key, text: `${last.text} ${text}` }
      : { key: c.nextKey++, text };
  c.setMessage(c.message);
}

function requestFocus(
  c: Controller,
  kind: "event" | "day",
  value: string | number,
  handOff = false,
) {
  c.focusSeq += 1;
  c.focus.set({
    kind,
    value,
    seq: c.focusSeq,
    handOff,
    candidates: [],
    fallbacks: [],
  });
}

function createController(setMessage: (message: Message | null) => void) {
  const c: Controller = {
    latest: {},
    settings: null,
    index: null,
    root: null,
    title: null,
    chevrons: { previous: null, next: null },
    navPress: null,
    session: null,
    drag: createStore(DRAG_IDLE),
    sensor: { instance: null, keyboard: false, dead: new WeakSet() },
    endedAt: -Infinity,
    message: null,
    drawn: null,
    nextKey: 0,
    setMessage,
    focus: createStore<FocusRequest | null>(null),
    focusSeq: 0,
    focusWasInside: false,
    scrollers: new Set(),
    reported: new Set(),
    unmounted: false,
    pendingFold: null,
    handOver: null,
    wideView: null,
    threshold: createStore(0.2),
    blockedUntilRelease: false,
    actions: {
      focusEvent: (id) => requestFocus(c, "event", String(id)),
      focusDay: (day) => {
        const settings = c.settings;
        if (settings && validDate(day))
          requestFocus(c, "day", settings.dates.localDay(day));
      },
      scrollToTime: (minutes) =>
        c.scrollers.forEach((scroll) => scroll(minutes)),
      announce: (text) => announce(c, text),
      cancelDrag: () => cancelDrag(c),
    },
    listen: {
      escape: (event) => {
        if (event.key !== "Escape" || event.isComposing || !c.session) return;
        event.stopPropagation();
        event.preventDefault();
        cancelDrag(c);
      },
      focusIn: (event) => {
        const s = c.session;
        if (!s?.keyboard) return;
        const target = event.target as Node | null;
        if (
          target &&
          c.root?.contains(target) &&
          target === document.activeElement &&
          isSource(c, target)
        )
          return;
        cancelDrag(c);
      },
      pointerDown: () => {
        if (c.session?.keyboard) cancelDrag(c);
      },
      // The next key or press ends what a former press left pending; a press outside ends "focus inside".
      press: (event) => {
        c.navPress = null;
        c.handOver = null;
        if (c.focus.get()) c.focus.set(null);
        const target = event.target;
        if (
          event.type === "pointerdown" &&
          target instanceof Node &&
          !c.root?.contains(target)
        )
          c.focusWasInside = false;
      },
      release: () => {
        document.removeEventListener("pointerup", c.listen.release, true);
        document.removeEventListener("mouseup", c.listen.release, true);
        document.removeEventListener("touchend", c.listen.release, true);
        c.blockedUntilRelease = false;
        c.drag.set({ ...c.drag.get(), blocked: false });
      },
    },
  };

  return c;
}

function isSource(c: Controller, node: Node) {
  const s = c.session;
  if (!s || !(node instanceof HTMLElement)) return false;

  return (
    node.getAttribute("data-event-calendar-key") ===
    (s.data.occurrenceKey ?? "")
  );
}

function listen(c: Controller, keyboard: boolean) {
  window.addEventListener("keydown", c.listen.escape, true);
  if (!keyboard) return;
  document.addEventListener("focusin", c.listen.focusIn);
  document.addEventListener("pointerdown", c.listen.pointerDown, true);
}

function unlisten(c: Controller) {
  window.removeEventListener("keydown", c.listen.escape, true);
  document.removeEventListener("focusin", c.listen.focusIn);
  document.removeEventListener("pointerdown", c.listen.pointerDown, true);
}

function mount(c: Controller) {
  c.unmounted = false;
  document.addEventListener("pointerdown", c.listen.press, true);
  document.addEventListener("keydown", c.listen.press, true);

  return () => {
    c.unmounted = true;
    document.removeEventListener("pointerdown", c.listen.press, true);
    document.removeEventListener("keydown", c.listen.press, true);
    unlisten(c);
    c.listen.release();
    c.session = null;
    killSensor(c);
  };
}

// Sensors record their live instance, so a cancel from code or an unmount ends any drag.
interface Held {
  controller: Controller;
}

interface KeyboardInternals {
  handleKeyDown: (event: Event) => void;
  handleCancel: (event: { preventDefault(): void }) => void;
  listeners: { removeAll(): void };
}

function hold(c: Controller, sensor: object, keyboard: boolean) {
  c.sensor.instance = sensor;
  c.sensor.keyboard = keyboard;
}

function killSensor(c: Controller) {
  const sensor = c.sensor.instance;
  c.sensor.instance = null;
  if (!sensor || c.sensor.dead.has(sensor)) return;
  c.sensor.dead.add(sensor);
  if (c.sensor.keyboard)
    (sensor as unknown as KeyboardInternals).handleCancel({
      preventDefault() {},
    });
  else (sensor as unknown as { handleCancel(): void }).handleCancel();
}

function dragDataOf(id: unknown): { kind: string } {
  try {
    const parsed: unknown = JSON.parse(String(id));
    if (Array.isArray(parsed) && typeof parsed[0] === "string")
      return { kind: parsed[0] };
  } catch {
    // Not one of the calendar's ids.
  }

  return { kind: "" };
}

function pressStarts(event: MouseEvent | TouchEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return false;

  return !("button" in event) || event.button === 0;
}

class EventCalendarMouseSensor extends MouseSensor {
  static activators = [
    {
      eventName: "onMouseDown" as const,
      handler: (
        { nativeEvent }: React.MouseEvent,
        { onActivation }: MouseSensorOptions,
      ) => {
        if (!pressStarts(nativeEvent)) return false;
        onActivation?.({ event: nativeEvent });

        return true;
      },
    },
  ];

  constructor(props: SensorProps<MouseSensorOptions & Held>) {
    super(props);
    hold(props.options.controller, this, false);
  }
}

class EventCalendarTouchSensor extends TouchSensor {
  constructor(props: SensorProps<TouchSensorOptions & Held>) {
    super(props);
    hold(props.options.controller, this, false);
  }
}

// The blocked drag is decided where it starts: the sensor cancels itself before dnd-kit begins.
interface PointerInternals {
  props: SensorProps<Held> & { active: unknown };
  handleStart: () => void;
  handleCancel: () => void;
}

function blockingStart(original: () => void, input: "pointer" | "touch") {
  return function (this: PointerInternals) {
    const c = this.props.options.controller;
    if (dragDataOf(this.props.active).kind !== "blocked") {
      original.call(this);
      return;
    }
    this.handleCancel();
    blockedGesture(c, String(this.props.active), input);
  };
}

const pointerStart = (MouseSensor.prototype as unknown as PointerInternals)
  .handleStart;
(
  EventCalendarMouseSensor.prototype as unknown as PointerInternals
).handleStart = blockingStart(pointerStart, "pointer");
(
  EventCalendarTouchSensor.prototype as unknown as PointerInternals
).handleStart = blockingStart(
  (TouchSensor.prototype as unknown as PointerInternals).handleStart,
  "touch",
);

// dnd-kit adds its key listener a task later; once cancelled, that late listener removes itself.
class EventCalendarKeyboardSensor extends KeyboardSensor {
  constructor(props: SensorProps<KeyboardSensorOptions & Held>) {
    super(props);
    const c = props.options.controller;
    hold(c, this, true);
    const internals = this as unknown as KeyboardInternals;
    const handle = internals.handleKeyDown;
    internals.handleKeyDown = (event: Event) => {
      if (c.sensor.dead.has(this)) {
        internals.listeners.removeAll();
        return;
      }
      handle(event);
    };
  }
}

const SILENT: Announcements = {
  onDragStart: () => undefined,
  onDragOver: () => undefined,
  onDragEnd: () => undefined,
  onDragCancel: () => undefined,
};
const ACCESSIBILITY = {
  announcements: SILENT,
  screenReaderInstructions: { draggable: "" },
  restoreFocus: false,
};
const KEYBOARD_CODES = {
  start: ["Space"],
  cancel: ["Escape"],
  end: ["Space", "Enter"],
};
const ARROWS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
const NO_TRANSITION = () => undefined;

const restrictToVerticalAxis: Modifier = ({ transform }) => ({
  ...transform,
  x: 0,
});
const restrictToHorizontalAxis: Modifier = ({ transform }) => ({
  ...transform,
  y: 0,
});

function blockedGesture(c: Controller, id: string, input: "pointer" | "touch") {
  const draggable = findDragData(c, id);
  const occurrence = draggable?.occurrenceKey
    ? c.index?.byKey.get(draggable.occurrenceKey)
    : undefined;
  if (!c.blockedUntilRelease) {
    c.blockedUntilRelease = true;
    document.addEventListener("pointerup", c.listen.release, true);
    document.addEventListener("mouseup", c.listen.release, true);
    document.addEventListener("touchend", c.listen.release, true);
    c.drag.set({ ...c.drag.get(), blocked: true });
    if (occurrence && draggable?.blocked)
      c.latest.onDragBlocked?.(occurrence, { ...draggable.blocked, input });
  }
}

// Draggable data is kept by id while mounted, so a sensor can read it before dnd-kit does.
const dragRegistry = new WeakMap<
  Controller,
  Map<string, EventCalendarDragData>
>();

function findDragData(c: Controller, id: string) {
  return dragRegistry.get(c)?.get(id);
}

function rectOf(node: Element | null | undefined): EventCalendarRect | null {
  if (!node) return null;
  const rect = node.getBoundingClientRect();

  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

function proposalKey(
  p: {
    start: number;
    end: number;
    allDay: boolean;
    resourceId: string | undefined;
  } | null,
) {
  return p ? `${p.start}|${p.end}|${p.allDay}|${p.resourceId ?? ""}` : "";
}

function updateOf(
  s: Session,
  p: {
    start: number;
    end: number;
    allDay: boolean;
    resourceId: string | undefined;
  },
): EventCalendarUpdate<unknown> | null {
  const occurrence = s.occurrence;
  if (!occurrence) return null;
  const startMoved = p.start !== +occurrence.start;
  const gesture: EventCalendarGesture =
    s.data.kind === "resize-start" || s.data.kind === "resize-end"
      ? s.data.kind
      : startMoved || p.resourceId !== occurrence.event.resourceId
        ? "move"
        : p.end !== +occurrence.end
          ? "resize-end"
          : "move";

  return {
    occurrence,
    event: occurrence.event,
    start: new Date(p.start),
    end: new Date(p.end),
    allDay: p.allDay,
    resourceId: p.resourceId,
    gesture,
    input: s.input,
  };
}

function slotOf(s: Session, p: EventCalendarProposal): EventCalendarSlot {
  return {
    start: new Date(p.start),
    end: new Date(p.end),
    allDay: false,
    resourceId: p.resourceId,
    input: s.input,
  };
}

// The live verdict: the component's own refusals first, then canDropEvent's.
function judge(c: Controller, s: Session, p: EventCalendarProposal | null) {
  if (!p || !p.valid) return { valid: false, reason: undefined };
  if (s.data.kind === "create") {
    const ok = c.latest.canSelectSlot?.(slotOf(s, p)) ?? true;

    return { valid: ok !== false, reason: undefined };
  }
  if (p.unchanged) return { valid: true, reason: undefined };
  const update = updateOf(s, p);
  const verdict = update ? (c.latest.canDropEvent?.(update) ?? true) : false;
  if (typeof verdict === "string") return { valid: false, reason: verdict };

  return { valid: verdict !== false, reason: undefined };
}

function placeLabel(
  c: Controller,
  p: { start: number; end: number; allDay: boolean },
) {
  const settings = c.settings;
  if (!settings) return "";
  const { dates, formatters, ctx } = settings;
  const first = dates.localDay(p.start);
  const last = dates.localDay(Math.max(p.start, p.end - 1));
  const day = formatters.dayLabel(dates.dayStart(first), ctx);
  if (p.allDay)
    return last > first
      ? `${ctx.labels.allDay}, ${day} – ${formatters.dayLabel(dates.dayStart(last), ctx)}`
      : `${ctx.labels.allDay}, ${day}`;

  return `${day}, ${formatters.timeRange(new Date(p.start), new Date(p.end), ctx)}`;
}

function publish(c: Controller) {
  const s = c.session;
  if (!s) {
    c.drag.set({ ...DRAG_IDLE, blocked: c.drag.get().blocked });
    return;
  }
  const p = s.proposal;
  const key = `${proposalKey(p)}#${s.verdict.valid}#${s.verdict.reason ?? ""}#${s.pointer?.x ?? ""},${s.pointer?.y ?? ""}`;
  if (key === s.shown) return;
  s.shown = key;
  const previous = c.drag.get();
  c.drag.set({
    active: {
      key: s.data.occurrenceKey ?? "",
      kind: s.data.kind,
      part: s.data.part,
      keyboard: s.keyboard,
      dayKey: s.data.dayKey,
      resourceId: s.data.resourceId,
      granularity: s.data.granularity,
    },
    copy: s.data.kind === "move" ? (s.data.renderCopy ?? null) : null,
    proposal: p
      ? {
          start: p.start,
          end: p.end,
          allDay: p.allDay,
          resourceId: p.resourceId,
        }
      : null,
    refused: !!p && !s.verdict.valid,
    reason: s.verdict.reason,
    pointer: s.pointer,
    blocked: previous.blocked,
    fontSize: previous.fontSize,
  });
}

function settingsBounds(c: Controller) {
  return { minDay: c.settings?.minDay, maxDay: c.settings?.maxDay };
}

function startDrag(c: Controller, event: DragStartEvent) {
  const data = event.active.data.current as EventCalendarDragData | undefined;
  const settings = c.settings;
  if (!data || !settings) return;
  const occurrence = data.occurrenceKey
    ? c.index?.byKey.get(data.occurrenceKey)
    : undefined;
  if (data.kind !== "create" && !occurrence) return;
  const activator = event.activatorEvent;
  const keyboard =
    typeof KeyboardEvent !== "undefined" && activator instanceof KeyboardEvent;
  const touch =
    typeof TouchEvent !== "undefined" && activator instanceof TouchEvent;
  const { dates } = settings;
  const point = pointOf(activator);
  const column = sourceColumn(c, data);
  const pointerMinute =
    point && column
      ? eventCalendarPointerMinute(point.y, column, data.dayStart, data.dayEnd)
      : data.dayStart;
  const start = occurrence
    ? +occurrence.start
    : dates.instantAt(data.dayKey, pointerMinute);
  const firstDay = occurrence ? dates.localDay(start) : data.dayKey;
  const grabbed =
    data.granularity === "day" && point
      ? (dayUnder(c, data, point) ?? data.dayKey)
      : data.dayKey;
  const s: Session = {
    data,
    occurrence,
    keyboard,
    input: keyboard ? "keyboard" : touch ? "touch" : "pointer",
    rtl: c.root ? getComputedStyle(c.root).direction === "rtl" : false,
    grab: {
      dayOffset: grabbed - firstDay,
      minuteOffset: occurrence
        ? pointerMinute -
          (dates.wallMinute(start) - (data.dayKey - firstDay) * 1440)
        : 0,
    },
    anchor:
      data.kind === "create"
        ? {
            dayKey: data.dayKey,
            minute: pointerMinute,
            resourceId: data.resourceId,
          }
        : undefined,
    pointer: point,
    start,
    end: occurrence ? +occurrence.end : start,
    resourceId: occurrence ? occurrence.event.resourceId : data.resourceId,
    proposal: null,
    verdict: { valid: true, reason: undefined },
    shown: "",
    overDay: false,
  };
  c.session = s;
  listen(c, keyboard);
  const fontSize = c.root ? getComputedStyle(c.root).fontSize : "";
  c.drag.set({ ...c.drag.get(), fontSize });
  if (keyboard && occurrence) {
    s.proposal = {
      start: s.start,
      end: s.end,
      allDay: occurrence.allDay,
      resourceId: s.resourceId,
      valid: true,
      unchanged: true,
    };
    announce(
      c,
      settings.labels.pickedUp({
        label: settings.formatters.eventLabel(occurrence, settings.ctx),
      }),
    );
  }
  publish(c);
}

function pointOf(event: Event | null) {
  if (!event) return null;
  if ("clientX" in event && typeof event.clientX === "number")
    return { x: event.clientX, y: (event as MouseEvent).clientY };
  const touch =
    (event as TouchEvent).touches?.[0] ??
    (event as TouchEvent).changedTouches?.[0];

  return touch ? { x: touch.clientX, y: touch.clientY } : null;
}

// A bar grabbed past its first day: the day under the pointer, so the bar does not jump.
function dayUnder(
  c: Controller,
  data: EventCalendarDragData,
  point: { x: number; y: number },
) {
  const nodes = c.root?.querySelectorAll("[data-event-calendar-drop]") ?? [];
  for (const node of nodes) {
    const [, part, kind, dayKey] = JSON.parse(
      node.getAttribute("data-event-calendar-drop") ?? "[]",
    ) as [string, string, string, number];
    const rect = rectOf(node);
    if (part === data.part && kind === "day" && rect && inside(rect, point))
      return dayKey;
  }

  return null;
}

// The source's own column, measured live: the grab's minute is read from it.
function sourceColumn(c: Controller, data: EventCalendarDragData) {
  const find = (resourceId: string | undefined) =>
    c.root?.querySelector(
      `[data-event-calendar-drop="${CSS.escape(dropId(data.part, data.granularity, data.dayKey, resourceId))}"]`,
    );

  return rectOf(find(data.resourceId) ?? find(undefined));
}

// A place without a resource takes any: a grid that does not split by resource keeps the event's own.
function sameResource(place: string | undefined, other: string | undefined) {
  return place === undefined || other === undefined || place === other;
}

function dropId(
  part: string,
  kind: "time" | "day",
  dayKey: number,
  resourceId: string | undefined,
) {
  return JSON.stringify(["drop", part, kind, dayKey, resourceId ?? null]);
}

function dropDataOf(container: { data: { current?: unknown } }) {
  return container.data.current as EventCalendarDropData | undefined;
}

// Pointer drags: day targets, then clipped time columns, then the nearest column inside the root.
function collide(
  c: Controller,
  args: Parameters<CollisionDetection>[0],
): Collision[] {
  const s = c.session;
  if (!s) return [];
  if (s.keyboard) {
    const place = keyboardDrop(c, s, args.droppableContainers);

    return place ? [{ id: place }] : [];
  }
  if (args.pointerCoordinates) s.pointer = { ...args.pointerCoordinates };
  const targets: EventCalendarHitTarget[] = [];
  for (const container of args.droppableContainers) {
    const data = dropDataOf(container);
    if (!data || data.part !== s.data.part) continue;
    const rect =
      data.kind === "day"
        ? rectOf(container.node.current)
        : (args.droppableRects.get(container.id) ??
          rectOf(container.node.current));
    if (!rect) continue;
    targets.push({
      id: String(container.id),
      kind: data.kind,
      rect,
      clip: data.clip?.() ?? null,
    });
  }
  const hit = hitEventCalendarTarget(s.pointer, targets, rectOf(c.root));
  // Over a sticky day target the grid must not scroll under the pointer.
  s.overDay = targets.some(
    (target) => target.id === hit && target.kind === "day",
  );

  return hit ? [{ id: hit }] : [];
}

function keyboardDrop(
  c: Controller,
  s: Session,
  containers: readonly { id: string | number; data: { current?: unknown } }[],
) {
  const settings = c.settings;
  if (!settings) return null;
  const dayKey = settings.dates.localDay(s.proposal?.start ?? s.start);
  const resourceId = s.proposal?.resourceId ?? s.resourceId;
  for (const container of containers) {
    const data = dropDataOf(container);
    if (
      data &&
      data.part === s.data.part &&
      data.kind === s.data.granularity &&
      data.dayKey === dayKey &&
      sameResource(data.resourceId, resourceId)
    )
      return String(container.id);
  }

  return null;
}

function moveDrag(c: Controller, event: DragMoveEvent) {
  const s = c.session;
  const settings = c.settings;
  if (!s || s.keyboard || !settings) return;
  const over = event.over;
  const data = over?.data.current as EventCalendarDropData | undefined;
  if (!over || !data || !s.pointer) {
    s.proposal = null;
    s.verdict = { valid: false, reason: undefined };
    publish(c);
    return;
  }
  const node = c.root?.querySelector(
    `[data-event-calendar-drop="${CSS.escape(String(over.id))}"]`,
  );
  const rect = rectOf(node) ?? over.rect;
  const minute =
    data.kind === "time"
      ? eventCalendarPointerMinute(
          s.pointer.y,
          rect,
          data.dayStart,
          data.dayEnd,
        )
      : undefined;
  s.proposal = proposeEventCalendarChange({
    dates: settings.dates,
    gesture:
      s.data.kind === "create"
        ? "create"
        : s.data.kind === "blocked"
          ? "move"
          : s.data.kind,
    granularity: s.data.granularity,
    target: {
      kind: data.kind,
      dayKey: data.dayKey,
      resourceId: data.resourceId,
      minute,
    },
    occurrence: s.occurrence,
    grab: s.grab,
    anchor: s.anchor,
    snapMinutes: settings.snapMinutes,
    dayStart: data.dayStart,
    dayEnd: data.dayEnd,
    ...settingsBounds(c),
  });
  s.verdict = judge(c, s, s.proposal);
  publish(c);
}

type Arrow = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";

// A keyboard step lands on a place: a hidden day takes one more step, an edge says so and stays.
function keyStep(c: Controller, event: KeyboardEvent, context: SensorContext) {
  if (!ARROWS.has(event.code)) return undefined;
  event.preventDefault();
  const s = c.session;
  const settings = c.settings;
  if (!s?.keyboard || !settings || !s.occurrence || !s.proposal)
    return undefined;
  const arrow = event.code as Arrow;
  const horizontal = arrow === "ArrowLeft" || arrow === "ArrowRight";
  const forward =
    arrow === "ArrowDown" || arrow === (s.rtl ? "ArrowLeft" : "ArrowRight");
  const sign = forward ? 1 : -1;
  const next = nextPlace(
    c,
    s,
    settings,
    event.shiftKey,
    horizontal,
    sign,
    context,
  );
  if (!next) {
    announce(c, settings.labels.edge);
    return undefined;
  }
  s.proposal = next;
  s.verdict = judge(c, s, next);
  publish(c);
  const label = placeLabel(c, next);
  announce(
    c,
    settings.labels.over({
      label,
      refused: s.verdict.valid
        ? undefined
        : settings.labels.hint({ reason: s.verdict.reason }),
    }),
  );

  return keyCoordinates(c, s, next, context);
}

function timeColumns(s: Session, context: SensorContext) {
  const columns: EventCalendarDropData[] = [];
  for (const container of context.droppableContainers.getEnabled()) {
    const data = dropDataOf(container);
    if (data && data.part === s.data.part && data.kind === "time")
      columns.push(data);
  }

  return columns.sort((a, b) => a.order - b.order);
}

function nextPlace(
  c: Controller,
  s: Session,
  settings: SettingsValue,
  shift: boolean,
  horizontal: boolean,
  sign: number,
  context: SensorContext,
): EventCalendarProposal | null {
  const { dates, snapMinutes } = settings;
  const current = s.proposal!;
  const occurrence = s.occurrence!;
  const elapsed = current.end - current.start;
  const bounds = settingsBounds(c);
  const fits = (p: EventCalendarProposal | null) => (p && p.valid ? p : null);
  if (s.data.layout === "time") {
    const { dayStart, dayEnd } = s.data;
    if (!horizontal) {
      if (shift) {
        if (!settings.can.resize) return null;
        const endDay = dates.localDay(current.end - 1);
        const end = stepEventCalendarMinute(
          dates,
          current.end,
          sign * snapMinutes,
        );
        const endsOn = dates.localDay(end);
        const minute =
          endsOn === endDay
            ? dates.wallMinute(end)
            : endsOn === endDay + 1 && dates.wallMinute(end) === 0
              ? 1440
              : -1;
        if (minute < dayStart || minute > dayEnd) return null;
        if (end < current.start + snapMinutes * MINUTE_MS) return null;

        return withBounds({ ...current, end, unchanged: false }, dates, bounds);
      }
      const day = dates.localDay(current.start);
      const start = stepEventCalendarMinute(
        dates,
        current.start,
        sign * snapMinutes,
      );
      const minute = dates.wallMinute(start);
      if (
        dates.localDay(start) !== day ||
        minute < dayStart ||
        minute >
          latestTimedStart(dates, occurrence, dayStart, dayEnd, snapMinutes)
      )
        return null;

      return withBounds(
        { ...current, start, end: start + elapsed, unchanged: false },
        dates,
        bounds,
      );
    }
    if (shift) return null;
    const columns = timeColumns(s, context);
    const day = dates.localDay(current.start);
    const at = columns.findIndex(
      (column) =>
        column.dayKey === day &&
        sameResource(column.resourceId, current.resourceId),
    );
    const target = columns[at + sign];
    if (at === -1 || !target) return null;
    const start = dates.instantAt(
      target.dayKey,
      dates.wallMinute(current.start),
    );

    return withBounds(
      {
        ...current,
        start,
        end: start + elapsed,
        resourceId: target.resourceId ?? current.resourceId,
        unchanged: false,
      },
      dates,
      bounds,
    );
  }
  const shown = (p: EventCalendarProposal | null) => {
    const { firstDay, lastDay } = s.data;
    if (!p) return null;
    const from = dates.localDay(p.start);
    const to = dates.localDay(Math.max(p.start, p.end - 1));
    const inside = shift
      ? lastDay === undefined || to <= lastDay
      : (firstDay === undefined || from >= firstDay) &&
        (lastDay === undefined || from <= lastDay);

    return inside ? p : null;
  };
  const step = s.data.layout === "month" && !horizontal ? 7 : 1;
  if (s.data.layout === "lane" && !horizontal) return null;
  if ((s.data.layout === "month" || !settings.can.resize) && shift) return null;
  const hidden = settings.hidden;
  const first = dates.localDay(current.start);
  const last = dates.localDay(Math.max(current.start, current.end - 1));
  for (let tries = 1; tries <= 7; tries += 1) {
    const delta = sign * step * tries;
    if (shift) {
      const target = last + delta;
      if (target < first) return null;
      if (hidden.has(dates.weekday(target)) && step === 1) continue;

      return shown(
        fits(
          proposeEventCalendarChange({
            dates,
            gesture: "resize-end",
            granularity: "day",
            target: { kind: "day", dayKey: target },
            occurrence: {
              ...occurrence,
              start: new Date(current.start),
              end: new Date(current.end),
            },
            ...bounds,
          }),
        ),
      );
    }
    const target = first + delta;
    if (hidden.has(dates.weekday(target)) && step === 1) continue;

    return shown(
      fits(
        proposeEventCalendarChange({
          dates,
          gesture: "move",
          granularity: "day",
          target: {
            kind: "day",
            dayKey: target,
            resourceId: current.resourceId,
          },
          occurrence: {
            ...occurrence,
            start: new Date(current.start),
            end: new Date(current.end),
          },
          ...bounds,
        }),
      ),
    );
  }

  return null;
}

function withBounds(
  p: EventCalendarProposal,
  dates: EventCalendarDates,
  { minDay, maxDay }: { minDay?: number; maxDay?: number },
) {
  const first = dates.localDay(p.start);
  const last = dates.localDay(Math.max(p.start, p.end - 1));
  if (
    (minDay !== undefined && first < minDay) ||
    (maxDay !== undefined && last > maxDay)
  )
    return null;

  return p;
}

// The copy follows the place on screen; the sensor scrolls it into view itself.
function keyCoordinates(
  c: Controller,
  s: Session,
  p: EventCalendarProposal,
  context: SensorContext,
) {
  const settings = c.settings;
  if (!settings) return undefined;
  const placeOf = (resourceId: string | undefined) =>
    context.droppableRects.get(
      dropId(
        s.data.part,
        s.data.granularity,
        settings.dates.localDay(p.start),
        resourceId,
      ),
    );
  const rect =
    placeOf(s.data.granularity === "time" ? p.resourceId : s.data.resourceId) ??
    placeOf(undefined);
  if (!rect) return undefined;
  if (s.data.granularity === "day") return { x: rect.left, y: rect.top };
  const minute = settings.dates.wallMinute(p.start);
  const span = Math.max(1, s.data.dayEnd - s.data.dayStart);

  return {
    x: rect.left,
    y: rect.top + ((minute - s.data.dayStart) / span) * rect.height,
  };
}

function cancelDrag(c: Controller) {
  if (!c.session) return;
  finish(c, "cancelled");
  killSensor(c);
}

function finish(c: Controller, outcome: "dropped" | "cancelled") {
  const s = c.session;
  const settings = c.settings;
  if (!s) return;
  c.session = null;
  c.endedAt = Date.now();
  unlisten(c);
  publish(c);
  if (!settings) return;
  const { labels } = settings;
  const title = s.occurrence?.event.title ?? "";
  const p = s.proposal;
  if (outcome === "cancelled" || !p) {
    if (s.keyboard && s.occurrence) announce(c, labels.cancelled({ title }));
  } else if (s.data.kind === "create") {
    if (!s.verdict.valid)
      announce(c, labels.refused({ reason: s.verdict.reason }));
    else {
      c.latest.onSlotSelect?.(slotOf(s, p));
      if (s.keyboard) announce(c, labels.created({ label: placeLabel(c, p) }));
    }
  } else if (p.unchanged) {
    if (s.keyboard) announce(c, labels.cancelled({ title }));
  } else if (!s.verdict.valid) {
    const update = updateOf(s, p);
    if (update) c.latest.onDropRefused?.(update, { reason: s.verdict.reason });
    announce(c, labels.refused({ reason: s.verdict.reason }));
  } else {
    const update = updateOf(s, p);
    const accepted = update
      ? c.latest.onEventUpdate?.(update) !== false
      : false;
    if (!accepted) announce(c, labels.refused({}));
    else {
      const label = placeLabel(c, p);
      announce(
        c,
        update?.gesture === "move"
          ? labels.moved({ label })
          : labels.resized({ label }),
      );
      // Focus held on the source follows the moved chip, which may remount elsewhere.
      const holder = document.activeElement;
      if (
        s.occurrence &&
        (s.keyboard ||
          (holder instanceof HTMLElement &&
            holder.getAttribute("data-event-calendar-key") ===
              s.occurrence.key))
      )
        requestFocus(c, "event", s.occurrence.key, true);
    }
  }
  const fold = c.pendingFold;
  c.pendingFold = null;
  fold?.();
}

// A click right after a gesture, the second of a double click, or one during a grab is not a press.
function pressCounts(c: Controller, event: React.MouseEvent) {
  if (c.session) return false;
  if (event.detail > 1) return false;

  return Date.now() - c.endedAt >= 250;
}

// Navigation: active and visible ranges per view, steps, and the anchor clamped into bounds.
interface EventCalendarNavigationOptions {
  dates: EventCalendarDates;
  dayCount: number;
  agendaDays: number;
  hidden: ReadonlySet<number>;
  minDay?: number;
  maxDay?: number;
}

interface EventCalendarRangeKeys {
  activeFirst: number;
  activeEnd: number;
  visible: number[];
}

function isHidden(
  dates: EventCalendarDates,
  hidden: ReadonlySet<number>,
  dayKey: number,
) {
  return hidden.size < 7 && hidden.has(dates.weekday(dayKey));
}

function visibleFrom(
  dates: EventCalendarDates,
  hidden: ReadonlySet<number>,
  dayKey: number,
  direction: 1 | -1,
) {
  let key = dayKey;
  for (let i = 0; i < 7 && isHidden(dates, hidden, key); i += 1)
    key += direction;

  return key;
}

function clampEventCalendarAnchor(
  dayKey: number,
  o: EventCalendarNavigationOptions,
) {
  let key = dayKey;
  if (o.minDay !== undefined && key < o.minDay) key = o.minDay;
  if (o.maxDay !== undefined && key > o.maxDay) key = o.maxDay;
  const forward = visibleFrom(o.dates, o.hidden, key, 1);
  if (o.maxDay === undefined || forward <= o.maxDay) return forward;

  return visibleFrom(o.dates, o.hidden, key, -1);
}

function eventCalendarRange(
  view: EventCalendarView,
  anchor: number,
  o: EventCalendarNavigationOptions,
): EventCalendarRangeKeys {
  const { dates, hidden } = o;
  const shown = (keys: number[]) =>
    keys.filter((key) => !isHidden(dates, hidden, key));
  if (view === "day")
    return { activeFirst: anchor, activeEnd: anchor + 1, visible: [anchor] };
  if (view === "days") {
    const visible: number[] = [];
    for (let key = anchor; visible.length < o.dayCount; key += 1)
      if (!isHidden(dates, hidden, key)) visible.push(key);

    return {
      activeFirst: visible[0]!,
      activeEnd: visible[visible.length - 1]! + 1,
      visible,
    };
  }
  if (view === "week") {
    const first = dates.weekStart(anchor);

    return {
      activeFirst: first,
      activeEnd: first + 7,
      visible: shown(dates.dayKeys(first, 7)),
    };
  }
  if (view === "month") {
    const first = dates.monthStart(anchor);

    return {
      activeFirst: first,
      activeEnd: dates.addMonths(first, 1),
      visible: shown(dates.monthGrid(first)),
    };
  }

  return {
    activeFirst: anchor,
    activeEnd: anchor + o.agendaDays,
    visible: dates.dayKeys(anchor, o.agendaDays),
  };
}

function stepEventCalendar(
  view: EventCalendarView,
  anchor: number,
  direction: 1 | -1,
  o: EventCalendarNavigationOptions,
) {
  const { dates, hidden } = o;
  let key = anchor;
  if (view === "day" || view === "days") {
    const count = view === "day" ? 1 : o.dayCount;
    for (let moved = 0; moved < count;) {
      key += direction;
      if (!isHidden(dates, hidden, key)) moved += 1;
    }
  } else if (view === "week") key = anchor + direction * 7;
  else if (view === "month") key = dates.addMonths(anchor, direction);
  else key = anchor + direction * o.agendaDays;

  return clampEventCalendarAnchor(key, o);
}

function canStepEventCalendar(
  view: EventCalendarView,
  anchor: number,
  direction: 1 | -1,
  o: EventCalendarNavigationOptions,
) {
  const here = eventCalendarRange(view, anchor, o).activeFirst;
  const there = eventCalendarRange(
    view,
    stepEventCalendar(view, anchor, direction, o),
    o,
  ).activeFirst;

  return direction === 1 ? there > here : there < here;
}

// The settings every part reads: memoised by content, so inline props re-render nothing.
interface SettingsValue {
  dates: EventCalendarDates;
  timeZone: string;
  locale: EventCalendarLocale;
  weekStartsOn: EventCalendarWeekday;
  labels: EventCalendarLabels;
  formatters: EventCalendarFormatters;
  ctx: EventCalendarFormatContext;
  snapMinutes: number;
  dayCount: number;
  agendaDays: number;
  hidden: ReadonlySet<number>;
  isOff: (dayKey: number) => boolean | string;
  minDay: number | undefined;
  maxDay: number | undefined;
  can: {
    update: boolean;
    move: boolean;
    resize: boolean;
    create: boolean;
    click: boolean;
  };
  selectedEventId: string | null | undefined;
  instructionsIds: Record<EventCalendarDragLayout, string>;
  createInstructionsId: string;
  portalContainer: HTMLElement | null | undefined;
  scope: EventCalendarScopeValues;
  controller: Controller;
}

interface EventCalendarNavigationValue {
  date: Date | null;
  view: EventCalendarView;
  title: string;
  activeRange: EventCalendarRange | null;
  visibleRange: EventCalendarRange | null;
  visibleDays: Date[];
  previous: (event?: Event) => void;
  next: (event?: Event) => void;
  today: (event?: Event) => void;
  goTo: (date: Date, event?: Event) => void;
  canPrevious: boolean;
  canNext: boolean;
  isToday: boolean;
}

interface EventCalendarViewValue {
  view: EventCalendarView;
  views: readonly EventCalendarView[];
  dayCount: number;
  setView: (view: EventCalendarView, event?: Event) => void;
}

interface PartValue {
  index: EventCalendarIndex<unknown>;
  anchorKey: number | null;
  todayKey: number | null;
  visibleKeys: readonly number[];
  activeFirst: number | null;
  activeEnd: number | null;
}

const SettingsContext = React.createContext<SettingsValue | null>(null);
const NavigationContext =
  React.createContext<EventCalendarNavigationValue | null>(null);
const ViewContext = React.createContext<EventCalendarViewValue | null>(null);
const PartContext = React.createContext<PartValue | null>(null);
const NowContext = React.createContext<{ fixed: number | null } | null>(null);

function useRequired<T>(context: React.Context<T | null>, name: string): T {
  const value = React.useContext(context);
  if (value === null)
    throw new Error(`${name} must be used within an <EventCalendar />.`);

  return value;
}

function useEventCalendarNavigation() {
  return useRequired(NavigationContext, "useEventCalendarNavigation");
}

function useEventCalendarView() {
  return useRequired(ViewContext, "useEventCalendarView");
}

function useEventCalendarActions(): EventCalendarActions {
  return useRequired(SettingsContext, "useEventCalendarActions").controller
    .actions;
}

// The clock read through a selector: a tick re-renders only readers whose selected value changed.
function useEventCalendarNow(): Date | null;
function useEventCalendarNow<
  T extends string | number | boolean | null | undefined,
>(selector: (now: Date | null) => T): T;
// Only the store the call reads subscribes; a fixed now is drawn on the server too.
function useEventCalendarNow<T>(selector?: (now: Date | null) => T) {
  const { fixed } = useRequired(NowContext, "useEventCalendarNow");
  const live = fixed === null;
  const plain = selector === undefined;
  const ms = React.useSyncExternalStore(
    live && plain ? subscribeClock : subscribeNothing,
    () => (!plain ? null : live ? clockSnapshot() * MINUTE_MS : fixed),
    () => (plain ? fixed : null),
  );
  const selected = React.useSyncExternalStore(
    live && !plain ? subscribeClock : subscribeNothing,
    () =>
      selector
        ? selector(new Date(live ? clockSnapshot() * MINUTE_MS : fixed))
        : null,
    () => (selector ? selector(fixed === null ? null : new Date(fixed)) : null),
  );
  const date = React.useMemo(() => (ms === null ? null : new Date(ms)), [ms]);

  return selector ? selected : date;
}

interface EventCalendarDay {
  day: Date;
  key: number;
  isToday: boolean;
  isOff: boolean | string;
  isOutside: boolean;
  occurrences: readonly EventCalendarOccurrence<unknown>[];
}

function useEventCalendarDays(): EventCalendarDay[] {
  const settings = useRequired(SettingsContext, "useEventCalendarDays");
  const part = useRequired(PartContext, "useEventCalendarDays");

  return React.useMemo(() => {
    const { dates, isOff } = settings;
    const { index, todayKey, visibleKeys, activeFirst, activeEnd } = part;

    return visibleKeys.map((key) => ({
      day: dates.dayStart(key),
      key,
      isToday: key === todayKey,
      isOff: isOff(key),
      isOutside:
        activeFirst === null ||
        activeEnd === null ||
        key < activeFirst ||
        key >= activeEnd,
      occurrences: index.onDay(key),
    }));
  }, [settings, part]);
}

interface EventCalendarPartSeam {
  settings: SettingsValue;
  dates: EventCalendarDates;
  index: EventCalendarIndex<unknown>;
  navigation: EventCalendarNavigationValue;
  anchorKey: number | null;
  todayKey: number | null;
  visibleKeys: readonly number[];
  announce: (text: string) => void;
  actions: EventCalendarActions;
  controller: Controller;
}

// The seam the views build on: dates, the index, navigation and the controller, in one read.
// A view part passes its own name, so a part outside a root names itself in the throw.
function useEventCalendarPart(
  name = "useEventCalendarPart",
): EventCalendarPartSeam {
  const settings = useRequired(SettingsContext, name);
  const navigation = useRequired(NavigationContext, name);
  const part = useRequired(PartContext, name);

  return React.useMemo(
    () => ({
      settings,
      dates: settings.dates,
      index: part.index,
      navigation,
      anchorKey: part.anchorKey,
      todayKey: part.todayKey,
      visibleKeys: part.visibleKeys,
      announce: settings.controller.actions.announce,
      actions: settings.controller.actions,
      controller: settings.controller,
    }),
    [settings, navigation, part],
  );
}

function useEventCalendarDrag<T>(
  selector: (state: EventCalendarDragState) => T,
): T {
  const { controller } = useRequired(SettingsContext, "useEventCalendarDrag");

  return React.useSyncExternalStore(
    controller.drag.subscribe,
    () => selector(controller.drag.get()),
    () => selector(DRAG_IDLE),
  );
}

// Ids are composed, so they are the same across renders and remounts; the part keeps twins apart.
// A create id adds its resource: a day split into resource columns has one create target each.
function eventCalendarDragId(
  kind: EventCalendarDragKind,
  dayKey: number,
  occurrenceKey: string | null,
  part = "",
  resourceId?: string,
) {
  return JSON.stringify(
    resourceId === undefined
      ? [kind, dayKey, occurrenceKey, part]
      : [kind, dayKey, occurrenceKey, part, resourceId],
  );
}

interface EventCalendarDraggableOptions {
  part: string;
  kind: "move" | "resize-start" | "resize-end" | "create";
  dayKey: number;
  occurrence?: EventCalendarOccurrence<unknown>;
  resourceId?: string;
  granularity: "time" | "day";
  layout: EventCalendarDragLayout;
  dayStart?: number;
  dayEnd?: number;
  // The part's first and last drawn days: a keyboard step past them says the edge.
  firstDay?: number;
  lastDay?: number;
  renderCopy?: () => React.ReactNode;
}

// A gesture exists only with its callback; one turned off, or a read-only event, grabs as blocked.
function gestureState(
  settings: SettingsValue,
  kind: EventCalendarDraggableOptions["kind"],
  occurrence: EventCalendarOccurrence<unknown> | undefined,
) {
  if (kind === "create") return settings.can.create ? "on" : "off";
  const resize = kind !== "move";
  if (!settings.can.update) return "off";
  if (occurrence?.event.readOnly) return "read-only";
  if (resize ? !settings.can.resize : !settings.can.move)
    return "interactions-off";

  return "on";
}

function useEventCalendarDraggable(options: EventCalendarDraggableOptions) {
  const settings = useRequired(SettingsContext, "useEventCalendarDraggable");
  const c = settings.controller;
  const state = gestureState(settings, options.kind, options.occurrence);
  const kind: EventCalendarDragKind =
    state === "read-only" || state === "interactions-off"
      ? "blocked"
      : options.kind;
  const id = eventCalendarDragId(
    options.kind,
    options.dayKey,
    options.occurrence?.key ?? null,
    options.part,
    options.kind === "create" ? options.resourceId : undefined,
  );
  const blockedId = kind === "blocked" ? JSON.stringify(["blocked", id]) : id;
  const data = React.useMemo<EventCalendarDragData>(
    () => ({
      kind,
      part: options.part,
      dayKey: options.dayKey,
      occurrenceKey: options.occurrence?.key,
      resourceId: options.resourceId ?? options.occurrence?.event.resourceId,
      granularity: options.granularity,
      layout: options.layout,
      dayStart: options.dayStart ?? 0,
      dayEnd: options.dayEnd ?? 1440,
      firstDay: options.firstDay,
      lastDay: options.lastDay,
      blocked:
        kind === "blocked"
          ? {
              gesture: options.kind === "move" ? "move" : "resize",
              reason: state === "read-only" ? "read-only" : "interactions-off",
            }
          : undefined,
      renderCopy: options.renderCopy,
    }),
    [
      kind,
      state,
      options.kind,
      options.part,
      options.dayKey,
      options.occurrence,
      options.resourceId,
      options.granularity,
      options.layout,
      options.dayStart,
      options.dayEnd,
      options.firstDay,
      options.lastDay,
      options.renderCopy,
    ],
  );
  const draggable = useDraggable({
    id: blockedId,
    data,
    disabled: state === "off",
  });
  React.useLayoutEffect(
    () => registerDrag(c, blockedId, data),
    [c, blockedId, data],
  );
  const dragging = useEventCalendarDrag(
    (drag) =>
      drag.active !== null &&
      drag.active.part === options.part &&
      drag.active.kind === kind &&
      drag.active.key === (options.occurrence?.key ?? "") &&
      (kind !== "create" ||
        (drag.active.dayKey === options.dayKey &&
          drag.active.resourceId === options.resourceId)),
  );

  return { ...draggable, state, kind, dragging };
}

function registerDrag(c: Controller, id: string, data: EventCalendarDragData) {
  let map = dragRegistry.get(c);
  if (!map) dragRegistry.set(c, (map = new Map()));
  map.set(id, data);

  return () => {
    if (map.get(id) === data) map.delete(id);
  };
}

interface EventCalendarDroppableOptions {
  part: string;
  kind: "time" | "day";
  dayKey: number;
  resourceId?: string;
  order?: number;
  dayStart?: number;
  dayEnd?: number;
  clip?: () => EventCalendarRect | null;
}

function useEventCalendarDroppable(options: EventCalendarDroppableOptions) {
  const settings = useRequired(SettingsContext, "useEventCalendarDroppable");
  const id = dropId(
    options.part,
    options.kind,
    options.dayKey,
    options.resourceId,
  );
  const data = React.useMemo<EventCalendarDropData>(
    () => ({
      kind: options.kind,
      part: options.part,
      dayKey: options.dayKey,
      resourceId: options.resourceId,
      order: options.order ?? options.dayKey,
      dayStart: options.dayStart ?? 0,
      dayEnd: options.dayEnd ?? 1440,
      clip: options.clip,
    }),
    [
      options.kind,
      options.part,
      options.dayKey,
      options.resourceId,
      options.order,
      options.dayStart,
      options.dayEnd,
      options.clip,
    ],
  );
  const droppable = useDroppable({ id, data });
  const { dates } = settings;
  const target = useEventCalendarDrag((drag) => {
    const p = drag.proposal;
    if (!drag.active || !p || drag.active.part !== options.part) return "";
    const first = dates.localDay(p.start);
    const last = dates.localDay(Math.max(p.start, p.end - 1));
    const onDay =
      options.kind === "day"
        ? options.dayKey >= first && options.dayKey <= last
        : options.dayKey === first;
    const sameResource =
      (p.resourceId ?? undefined) === (options.resourceId ?? undefined) ||
      options.resourceId === undefined;
    if (!onDay || !sameResource) return "";

    return drag.refused ? "refused" : "target";
  });

  return {
    setNodeRef: droppable.setNodeRef,
    props: {
      "data-event-calendar-drop": id,
      "data-drop-target": target === "target" || undefined,
      "data-drop-refused": target === "refused" || undefined,
    },
  };
}

// Roving: one tab stop per part, held by id; a stop that leaves hands its place to a neighbour.
interface EventCalendarRovingModel {
  stops: readonly string[];
  initial?: string | null;
  move?: (
    from: string,
    event: React.KeyboardEvent<HTMLElement>,
    rtl: boolean,
  ) => string | null | undefined;
}

interface RovingChoice {
  id: string;
  around: readonly string[];
}

function eventStopId(key: string) {
  return `event\u0001${key}`;
}

function dayStopId(dayKey: number, resourceId?: string) {
  return `day\u0001${dayKey}\u0001${resourceId ?? ""}`;
}

function nearestSurvivor(choice: RovingChoice, stops: readonly string[]) {
  const live = new Set(stops);
  const at = choice.around.indexOf(choice.id);
  for (
    let distance = 1;
    at !== -1 && distance < choice.around.length;
    distance += 1
  ) {
    const after = choice.around[at + distance];
    if (after !== undefined && live.has(after)) return after;
    const before = choice.around[at - distance];
    if (before !== undefined && live.has(before)) return before;
  }

  return null;
}

function findStop(root: HTMLElement | null, part: string, id: string) {
  if (!root) return null;
  const nodes = [
    ...root.querySelectorAll<HTMLElement>(
      `[data-event-calendar-part="${CSS.escape(part)}"][data-event-calendar-stop="${CSS.escape(id)}"]`,
    ),
  ];

  return (
    nodes.find((node) => node.getClientRects().length > 0) ?? nodes[0] ?? null
  );
}

function useEventCalendarRoving(part: string, model: EventCalendarRovingModel) {
  const settings = useRequired(SettingsContext, "useEventCalendarRoving");
  const c = settings.controller;
  const [choice, setChoice] = React.useState<RovingChoice | null>(null);
  const [focusSeq, setFocusSeq] = React.useState(0);
  const { stops } = model;
  let active: string | null = null;
  if (choice && stops.includes(choice.id)) active = choice.id;
  else if (choice) active = nearestSurvivor(choice, stops);
  if (active === null)
    active =
      model.initial != null && stops.includes(model.initial)
        ? model.initial
        : (stops[0] ?? null);
  const wanted = React.useSyncExternalStore(
    c.focus.subscribe,
    c.focus.get,
    serverNull,
  );
  let drawsWanted = false;
  if (wanted) {
    const id =
      wanted.kind === "event" ? eventStopId(String(wanted.value)) : null;
    const day =
      wanted.kind === "day"
        ? stops.find((stop) =>
            stop.startsWith(`day\u0001${wanted.value}\u0001`),
          )
        : null;
    const hit = id && stops.includes(id) ? id : day;
    if (hit) {
      active = hit;
      drawsWanted = true;
    }
  }
  const lost = choice !== null && !stops.includes(choice.id);
  const focus = React.useCallback(
    (id: string) => {
      setChoice({ id, around: stops });
      setFocusSeq((seq) => seq + 1);
    },
    [stops],
  );

  React.useLayoutEffect(() => {
    if (focusSeq === 0 || !active) return;
    findStop(c.root, part, active)?.focus({ preventScroll: false });
  }, [c, part, focusSeq, active]);
  React.useLayoutEffect(() => {
    if (!wanted || !active) return;
    const node = findStop(c.root, part, active);
    if (!node) return;
    (drawsWanted ? wanted.candidates : wanted.fallbacks).push(node);
    queueMicrotask(() => settleFocusRequest(c, wanted));
  });
  React.useLayoutEffect(() => {
    if (!lost || !active) return;
    const holder = document.activeElement;
    if (holder && holder !== document.body) return;
    if (!c.focusWasInside) return;
    findStop(c.root, part, active)?.focus();
  }, [c, part, lost, active]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!model.move || c.session || event.defaultPrevented) return;
    const from = event.currentTarget.getAttribute("data-event-calendar-stop");
    if (!from) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const next = model.move(from, event, rtl);
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    if (next === null) announce(c, settings.labels.edge);
    else focus(next);
  };
  const stopProps = (id: string) => ({
    tabIndex: id === active ? 0 : -1,
    "data-event-calendar-part": part,
    "data-event-calendar-stop": id,
    onKeyDown,
    onFocus: () => {
      if (choice?.id !== id) setChoice({ id, around: stops });
    },
  });

  return { active, focus, stopProps };
}

// The target where a part draws it; a hand-off whose focus fell to the page takes an active stop, else the title.
function settleFocusRequest(c: Controller, request: FocusRequest) {
  if (c.focus.get() !== request) return;
  c.focus.set(null);
  const pick = (nodes: HTMLElement[]) =>
    nodes.find((each) => each.getClientRects().length > 0) ?? nodes[0];
  const node = pick(request.candidates);
  if (node) {
    node.focus();
    return;
  }
  const holder = document.activeElement;
  if (!request.handOff || (holder && holder !== document.body)) return;
  const fallback = pick(request.fallbacks);
  if (fallback) fallback.focus();
  else focusTitle(c);
}

// The scope a portalled host re-sets: the root's custom properties, by literal keys.
interface EventCalendarScopeValues {
  surface: string;
  hour: string;
  lane: string;
  eventMin: string;
  fontSize: string;
}

const EVENT_CALENDAR_VARS = {
  "--event-calendar-surface": "var(--background)",
  "--event-calendar-hour": "4rem",
  "--event-calendar-gutter": "4.5rem",
  "--event-calendar-gutter-narrow": "3rem",
  "--event-calendar-day-header": "1.875rem",
  "--event-calendar-day-header-pad": "0.5rem",
  "--event-calendar-column-min": "0px",
  "--event-calendar-resource-min": "8rem",
  "--event-calendar-event-gutter": "0.75rem",
  "--event-calendar-event-min": "1.5rem",
  "--event-calendar-lane": "1.5rem",
  "--event-calendar-row-min": "4rem",
  "--event-calendar-month-pad": "0.5rem",
  "--event-calendar-agenda-gap": "0.25rem",
  "--event-calendar-agenda-rule": "var(--border)",
  "--event-calendar-off": "var(--muted)",
  "--event-calendar-off-strength": "25%",
  "--event-calendar-today-wash": "3%",
  "--event-calendar-today-rule": "2px",
  "--event-calendar-closed": "var(--muted)",
  "--event-calendar-now-color": "var(--primary)",
  "--event-calendar-now": "1px",
  "--event-calendar-now-dot": "0.375rem",
} as const;

function scopeValues(
  style: React.CSSProperties | undefined,
  fontSize: string,
): EventCalendarScopeValues {
  const read = (key: keyof typeof EVENT_CALENDAR_VARS) => {
    const own = (style as Record<string, unknown> | undefined)?.[key];

    return typeof own === "string" || typeof own === "number"
      ? String(own)
      : EVENT_CALENDAR_VARS[key];
  };

  return {
    surface: read("--event-calendar-surface"),
    hour: read("--event-calendar-hour"),
    lane: read("--event-calendar-lane"),
    eventMin: read("--event-calendar-event-min"),
    fontSize,
  };
}

type EventCalendarScopeProps = useRender.ComponentProps<"div"> & {
  surface?: string;
};

// A portalled host's wrapper: the root's properties again, as the chips there read them.
function EventCalendarScope({
  surface,
  render,
  className,
  ...props
}: EventCalendarScopeProps) {
  const settings = useRequired(SettingsContext, "EventCalendarScope");
  const fontSize = useEventCalendarDrag((drag) => drag.fontSize);
  const v = settings.scope;

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn("contents", className),
        style: {
          "--event-calendar-surface": surface ?? v.surface,
          "--event-calendar-hour": v.hour,
          "--event-calendar-lane": v.lane,
          "--event-calendar-event-min": v.eventMin,
          "--event-calendar-font-size": fontSize || "inherit",
        } as React.CSSProperties,
      },
      props,
    ),
  });
}

// Options compared by content: a new object with the same values keeps the held one.
function shallowEqual(a: object, b: object) {
  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  const keys = Object.keys(left);

  return (
    keys.length === Object.keys(right).length &&
    keys.every((key) => Object.is(left[key], right[key]))
  );
}

function useByContent<T extends object>(value: T): T {
  const [held, setHeld] = React.useState(value);
  const same = shallowEqual(held, value);
  if (!same) setHeld(value);

  return same ? held : value;
}

function mergeKeys<T extends object>(
  keys: readonly (keyof T)[],
  base: T,
  own: Partial<T> | undefined,
): T {
  const merged = { ...base };
  for (const key of keys) merged[key] = own?.[key] ?? base[key];

  return merged;
}

function assignActions(
  ref: React.Ref<EventCalendarActions> | undefined,
  actions: EventCalendarActions,
) {
  if (!ref) return undefined;
  if (typeof ref === "function") {
    const cleanup = ref(actions);

    return () => {
      if (typeof cleanup === "function") cleanup();
      else ref(null);
    };
  }
  ref.current = actions;

  return () => {
    ref.current = null;
  };
}

function syncController(
  c: Controller,
  settings: SettingsValue,
  index: EventCalendarIndex<unknown>,
  latest: Latest,
  drawn: number | null,
) {
  c.settings = settings;
  c.index = index;
  c.latest = latest;
  c.drawn = drawn;
  const key = c.session?.occurrence?.key;
  if (key !== undefined && !index.byKey.has(key)) cancelDrag(c);
}

function holdWideView(c: Controller, view: EventCalendarView) {
  c.wideView = view;
}

function setChevron(
  c: Controller,
  which: "previous" | "next",
  node: HTMLElement | null,
) {
  c.chevrons[which] = node;
}

function setRoot(c: Controller, node: HTMLElement | null) {
  c.root = node;
}

function noteFocus(c: Controller, inside: boolean) {
  c.focusWasInside = inside;
}

// Focus sent outside, or dropped to the page by a node that is still there, left the calendar.
function noteBlur(c: Controller, left: EventTarget, next: EventTarget | null) {
  if (next instanceof Node) {
    if (!c.root?.contains(next)) noteFocus(c, false);
    return;
  }
  queueMicrotask(() => {
    const holder = document.activeElement;
    if (
      left instanceof Node &&
      left.isConnected &&
      !(holder && c.root?.contains(holder))
    )
      noteFocus(c, false);
  });
}

// A fold notes the focused chip or day; once the new view is drawn, focus is handed to it.
function noteFold(c: Controller) {
  c.handOver = null;
  const holder = document.activeElement;
  if (!c.focusWasInside || !(holder instanceof HTMLElement)) return;
  if (!c.root?.contains(holder)) return;
  const stop = holder
    .closest("[data-event-calendar-stop]")
    ?.getAttribute("data-event-calendar-stop");
  const [kind, value] = stop?.split("\u0001") ?? [];
  if (kind === "event" && value) c.handOver = { kind, value };
  else if (kind === "day" && value) c.handOver = { kind, value: Number(value) };
}

function handOver(c: Controller) {
  const held = c.handOver;
  c.handOver = null;
  if (!held) return;
  requestFocus(c, held.kind, held.value, true);
  const request = c.focus.get();
  if (request) queueMicrotask(() => settleFocusRequest(c, request));
}

function setEventCalendarScrollThreshold(c: Controller, threshold: number) {
  c.threshold.set(threshold);
}

const NO_EVENTS: readonly never[] = [];
const NO_DAYS: readonly number[] = [];
const subscribeMounted = () => () => {};
const MOUNTED = () => true;
const NOT_MOUNTED = () => false;

type EventCalendarViewProps =
  | { view: EventCalendarView; defaultView?: never }
  | { view?: undefined; defaultView?: EventCalendarView };

type EventCalendarDateProps =
  | { date: Date; defaultDate?: never }
  | { date?: undefined; defaultDate?: Date };

type EventCalendarOwnProps<TData> = {
  events?: readonly EventCalendarEvent<TData>[];
  views?: readonly EventCalendarView[];
  onViewChange?: (
    view: EventCalendarView,
    details: EventCalendarChangeDetails<EventCalendarViewReason>,
  ) => void;
  onDateChange?: (
    date: Date,
    details: EventCalendarChangeDetails<EventCalendarDateReason>,
  ) => void;
  dayCount?: number;
  agendaDays?: number;
  weekStartsOn?: EventCalendarWeekday;
  hiddenDays?: readonly number[];
  offDays?: EventCalendarOffDays;
  minDate?: Date;
  maxDate?: Date;
  now?: Date;
  timeZone?: string;
  locale?: EventCalendarLocale;
  labels?: Partial<EventCalendarLabels>;
  formatters?: Partial<EventCalendarFormatters>;
  snapMinutes?: number;
  interactions?: EventCalendarInteractions;
  onEventUpdate?: (update: EventCalendarUpdate<TData>) => boolean | void;
  canDropEvent?: (update: EventCalendarUpdate<TData>) => boolean | string;
  onDropRefused?: (
    update: EventCalendarUpdate<TData>,
    details: EventCalendarRefusedDetails,
  ) => void;
  onDragBlocked?: (
    occurrence: EventCalendarOccurrence<TData>,
    details: EventCalendarBlockedDetails,
  ) => void;
  onSlotSelect?: (slot: EventCalendarSlot) => void;
  canSelectSlot?: (slot: EventCalendarSlot) => boolean;
  onEventClick?: (
    occurrence: EventCalendarOccurrence<TData>,
    details: {
      event: React.MouseEvent | React.KeyboardEvent;
      anchor: HTMLElement;
    },
  ) => void;
  selectedEventId?: string | null;
  onRangeChange?: (range: EventCalendarRangeChange) => void;
  collapse?: EventCalendarCollapse;
  actionsRef?: React.Ref<EventCalendarActions>;
  portalContainer?: HTMLElement | null;
};

type EventCalendarProps<TData = unknown> = Omit<
  useRender.ComponentProps<"div">,
  keyof EventCalendarOwnProps<TData> | "defaultValue" | "onChange"
> &
  EventCalendarOwnProps<TData> &
  EventCalendarViewProps &
  EventCalendarDateProps;

const eventCalendarVariants = cva(
  "flex min-w-0 flex-col text-xs data-dragging:cursor-grabbing data-drag-refused:cursor-not-allowed",
);

function clampCount(
  value: number | undefined,
  fallback: number,
  high = Infinity,
) {
  if (value === undefined || !Number.isFinite(value)) return fallback;

  return clampNumber(Math.round(value), 1, high);
}

function rangeOf(
  dates: EventCalendarDates,
  first: number,
  end: number,
): EventCalendarRange {
  return {
    start: new Date(+dates.dayStart(first)),
    end: new Date(+dates.dayStart(end)),
  };
}

function EventCalendar<TData = unknown>({
  events = NO_EVENTS,
  view: viewProp,
  defaultView,
  views: viewsProp,
  onViewChange,
  date: dateProp,
  defaultDate,
  onDateChange,
  dayCount: dayCountProp,
  agendaDays: agendaDaysProp,
  weekStartsOn: weekStartsOnProp,
  hiddenDays,
  offDays,
  minDate,
  maxDate,
  now,
  timeZone: zoneProp,
  locale = enUS,
  labels: labelsProp,
  formatters: formattersProp,
  snapMinutes: snapProp,
  interactions,
  onEventUpdate,
  canDropEvent,
  onDropRefused,
  onDragBlocked,
  onSlotSelect,
  canSelectSlot,
  onEventClick,
  selectedEventId,
  onRangeChange,
  collapse,
  actionsRef,
  portalContainer,
  render,
  className,
  style,
  children,
  ref,
  ...rest
}: EventCalendarProps<TData>) {
  const [message, setMessage] = React.useState<Message | null>(null);
  const [c] = React.useState(() => createController(setMessage));
  const id = React.useId();
  const mounted = React.useSyncExternalStore(
    subscribeMounted,
    MOUNTED,
    NOT_MOUNTED,
  );

  const host = React.useSyncExternalStore(
    subscribeNothing,
    hostZone,
    serverZone,
  );
  const wantedZone = zoneProp ?? host;
  const zoneKnown = React.useMemo(() => knownZone(wantedZone), [wantedZone]);
  const timeZone = zoneKnown ? wantedZone : "UTC";
  const weekStartsOn = weekStartsOnProp ?? locale.options?.weekStartsOn ?? 0;
  const dates = React.useMemo(
    () => createEventCalendarDates({ timeZone, weekStartsOn }),
    [timeZone, weekStartsOn],
  );
  const hiddenKey = (hiddenDays ?? NO_DAYS).join(",");
  const hidden = React.useMemo(
    () => new Set(hiddenKey ? hiddenKey.split(",").map(Number) : []),
    [hiddenKey],
  );
  const dayCount = clampCount(dayCountProp, 3);
  const agendaDays = clampCount(agendaDaysProp, 30);
  const snapMinutes = clampCount(snapProp, 15, 1440);
  const minDay =
    minDate && validDate(minDate) ? dates.localDay(minDate) : undefined;
  const maxDay =
    maxDate && validDate(maxDate) ? dates.localDay(maxDate) : undefined;

  const labels = useByContent(
    mergeKeys(LABEL_KEYS, EVENT_CALENDAR_LABELS, labelsProp),
  );
  const formatters = useByContent(
    mergeKeys(FORMATTER_KEYS, EVENT_CALENDAR_FORMATTERS, formattersProp),
  );
  const ctx = React.useMemo<EventCalendarFormatContext>(
    () => ({ timeZone, locale, weekStartsOn, labels }),
    [timeZone, locale, weekStartsOn, labels],
  );

  const fixedNow = now && validDate(now) ? +now : null;
  const todayKey = React.useSyncExternalStore(
    fixedNow === null ? subscribeClock : subscribeNothing,
    () => dates.localDay(fixedNow ?? clockSnapshot() * MINUTE_MS),
    () => (fixedNow === null ? null : dates.localDay(fixedNow)),
  );
  const nowValue = React.useMemo(() => ({ fixed: fixedNow }), [fixedNow]);

  const offWeekdays = (offDays?.weekdays ?? NO_DAYS).join(",");
  const offDates = (offDays?.dates ?? [])
    .filter(validDate)
    .map((day) => dates.localDay(day))
    .join(",");
  const isOffDay = offDays?.isOffDay;
  const isOff = React.useMemo(() => {
    const weekdays = new Set(
      offWeekdays ? offWeekdays.split(",").map(Number) : [],
    );
    const days = new Set(offDates ? offDates.split(",").map(Number) : []);

    return (dayKey: number): boolean | string => {
      const reason = isOffDay?.(dates.dayStart(dayKey));
      if (typeof reason === "string" && reason) return reason;

      return (
        reason === true ||
        weekdays.has(dates.weekday(dayKey)) ||
        days.has(dayKey)
      );
    };
  }, [dates, offWeekdays, offDates, isOffDay]);

  // Controlled or not is decided at the first render and kept.
  const [viewControlled] = React.useState(viewProp !== undefined);
  const [dateControlled] = React.useState(dateProp !== undefined);
  const [heldView, setHeldView] = React.useState<EventCalendarView>(
    defaultView ?? "week",
  );
  const [heldDate, setHeldDate] = React.useState<Date | null>(
    defaultDate ?? null,
  );
  const [fold, setFold] = React.useState<{
    folded: boolean;
    choice: EventCalendarView | null;
  }>({
    folded: false,
    choice: null,
  });
  const wideView = viewControlled ? (viewProp ?? heldView) : heldView;
  const views = useByContent([...(viewsProp ?? [wideView])]);
  const collapseFits = !collapse || views.includes(collapse.view);
  const view: EventCalendarView =
    !viewControlled && collapse && collapseFits && fold.folded
      ? (fold.choice ?? collapse.view)
      : wideView;

  const navOptions = React.useMemo<EventCalendarNavigationOptions>(
    () => ({ dates, dayCount, agendaDays, hidden, minDay, maxDay }),
    [dates, dayCount, agendaDays, hidden, minDay, maxDay],
  );
  const anchorDate = dateControlled ? (dateProp ?? null) : heldDate;
  const rawKey =
    anchorDate && validDate(anchorDate) ? dates.localDay(anchorDate) : todayKey;
  const anchorKey =
    rawKey === null ? null : clampEventCalendarAnchor(rawKey, navOptions);
  const range = React.useMemo(
    () =>
      anchorKey === null
        ? null
        : eventCalendarRange(view, anchorKey, navOptions),
    [view, anchorKey, navOptions],
  );
  const first = range?.visible[0] ?? 0;
  const last = range ? (range.visible[range.visible.length - 1] ?? -1) : -1;
  const index = React.useMemo(
    () =>
      buildEventCalendarIndex(
        events as readonly EventCalendarEvent<unknown>[],
        dates,
        {
          first,
          last,
        },
      ),
    [events, dates, first, last],
  );

  const navigation = React.useMemo<EventCalendarNavigationValue>(() => {
    const change = (
      key: number,
      reason: EventCalendarDateReason,
      event?: Event,
    ) => {
      const next = new Date(+dates.dayStart(key));
      if (!dateControlled) setHeldDate(next);
      c.latest.onDateChange?.(next, { reason, event });
    };
    const step = (direction: 1 | -1, event?: Event) => {
      if (
        anchorKey === null ||
        !canStepEventCalendar(view, anchorKey, direction, navOptions)
      )
        return;
      change(
        stepEventCalendar(view, anchorKey, direction, navOptions),
        direction === 1 ? "next" : "previous",
        event,
      );
    };
    const activeRange = range
      ? rangeOf(dates, range.activeFirst, range.activeEnd)
      : null;
    const visibleDays = range
      ? range.visible.map((key) => new Date(+dates.dayStart(key)))
      : [];
    const date =
      anchorKey === null ? null : new Date(+dates.dayStart(anchorKey));
    const isToday =
      range !== null &&
      todayKey !== null &&
      todayKey >= range.activeFirst &&
      todayKey < range.activeEnd;

    return {
      date,
      view,
      title:
        date && activeRange
          ? formatters.title({ view, date, activeRange, visibleDays }, ctx)
          : "",
      activeRange,
      visibleRange: range
        ? rangeOf(
            dates,
            range.visible[0] ?? range.activeFirst,
            (range.visible[range.visible.length - 1] ?? range.activeFirst) + 1,
          )
        : null,
      visibleDays,
      previous: (event) => step(-1, event),
      next: (event) => step(1, event),
      today: (event) => {
        if (todayKey === null) return;
        if (isToday) {
          const minute = dates.wallMinute(
            fixedNow ?? clockSnapshot() * MINUTE_MS,
          );
          c.scrollers.forEach((scroll) => scroll(minute));
        }
        change(clampEventCalendarAnchor(todayKey, navOptions), "today", event);
      },
      goTo: (target, event) => {
        if (!validDate(target)) return;
        change(
          clampEventCalendarAnchor(dates.localDay(target), navOptions),
          "goto",
          event,
        );
      },
      canPrevious:
        anchorKey !== null &&
        canStepEventCalendar(view, anchorKey, -1, navOptions),
      canNext:
        anchorKey !== null &&
        canStepEventCalendar(view, anchorKey, 1, navOptions),
      isToday,
    };
  }, [
    c,
    dates,
    view,
    anchorKey,
    range,
    navOptions,
    todayKey,
    fixedNow,
    formatters,
    ctx,
    dateControlled,
  ]);

  const viewValue = React.useMemo<EventCalendarViewValue>(
    () => ({
      view,
      views,
      dayCount,
      setView: (next, event) => {
        if (next === view) return;
        if (!viewControlled) {
          if (fold.folded && collapse && collapseFits)
            setFold({ folded: true, choice: next });
          else setHeldView(next);
        }
        c.latest.onViewChange?.(next, { reason: "switch", event });
      },
    }),
    [
      c,
      view,
      views,
      dayCount,
      viewControlled,
      fold.folded,
      collapse,
      collapseFits,
    ],
  );

  const surface = scopeValues(style, "");
  const scope = React.useMemo<EventCalendarScopeValues>(
    () => ({
      surface: surface.surface,
      hour: surface.hour,
      lane: surface.lane,
      eventMin: surface.eventMin,
      fontSize: "",
    }),
    [surface.surface, surface.hour, surface.lane, surface.eventMin],
  );
  const can = useByContent({
    update: onEventUpdate !== undefined,
    move: onEventUpdate !== undefined && interactions?.move !== false,
    resize: onEventUpdate !== undefined && interactions?.resize !== false,
    create: onSlotSelect !== undefined && interactions?.create !== false,
    click: onEventClick !== undefined,
  });
  const instructionsIds = React.useMemo(
    () => ({
      time: `${id}instructions-time`,
      lane: `${id}instructions-lane`,
      month: `${id}instructions-month`,
    }),
    [id],
  );
  const settings = React.useMemo<SettingsValue>(
    () => ({
      dates,
      timeZone,
      locale,
      weekStartsOn,
      labels,
      formatters,
      ctx,
      snapMinutes,
      dayCount,
      agendaDays,
      hidden,
      isOff,
      minDay,
      maxDay,
      can,
      selectedEventId,
      instructionsIds,
      createInstructionsId: `${id}create`,
      portalContainer,
      scope,
      controller: c,
    }),
    [
      c,
      id,
      dates,
      timeZone,
      locale,
      weekStartsOn,
      labels,
      formatters,
      ctx,
      snapMinutes,
      dayCount,
      agendaDays,
      hidden,
      isOff,
      minDay,
      maxDay,
      can,
      selectedEventId,
      instructionsIds,
      portalContainer,
      scope,
    ],
  );
  const part = React.useMemo<PartValue>(
    () => ({
      index: index as EventCalendarIndex<unknown>,
      anchorKey,
      todayKey,
      visibleKeys: range?.visible ?? NO_DAYS,
      activeFirst: range?.activeFirst ?? null,
      activeEnd: range?.activeEnd ?? null,
    }),
    [index, anchorKey, todayKey, range],
  );

  const latest: Latest = {
    onDateChange,
    onViewChange,
    onRangeChange,
    onEventUpdate: onEventUpdate as Latest["onEventUpdate"],
    canDropEvent: canDropEvent as Latest["canDropEvent"],
    onDropRefused: onDropRefused as Latest["onDropRefused"],
    onDragBlocked: onDragBlocked as Latest["onDragBlocked"],
    onSlotSelect,
    canSelectSlot,
    onEventClick: onEventClick as Latest["onEventClick"],
    fold: (folded) => {
      if (!collapse) return;
      noteFold(c);
      if (!viewControlled) setFold({ folded, choice: null });
      else if (folded) holdWideView(c, wideView);
      const target = folded
        ? collapse.view
        : viewControlled
          ? (c.wideView ?? wideView)
          : heldView;
      onViewChange?.(target, { reason: "fold", event: undefined });
    },
  };

  React.useLayoutEffect(() => mount(c), [c]);
  React.useLayoutEffect(() =>
    syncController(
      c,
      settings,
      index as EventCalendarIndex<unknown>,
      latest,
      message?.key ?? null,
    ),
  );
  React.useLayoutEffect(
    () => assignActions(actionsRef, c.actions),
    [c, actionsRef],
  );
  React.useLayoutEffect(() => handOver(c), [c, view]);
  // A hand-off no part claims still settles, on the title if nothing else.
  React.useLayoutEffect(() => {
    const request = c.focus.get();
    if (request?.handOff) queueMicrotask(() => settleFocusRequest(c, request));
  });
  React.useEffect(() => {
    for (const problem of index.problems) report(c, problem.key, problem.text);
  }, [c, index]);
  React.useEffect(() => {
    if (!zoneKnown)
      report(
        c,
        `zone\u0001${wantedZone}`,
        `EventCalendar: "${wantedZone}" is not a time zone this browser knows; UTC is used.`,
      );
  }, [c, zoneKnown, wantedZone]);
  const viewSwitched = viewControlled !== (viewProp !== undefined);
  const dateSwitched = dateControlled !== (dateProp !== undefined);
  React.useEffect(() => {
    if (viewSwitched)
      report(
        c,
        "mode\u0001view",
        "EventCalendar: view changed between controlled and uncontrolled after the first render; the first mode is kept.",
      );
    if (dateSwitched)
      report(
        c,
        "mode\u0001date",
        "EventCalendar: date changed between controlled and uncontrolled after the first render; the first mode is kept.",
      );
  }, [c, viewSwitched, dateSwitched]);
  const collapseView = collapse?.view;
  React.useEffect(() => {
    if (collapseView !== undefined && !collapseFits)
      report(
        c,
        `collapse\u0001${collapseView}`,
        `EventCalendar: collapse.view "${collapseView}" is not one of views; the calendar does not fold.`,
      );
  }, [c, collapseView, collapseFits]);
  const clampedAway =
    rawKey !== null &&
    anchorKey !== null &&
    rawKey !== anchorKey &&
    anchorDate !== null;
  React.useEffect(() => {
    if (clampedAway && anchorKey !== null)
      c.latest.onDateChange?.(new Date(+dates.dayStart(anchorKey)), {
        reason: "bounds",
        event: undefined,
      });
  }, [c, clampedAway, anchorKey, dates]);
  const activeFirst = range?.activeFirst;
  const activeEnd = range?.activeEnd;
  React.useEffect(() => {
    if (activeFirst === undefined || activeEnd === undefined) return;
    c.latest.onRangeChange?.({
      view,
      activeRange: rangeOf(dates, activeFirst, activeEnd),
      visibleRange: rangeOf(dates, first, last + 1),
    });
  }, [c, dates, view, activeFirst, activeEnd, first, last]);
  const below = collapse?.below;
  React.useLayoutEffect(() => {
    const root = c.root;
    if (
      below === undefined ||
      !collapseFits ||
      !root ||
      typeof ResizeObserver === "undefined"
    )
      return;
    let folded = false;
    let first = true;
    const observer = new ResizeObserver(() => {
      const width = root.getBoundingClientRect().width;
      const next = folded ? width < below + 16 : width < below;
      const firstTime = first;
      first = false;
      if (next === folded) return;
      folded = next;
      const apply = () => c.latest.fold?.(next);
      if (c.session) c.pendingFold = apply;
      else if (firstTime) flushSync(apply);
      else apply();
    });
    observer.observe(root);

    return () => observer.disconnect();
  }, [c, below, collapseFits]);

  const [sensorOptions] = React.useState(() => ({
    mouse: { controller: c, activationConstraint: { distance: 5 } },
    touch: {
      controller: c,
      activationConstraint: { delay: 250, tolerance: 5 },
    },
    keyboard: {
      controller: c,
      keyboardCodes: KEYBOARD_CODES,
      scrollBehavior: "instant" as ScrollBehavior,
      coordinateGetter: ((event, { context }) =>
        keyStep(c, event, context)) as KeyboardCoordinateGetter,
    },
  }));
  const sensors = useSensors(
    useSensor(EventCalendarMouseSensor, sensorOptions.mouse),
    useSensor(EventCalendarTouchSensor, sensorOptions.touch),
    useSensor(EventCalendarKeyboardSensor, sensorOptions.keyboard),
  );
  const [engine] = React.useState(() => ({
    collision: ((args) => collide(c, args)) as CollisionDetection,
    onDragStart: (event: DragStartEvent) => startDrag(c, event),
    onDragMove: (event: DragMoveEvent) => moveDrag(c, event),
    onDragEnd: (event: DragEndEvent) => {
      if (c.session && !c.session.keyboard) moveDrag(c, event);
      finish(c, "dropped");
      c.sensor.instance = null;
    },
    onDragCancel: () => {
      finish(c, "cancelled");
      c.sensor.instance = null;
    },
  }));
  const flags = React.useSyncExternalStore(
    c.drag.subscribe,
    () => {
      const drag = c.drag.get();
      const resize =
        drag.active?.kind === "resize-start" ||
        drag.active?.kind === "resize-end"
          ? drag.active.granularity
          : "";

      return `${drag.active ? 1 : 0}|${drag.refused || drag.blocked ? 1 : 0}|${resize}`;
    },
    () => "0|0|",
  );
  const [dragging, refused, resizeAxis] = flags.split("|");
  const threshold = React.useSyncExternalStore(
    c.threshold.subscribe,
    c.threshold.get,
    c.threshold.get,
  );
  const autoScroll = React.useMemo(
    () => ({
      order: TraversalOrder.ReversedTreeOrder,
      acceleration: 4.5,
      threshold: { x: 0.2, y: threshold },
      canScroll: () => !c.session?.overDay,
    }),
    [c, threshold],
  );
  const modifiers = React.useMemo(
    () =>
      resizeAxis === "time"
        ? [restrictToVerticalAxis]
        : resizeAxis === "day"
          ? [restrictToHorizontalAxis]
          : undefined,
    [resizeAxis],
  );
  const rootRef = React.useCallback(
    (node: HTMLElement | null) => setRoot(c, node),
    [c],
  );
  const portal = portalContainer ?? (mounted ? document.body : null);
  const content = (
    <NowContext.Provider value={nowValue}>
      <SettingsContext.Provider value={settings}>
        <ViewContext.Provider value={viewValue}>
          <NavigationContext.Provider value={navigation}>
            <PartContext.Provider value={part}>
              <DndContext
                id={`${id}dnd`}
                sensors={sensors}
                collisionDetection={engine.collision}
                autoScroll={autoScroll}
                accessibility={ACCESSIBILITY}
                modifiers={modifiers}
                onDragStart={engine.onDragStart}
                onDragMove={engine.onDragMove}
                onDragOver={engine.onDragMove}
                onDragEnd={engine.onDragEnd}
                onDragCancel={engine.onDragCancel}
              >
                {children}
                {mounted && portal
                  ? createPortal(<EventCalendarOverlay />, portal)
                  : null}
              </DndContext>
              {mounted && portal
                ? createPortal(<EventCalendarHint />, portal)
                : null}
            </PartContext.Provider>
          </NavigationContext.Provider>
        </ViewContext.Provider>
      </SettingsContext.Provider>
    </NowContext.Provider>
  );

  return useRender({
    defaultTagName: "div",
    render,
    ref: [rootRef, ref ?? null],
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar",
        "data-view": view,
        "data-dragging": dragging === "1" || undefined,
        "data-drag-refused": refused === "1" || undefined,
        className: cn(eventCalendarVariants(), className),
        style: { ...EVENT_CALENDAR_VARS, ...style } as React.CSSProperties,
        onFocus: () => noteFocus(c, true),
        onBlur: (event: React.FocusEvent<HTMLDivElement>) =>
          noteBlur(c, event.target, event.relatedTarget),
        children: (
          <>
            {content}
            {(["time", "lane", "month"] as const).map((layout) => (
              <div
                key={layout}
                id={instructionsIds[layout]}
                data-slot="event-calendar-instructions"
                data-layout={layout}
                hidden
              >
                {labels.instructions({ layout, resize: can.resize })}
              </div>
            ))}
            <div
              id={`${id}create`}
              data-slot="event-calendar-create-instructions"
              hidden
            >
              {labels.createInstructions}
            </div>
            <div
              data-slot="event-calendar-announcer"
              role="status"
              aria-live="polite"
              className="sr-only"
            >
              {message ? <span key={message.key}>{message.text}</span> : null}
            </div>
          </>
        ),
      } as React.ComponentProps<"div">,
      rest,
    ),
  });
}

// The floating copy of a moved chip: inert, unnamed, in the root's properties (portalled).
function EventCalendarOverlay() {
  const copy = useEventCalendarDrag((drag) => drag.copy);
  const refused = useEventCalendarDrag((drag) => drag.refused);
  const reduced = useReducedMotion();

  return (
    <EventCalendarScope>
      <DragOverlay
        dropAnimation={null}
        transition={reduced ? NO_TRANSITION : undefined}
      >
        {copy ? (
          <div
            data-slot="event-calendar-overlay"
            data-drop-refused={refused || undefined}
            inert
            aria-hidden
            className="size-full rounded-sm bg-background text-(length:--event-calendar-font-size) opacity-90 shadow-md data-drop-refused:ring-1 data-drop-refused:ring-destructive/60"
          >
            {copy()}
          </div>
        ) : null}
      </DragOverlay>
    </EventCalendarScope>
  );
}

// The refusal pill beside the pointer, while a pointer drag is over a refused place.
function EventCalendarHint() {
  const settings = useRequired(SettingsContext, "EventCalendarHint");
  const hint = useEventCalendarDrag((drag) =>
    drag.active && !drag.active.keyboard && drag.refused && drag.pointer
      ? `${drag.pointer.x}|${drag.pointer.y}|${drag.reason ?? ""}`
      : "",
  );
  if (!hint) return null;
  const [x, y, reason] = hint.split("|");
  const words = settings.labels.hint({ reason: reason || undefined });
  if (!words) return null;

  return (
    <div
      data-slot="event-calendar-hint"
      data-drop-refused
      aria-hidden
      style={
        {
          "--event-calendar-hint-x": `${x}px`,
          "--event-calendar-hint-y": `${y}px`,
        } as React.CSSProperties
      }
      className="pointer-events-none fixed top-(--event-calendar-hint-y) left-(--event-calendar-hint-x) z-50 h-5.5 translate-x-3 translate-y-3 rounded-md border border-destructive/40 bg-background px-2 py-0.5 text-xs font-medium whitespace-nowrap text-destructive shadow-sm"
    >
      {words}
    </div>
  );
}

const toolbarVariants = cva(
  "flex min-h-11 flex-wrap items-center gap-2 py-1.5 ps-4 pe-2",
);

function EventCalendarToolbar({
  render,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-toolbar",
        className: cn(toolbarVariants(), className),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

const titleVariants = cva("grid min-w-0 text-sm font-medium");

type EventCalendarTitleProps = useRender.ComponentProps<"div"> & {
  widest?: string;
};

// The period's name; a widest twin keeps the chevrons still while the words change length.
function EventCalendarTitle({
  widest,
  render,
  className,
  children,
  ...props
}: EventCalendarTitleProps) {
  const navigation = useRequired(NavigationContext, "EventCalendarTitle");

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-title",
        "aria-live": "polite",
        className: cn(titleVariants(), className),
        children: (
          <>
            <span
              data-slot="event-calendar-title-text"
              tabIndex={-1}
              className="col-start-1 row-start-1 truncate outline-none"
            >
              {children ?? navigation.title}
            </span>
            {widest ? (
              <span
                aria-hidden
                className="invisible col-start-1 row-start-1 truncate"
              >
                {widest}
              </span>
            ) : null}
          </>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

function focusTitle(c: Controller) {
  c.root
    ?.querySelector<HTMLElement>("[data-slot=event-calendar-title-text]")
    ?.focus();
}

type EventCalendarStepProps = Omit<
  React.ComponentProps<typeof Button>,
  "onClick"
> & {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

function useChevron(which: "previous" | "next") {
  const name =
    which === "previous" ? "EventCalendarPrevious" : "EventCalendarNext";
  const settings = useRequired(SettingsContext, name);
  const navigation = useRequired(NavigationContext, name);
  const c = settings.controller;
  const disabled =
    which === "previous" ? !navigation.canPrevious : !navigation.canNext;
  const own = React.useCallback(
    (node: HTMLButtonElement | null) => {
      setChevron(c, which, node);
    },
    [c, which],
  );

  // A press that turns its chevron off hands the focus to the other one.
  React.useLayoutEffect(() => {
    if (!disabled || c.navPress !== which) return;
    notePress(c, null);
    const self = c.chevrons[which];
    const holder = document.activeElement;
    if (holder !== self && holder !== document.body && holder !== null) return;
    const other = c.chevrons[which === "previous" ? "next" : "previous"];
    if (other && !other.hasAttribute("disabled")) other.focus();
    else focusTitle(c);
  }, [c, which, disabled]);
  // The press is spent once its step is drawn: a later change reaching the bound hands nothing on.
  const anchor = navigation.date === null ? null : +navigation.date;
  React.useLayoutEffect(() => {
    if (c.navPress === which) notePress(c, null);
  }, [c, which, anchor]);

  return { settings, navigation, c, disabled, own };
}

function notePress(c: Controller, which: "previous" | "next" | null) {
  c.navPress = which;
}

function EventCalendarPrevious({
  className,
  onClick,
  ref,
  children,
  ...props
}: EventCalendarStepProps) {
  const { settings, navigation, c, disabled, own } = useChevron("previous");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="event-calendar-previous"
      aria-label={settings.labels.previous({ view: navigation.view })}
      className={className}
      {...props}
      disabled={disabled}
      ref={mergeRefs(own, ref)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        notePress(c, "previous");
        navigation.previous(event.nativeEvent);
      }}
    >
      {children ?? (
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          tabler="IconChevronLeft"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          remixicon="RiArrowLeftSLine"
          className="rtl:rotate-180"
        />
      )}
    </Button>
  );
}

function EventCalendarNext({
  className,
  onClick,
  ref,
  children,
  ...props
}: EventCalendarStepProps) {
  const { settings, navigation, c, disabled, own } = useChevron("next");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="event-calendar-next"
      aria-label={settings.labels.next({ view: navigation.view })}
      className={className}
      {...props}
      disabled={disabled}
      ref={mergeRefs(own, ref)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        notePress(c, "next");
        navigation.next(event.nativeEvent);
      }}
    >
      {children ?? (
        <IconPlaceholder
          lucide="ChevronRightIcon"
          tabler="IconChevronRight"
          hugeicons="ArrowRight01Icon"
          phosphor="CaretRightIcon"
          remixicon="RiArrowRightSLine"
          className="rtl:rotate-180"
        />
      )}
    </Button>
  );
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;

      return undefined;
    });

    return () => {
      cleanups.forEach((cleanup, at) => {
        const ref = refs[at];
        if (typeof cleanup === "function") cleanup();
        else if (typeof ref === "function") ref(null);
        else if (ref) ref.current = null;
      });
    };
  };
}

function EventCalendarToday({
  onClick,
  children,
  ...props
}: EventCalendarStepProps) {
  const settings = useRequired(SettingsContext, "EventCalendarToday");
  const navigation = useRequired(NavigationContext, "EventCalendarToday");

  return (
    <Button
      variant="outline"
      size="sm"
      data-slot="event-calendar-today"
      data-active={navigation.isToday || undefined}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) navigation.today(event.nativeEvent);
      }}
    >
      {children ?? settings.labels.today}
    </Button>
  );
}

type EventCalendarViewSwitchProps = Omit<
  React.ComponentProps<typeof ToggleGroup>,
  "value" | "defaultValue" | "onValueChange" | "multiple"
>;

// The stock ToggleGroup, one item per view; never empty, absent with fewer than two views.
function EventCalendarViewSwitch({
  children,
  ...props
}: EventCalendarViewSwitchProps) {
  const settings = useRequired(SettingsContext, "EventCalendarViewSwitch");
  const { view, views, dayCount, setView } = useRequired(
    ViewContext,
    "EventCalendarViewSwitch",
  );
  if (views.length < 2) return null;

  return (
    <ToggleGroup
      data-slot="event-calendar-view-switch"
      aria-label={settings.labels.view}
      {...props}
      value={[view]}
      onValueChange={(value, details) => {
        const next = value[0] as EventCalendarView | undefined;
        if (next && views.includes(next)) setView(next, details.event);
      }}
    >
      {children ??
        views.map((each) => (
          <ToggleGroupItem
            key={each}
            value={each}
            data-slot="event-calendar-view-switch-item"
          >
            {settings.labels.views({ view: each, dayCount })}
          </ToggleGroupItem>
        ))}
    </ToggleGroup>
  );
}

type EventCalendarPanelProps = useRender.ComponentProps<"div"> & {
  value: EventCalendarView | readonly EventCalendarView[];
};

const panelVariants = cva("min-h-0 min-w-0 flex-1");

// A view's panel, as TabsContent: its children render only while the view is one of value.
function EventCalendarPanel({
  value,
  render,
  className,
  ...props
}: EventCalendarPanelProps) {
  const { view } = useRequired(ViewContext, "EventCalendarPanel");
  const shown =
    typeof value === "string" ? value === view : value.includes(view);
  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-panel",
        "data-view": view,
        className: cn(panelVariants(), className),
      } as React.ComponentProps<"div">,
      props,
    ),
  });

  return shown ? element : null;
}

// The chip every view draws. The part passes bind: the drag, focus and ARIA props it wires.
interface EventCalendarEventBind {
  props?: Record<string, unknown>;
  ref?: React.Ref<HTMLElement>;
  after?: React.ReactNode;
  dragging?: boolean;
}

const EVENT_CALENDAR_INERT_BIND: EventCalendarEventBind = {};

interface EventCalendarEventRenderProps<TData = unknown> {
  occurrence: EventCalendarOccurrence<TData>;
  view: EventCalendarView;
  variant: "block" | "bar" | "row";
  isStart?: boolean;
  isEnd?: boolean;
  minutes?: number;
  columnCount?: number;
  interactive: boolean;
  bind: EventCalendarEventBind;
}

type EventCalendarEventProps<TData = unknown> =
  EventCalendarEventRenderProps<TData> &
    Omit<
      useRender.ComponentProps<"button">,
      keyof EventCalendarEventRenderProps<TData>
    >;

// Cut edges fade on the inline side, as rtl: overrides: Tailwind's ltr: also matches a dir="rtl" box in an English page.
const eventVariants = cva(
  "group/event-calendar-event @container/event-calendar-event relative flex size-full min-w-0 touch-manipulation overflow-hidden rounded-sm bg-(--event-calendar-surface) bg-linear-to-b from-(--event-color)/15 to-(--event-color)/15 px-1.5 py-1 text-start inset-ring inset-ring-(--event-color)/38 transition duration-150 ease-out select-none hover:from-(--event-color)/25 hover:to-(--event-color)/25 hover:inset-ring-(--event-color)/52 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring data-continues-after:rounded-e-none data-continues-after:pe-4 data-continues-after:mask-r-from-(--event-calendar-event-cut) data-continues-after:rtl:mask-l-from-(--event-calendar-event-cut) data-continues-after:not-data-continues-before:rtl:mask-r-from-100% data-continues-before:rounded-s-none data-continues-before:ps-4 data-continues-before:mask-l-from-(--event-calendar-event-cut) data-continues-before:rtl:mask-r-from-(--event-calendar-event-cut) data-continues-before:not-data-continues-after:rtl:mask-l-from-100% data-dragging:opacity-40 data-past:from-(--event-color)/8 data-past:to-(--event-color)/8 data-past:text-foreground/85 data-past:inset-ring-(--event-color)/24 data-selected:from-(--event-color)/30 data-selected:to-(--event-color)/30 data-selected:inset-ring-2 data-selected:inset-ring-(--event-color)/70 data-tentative:from-transparent data-tentative:to-transparent data-tentative:outline data-tentative:-outline-offset-1 data-tentative:outline-dashed data-tentative:outline-(--event-color)/70 data-tentative:hover:from-(--event-color)/8 data-tentative:hover:to-(--event-color)/8 motion-reduce:transition-none forced-colors:outline-1 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:data-selected:outline-2 dark:from-(--event-color)/20 dark:to-(--event-color)/20 dark:hover:from-(--event-color)/30 dark:hover:to-(--event-color)/30 dark:data-past:from-(--event-color)/12 dark:data-past:to-(--event-color)/12 dark:data-past:inset-ring-(--event-color)/30",
  {
    variants: {
      variant: {
        block: "flex-col leading-normal",
        bar: "flex-row items-center gap-1 py-0 leading-4",
        row: "flex-row items-center gap-2 leading-normal",
      },
    },
  },
);

// A chip shorter than this is drawn as a bar, title and time on one line: two lines would clip each other.
const COMPACT_MINUTES = 45;

function EventCalendarEvent<TData = unknown>({
  occurrence,
  view,
  variant,
  isStart = true,
  isEnd = true,
  minutes,
  columnCount,
  interactive,
  bind,
  render,
  className,
  style,
  children,
  ref,
  ...props
}: EventCalendarEventProps<TData>) {
  const settings = useRequired(SettingsContext, "EventCalendarEvent");
  const past = useEventCalendarNow(
    (now) => now !== null && +now >= +occurrence.end,
  );
  const { event } = occurrence;
  const { labels, formatters, ctx, selectedEventId } = settings;
  const selected = selectedEventId != null && selectedEventId === event.id;
  const asButton = interactive && render === undefined;
  const label = formatters.eventLabel(
    occurrence as EventCalendarOccurrence,
    ctx,
  );
  const words = [
    event.tentative ? labels.tentative : "",
    !isStart || !isEnd ? labels.continues : "",
    event.readOnly ? labels.readOnly : "",
  ].filter(Boolean);
  const time = occurrence.allDay
    ? labels.allDay
    : formatters.timeRange(occurrence.start, occurrence.end, ctx);
  // An aria-describedby passed in joins the move instructions instead of replacing them.
  const describedBy =
    [bind.props?.["aria-describedby"], props["aria-describedby"]]
      .filter(Boolean)
      .join(" ") || undefined;

  return useRender({
    defaultTagName: interactive ? "button" : "div",
    render,
    ref: [bind.ref ?? null, ref ?? null] as React.Ref<HTMLButtonElement>[],
    props: mergeProps<"button">(
      {
        type: asButton ? "button" : undefined,
        "aria-label": interactive ? label : undefined,
        "aria-pressed":
          asButton && selectedEventId !== undefined ? selected : undefined,
        "aria-current":
          interactive && !asButton && selected ? "true" : undefined,
        draggable: render !== undefined ? false : undefined,
        "data-slot": "event-calendar-event",
        "data-event-calendar-key": occurrence.key,
        "data-view": view,
        "data-variant": variant,
        "data-minutes": minutes,
        "data-columns": columnCount,
        "data-all-day": occurrence.allDay || undefined,
        "data-past": past || undefined,
        "data-read-only": event.readOnly || undefined,
        "data-tentative": event.tentative || undefined,
        "data-selected": selected ? "true" : undefined,
        "data-dragging": bind.dragging || undefined,
        "data-continues-before": !isStart || undefined,
        "data-continues-after": !isEnd || undefined,
        className: cn(
          eventVariants({
            variant:
              variant === "block" &&
              minutes !== undefined &&
              minutes < COMPACT_MINUTES
                ? "bar"
                : variant,
          }),
          className,
        ),
        style: {
          "--event-calendar-event-cut": "calc(100% - 0.875rem)",
          ...style,
          "--event-color": event.color ?? "var(--primary)",
        } as React.CSSProperties,
        children: (
          <>
            {children ?? (
              <>
                <EventCalendarEventTitle>{event.title}</EventCalendarEventTitle>{" "}
                <span
                  data-slot="event-calendar-event-time"
                  className="truncate opacity-80"
                >
                  {time}
                </span>
              </>
            )}
            {!interactive && words.length ? (
              <span className="sr-only">{` ${words.join(", ")}`}</span>
            ) : null}
            {bind.after}
          </>
        ),
      } as React.ComponentProps<"button">,
      bind.props as React.ComponentProps<"button"> | undefined,
      props,
      { "aria-describedby": describedBy },
    ),
  });
}

const eventTitleVariants = cva("min-w-0 font-medium", {
  variants: {
    fade: {
      false: "truncate",
      true: "overflow-hidden whitespace-nowrap mask-r-from-3.5 rtl:mask-r-from-100% rtl:mask-l-from-3.5",
    },
  },
  defaultVariants: { fade: false },
});

type EventCalendarEventTitleProps = useRender.ComponentProps<"span"> & {
  fade?: boolean;
};

// The chip's title: truncated, or faded at its end for the time grid's narrow chips.
function EventCalendarEventTitle({
  fade = false,
  render,
  className,
  ...props
}: EventCalendarEventTitleProps) {
  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(
      {
        "data-slot": "event-calendar-event-title",
        className: cn(eventTitleVariants({ fade }), className),
      } as React.ComponentProps<"span">,
      props,
    ),
  });
}

interface EventCalendarEventBindOptions extends Omit<
  EventCalendarDraggableOptions,
  "kind" | "occurrence"
> {
  occurrence: EventCalendarOccurrence<unknown>;
  stop?: Record<string, unknown>;
}

// What a view part hands its chips: drag listeners, the roving stop, presses and descriptions.
function useEventCalendarEventBind(options: EventCalendarEventBindOptions) {
  const settings = useRequired(SettingsContext, "useEventCalendarEventBind");
  const c = settings.controller;
  const { occurrence, stop } = options;
  const drag = useEventCalendarDraggable({ ...options, kind: "move" });
  const { setNodeRef, listeners } = drag;
  const movable = drag.kind === "move" && drag.state === "on";
  const interactive = settings.can.click || drag.state !== "off";
  const bind = React.useMemo<EventCalendarEventBind>(() => {
    const own: Record<string, unknown> = {
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        if (!pressCounts(c, event)) return;
        c.latest.onEventClick?.(occurrence, {
          event,
          anchor: event.currentTarget,
        });
      },
    };
    const engine: Record<string, unknown> = { ...listeners };
    if (!movable) delete engine.onKeyDown;
    const described = movable
      ? settings.instructionsIds[options.layout]
      : undefined;

    return {
      ref: setNodeRef,
      dragging: drag.dragging,
      props: mergeProps<"button">(
        engine as React.ComponentProps<"button">,
        own as React.ComponentProps<"button">,
        (stop ?? {}) as React.ComponentProps<"button">,
        {
          "aria-describedby": described,
          "aria-roledescription": movable
            ? settings.labels.eventRole
            : undefined,
        } as React.ComponentProps<"button">,
      ) as Record<string, unknown>,
    };
  }, [
    c,
    occurrence,
    options.layout,
    listeners,
    movable,
    setNodeRef,
    drag.dragging,
    stop,
    settings,
  ]);

  return { bind, interactive, movable, dragging: drag.dragging };
}

export {
  EVENT_CALENDAR_FORMATTERS,
  EVENT_CALENDAR_INERT_BIND,
  EVENT_CALENDAR_LABELS,
  EVENT_CALENDAR_VARS,
  EventCalendar,
  EventCalendarEvent,
  EventCalendarEventTitle,
  EventCalendarNext,
  EventCalendarPanel,
  EventCalendarPrevious,
  EventCalendarScope,
  EventCalendarTitle,
  EventCalendarToday,
  EventCalendarToolbar,
  EventCalendarViewSwitch,
  buildEventCalendarIndex,
  canStepEventCalendar,
  clampEventCalendarAnchor,
  createEventCalendarDates,
  dayStopId,
  eventCalendarDragId,
  eventCalendarPointerMinute,
  eventCalendarRange,
  eventCalendarRowItems,
  eventCalendarScrollThreshold,
  eventStopId,
  hitEventCalendarTarget,
  layoutEventCalendarColumn,
  packEventCalendarLanes,
  proposeEventCalendarChange,
  setEventCalendarScrollThreshold,
  snapEventCalendarMinute,
  stepEventCalendar,
  stepEventCalendarMinute,
  useEventCalendarActions,
  useEventCalendarDays,
  useEventCalendarDrag,
  useEventCalendarDraggable,
  useEventCalendarDroppable,
  useEventCalendarEventBind,
  useEventCalendarNavigation,
  useEventCalendarNow,
  useEventCalendarPart,
  useEventCalendarRoving,
  useEventCalendarView,
};

export type {
  EventCalendarActions,
  EventCalendarBlockedDetails,
  EventCalendarChangeDetails,
  EventCalendarCollapse,
  EventCalendarColumnItem,
  EventCalendarColumnPlacement,
  EventCalendarDates,
  EventCalendarDateReason,
  EventCalendarDay,
  EventCalendarDragState,
  EventCalendarEventBind,
  EventCalendarEventProps,
  EventCalendarEventRenderProps,
  EventCalendarFormatContext,
  EventCalendarFormatters,
  EventCalendarGesture,
  EventCalendarIndex,
  EventCalendarInput,
  EventCalendarInteractions,
  EventCalendarLabels,
  EventCalendarLaneItem,
  EventCalendarLanes,
  EventCalendarLocale,
  EventCalendarNavigationValue,
  EventCalendarOccurrence,
  EventCalendarOffDays,
  EventCalendarPartSeam,
  EventCalendarProposal,
  EventCalendarProps,
  EventCalendarRange,
  EventCalendarRangeChange,
  EventCalendarRefusedDetails,
  EventCalendarResource,
  EventCalendarRowItem,
  EventCalendarRovingModel,
  EventCalendarSegment,
  EventCalendarSlot,
  EventCalendarUpdate,
  EventCalendarView,
  EventCalendarViewReason,
  EventCalendarViewValue,
  EventCalendarWeekday,
};
