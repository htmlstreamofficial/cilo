"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  EVENT_CALENDAR_INERT_BIND,
  EventCalendarEvent,
  dayStopId,
  eventCalendarRange,
  eventCalendarRowItems,
  eventCalendarScrollThreshold,
  eventStopId,
  layoutEventCalendarColumn,
  packEventCalendarLanes,
  setEventCalendarScrollThreshold,
  stepEventCalendar,
  useEventCalendarDrag,
  useEventCalendarDraggable,
  useEventCalendarDroppable,
  useEventCalendarEventBind,
  useEventCalendarNow,
  useEventCalendarPart,
  useEventCalendarRoving,
  type EventCalendarColumnPlacement,
  type EventCalendarEventBind,
  type EventCalendarEventRenderProps,
  type EventCalendarOccurrence,
  type EventCalendarPartSeam,
  type EventCalendarResource,
  type EventCalendarSegment,
  type EventCalendarSlot,
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";

// Public types

interface EventCalendarTimeGridDayHeaderProps {
  day: Date;
  isToday: boolean;
  isOff: boolean | string;
  resources: readonly EventCalendarResource[];
  defaultContent: React.ReactNode;
}

interface EventCalendarTimeGridResourceHeaderProps {
  resource: EventCalendarResource;
  day: Date;
}

type EventCalendarTimeGridOpenHours = (
  day: Date,
  resource?: EventCalendarResource,
) => readonly { start: number; end: number }[] | null;

type EventCalendarTimeGridProps<TData = unknown> = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  dayStart?: number;
  dayEnd?: number;
  scrollToTime?: number;
  gutterInterval?: number;
  allDay?: "show" | "hide" | "only";
  overlap?: "columns" | "cascade";
  openHours?: EventCalendarTimeGridOpenHours;
  resources?: readonly EventCalendarResource[];
  resourceLayout?: "columns" | "lanes";
  renderEvent?: (
    props: EventCalendarEventRenderProps<TData>,
  ) => React.ReactNode;
  renderDayHeader?: (
    props: EventCalendarTimeGridDayHeaderProps,
  ) => React.ReactNode;
  renderResourceHeader?: (
    props: EventCalendarTimeGridResourceHeaderProps,
  ) => React.ReactNode;
  nowIndicator?: boolean | "today";
  scroll?: "contained" | "none";
};

// Internal model

type Controller = EventCalendarPartSeam["controller"];
type Settings = EventCalendarPartSeam["settings"];
type RenderEvent = (props: EventCalendarEventRenderProps) => React.ReactNode;

interface Column {
  key: string;
  dayKey: number;
  day: Date;
  dayIndex: number;
  resource: EventCalendarResource | undefined;
  order: number;
  nav: number;
  isToday: boolean;
  isOff: boolean | string;
  last: boolean;
  dayHeaderId: string;
  resourceHeaderId: string;
}

interface TimedChip {
  segment: EventCalendarSegment;
  placement: EventCalendarColumnPlacement;
  stop: boolean;
}

interface LanePiece {
  key: string;
  occurrence: EventCalendarOccurrence;
  dayKey: number;
  col: number;
  span: number;
  lane: number;
  isStart: boolean;
  isEnd: boolean;
  resource: EventCalendarResource | undefined;
  stop: boolean;
}

interface NavColumn {
  dayKey: number;
  resourceId: string | undefined;
  first: number;
  stop: string | null;
  chips: { id: string; minute: number }[];
}

interface Draft {
  col: number;
  start: number;
  end: number;
  origin: string;
  valid: boolean;
}

interface Geometry {
  viewport: HTMLElement | null;
  sticky: HTMLElement | null;
  gutter: HTMLElement | null;
}

const SCROLL_BAND = 60;
const NO_RESOURCES: readonly EventCalendarResource[] = [];
const NO_LISTENERS = {};

const defaultRenderEvent: RenderEvent = (props) => (
  <EventCalendarEvent {...props} />
);

function clampMinute(value: number, low: number, high: number) {
  return Math.min(Math.max(Math.round(value), low), high);
}

function minutesCss(minutes: number) {
  return `calc(${minutes} * var(--event-calendar-hour) / 60)`;
}

function reportOnce(c: Controller, key: string, text: string) {
  if (c.reported.has(key)) return;
  c.reported.add(key);
  console.error(text);
}

// The engine's pointer listeners only: a column or a grip is never a keyboard drag source.
function pointerOnly(listeners: Record<string, unknown> | undefined) {
  if (!listeners) return NO_LISTENERS;
  const own = { ...listeners };
  delete own.onKeyDown;

  return own;
}

function setGeometry(
  g: Geometry,
  key: keyof Geometry,
  node: HTMLElement | null,
) {
  g[key] = node;
}

// Time columns are hit only where they show: inside the viewport, below the sticky header, past the gutter.
function clipOf(g: Geometry) {
  const vp = g.viewport?.getBoundingClientRect();
  if (!vp || vp.width <= 0 || vp.height <= 0) return null;
  let top = vp.top;
  let left = vp.left;
  let right = vp.left + vp.width;
  const bottom = vp.top + vp.height;
  const sticky = g.sticky?.getBoundingClientRect();
  if (sticky && sticky.height > 0) top = Math.max(top, sticky.bottom);
  const gutter = g.gutter?.getBoundingClientRect();
  if (gutter && gutter.width > 0) {
    if (gutter.left + gutter.width / 2 < vp.left + vp.width / 2)
      left = Math.max(left, gutter.right);
    else right = Math.min(right, gutter.left);
  }

  return {
    left,
    top,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
}

// Open ranges become the closed bands between them, inside the hours shown.
function closedBands(
  open: readonly { start: number; end: number }[],
  dayStart: number,
  dayEnd: number,
) {
  const ranges = open
    .map((range) => ({
      start: Math.max(dayStart, range.start),
      end: Math.min(dayEnd, range.end),
    }))
    .filter((range) => range.end > range.start)
    .sort((a, b) => a.start - b.start);
  const bands: { start: number; end: number }[] = [];
  let at = dayStart;
  for (const range of ranges) {
    if (range.start > at) bands.push({ start: at, end: range.start });
    at = Math.max(at, range.end);
  }
  if (at < dayEnd) bands.push({ start: at, end: dayEnd });

  return bands;
}

// A focused chip is scrolled clear of the sticky header and gutter, instantly.
function scrollClear(g: Geometry, viewport: HTMLElement, target: HTMLElement) {
  const area = clipOf(g);
  if (!area) return;
  const rect = target.getBoundingClientRect();
  if (rect.top < area.top) viewport.scrollTop -= area.top - rect.top;
  else if (rect.bottom > area.top + area.height)
    viewport.scrollTop += Math.min(
      rect.bottom - (area.top + area.height),
      rect.top - area.top,
    );
  if (rect.left < area.left) viewport.scrollLeft -= area.left - rect.left;
  else if (rect.right > area.left + area.width)
    viewport.scrollLeft += Math.min(
      rect.right - (area.left + area.width),
      rect.left - area.left,
    );
}

function nearestChip(chips: NavColumn["chips"], minute: number) {
  let best: string | null = null;
  let distance = Infinity;
  for (const chip of chips) {
    const away = Math.abs(chip.minute - minute);
    if (away < distance) {
      distance = away;
      best = chip.id;
    }
  }

  return best;
}

// A draft's wall minutes as instants: inside a spring-forward gap both read back as one, so it keeps one snap.
function slotTimes(
  settings: Settings,
  dayKey: number,
  start: number,
  end: number,
) {
  const { dates, snapMinutes } = settings;
  const from = dates.instantAt(dayKey, start);
  const to = dates.instantAt(dayKey, end);

  return {
    start: new Date(from),
    end: new Date(to > from ? to : from + Math.max(1, snapMinutes) * 60_000),
  };
}

function placeLabel(
  settings: Settings,
  dayKey: number,
  start: number,
  end: number,
) {
  const { dates, formatters, ctx } = settings;
  const slot = slotTimes(settings, dayKey, start, end);

  return `${formatters.dayLabel(dates.dayStart(dayKey), ctx)}, ${formatters.timeRange(
    slot.start,
    slot.end,
    ctx,
  )}`;
}

const timeGridVariants = cva(
  "@container/event-calendar-time-grid flex h-full min-h-0 min-w-0 flex-col print:h-auto",
);

// The time grid: day, days and week views, with an all-day lane, resources and the drag gestures.
function EventCalendarTimeGrid<TData = unknown>({
  dayStart: dayStartProp = 0,
  dayEnd: dayEndProp = 1440,
  scrollToTime,
  gutterInterval = 60,
  allDay = "show",
  overlap = "columns",
  openHours,
  resources,
  resourceLayout = "columns",
  renderEvent: renderEventProp,
  renderDayHeader,
  renderResourceHeader,
  nowIndicator = true,
  scroll = "contained",
  render,
  className,
  style,
  ...props
}: EventCalendarTimeGridProps<TData>) {
  const seam = useEventCalendarPart("EventCalendarTimeGrid");
  const {
    settings,
    dates,
    index,
    navigation,
    anchorKey,
    todayKey,
    visibleKeys,
    controller,
  } = seam;
  const part = React.useId();
  const [geometry] = React.useState<Geometry>(() => ({
    viewport: null,
    sticky: null,
    gutter: null,
  }));
  const swallowUntil = React.useRef(0);
  const [draft, setDraft] = React.useState<Draft | null>(null);
  const [pageTarget, setPageTarget] = React.useState<{
    dayKey: number;
    minute: number;
  } | null>(null);

  const badHours = !(dayEndProp > dayStartProp);
  const dayStart = badHours ? 0 : clampMinute(dayStartProp, 0, 1440);
  const dayEnd = badHours ? 1440 : clampMinute(dayEndProp, 0, 1440);
  const span = Math.max(1, dayEnd - dayStart);
  const interval = Math.max(5, Math.round(gutterInterval));
  const opening = clampMinute(
    scrollToTime ?? Math.max(dayStart, 480),
    dayStart,
    dayEnd,
  );
  const hours = allDay !== "only";
  const lane = allDay !== "hide";
  const renderEvent = (renderEventProp ?? defaultRenderEvent) as RenderEvent;
  const view: EventCalendarView = navigation.view;
  const resourceList = resources ?? NO_RESOURCES;
  const split = resourceList.length > 0;
  const perDay = split ? resourceList.length : 1;
  const resourceColumns = split && resourceLayout === "columns";
  const showDayRow = !(resourceColumns && visibleKeys.length === 1);
  const chipsInteractive = settings.can.click || settings.can.update;
  const create = settings.can.create && hours;

  React.useEffect(() => {
    if (badHours)
      reportOnce(
        controller,
        "time-grid\u0001hours",
        "EventCalendarTimeGrid: dayEnd must be greater than dayStart; the whole day is shown.",
      );
  }, [controller, badHours]);
  React.useEffect(() => {
    if (!split) return;
    const known = new Set(resourceList.map((resource) => resource.id));
    for (const occurrence of index.occurrences) {
      const id = occurrence.event.resourceId;
      if (id !== undefined && !known.has(id))
        reportOnce(
          controller,
          `resource\u0001${occurrence.key}\u0001${id}`,
          `EventCalendar: event "${occurrence.key}" names the resource "${id}", which resources does not list; it is not drawn.`,
        );
    }
  }, [controller, index, split, resourceList]);

  const model = React.useMemo(() => {
    const columns: Column[] = [];
    const nav: NavColumn[] = [];
    const slots = split ? resourceList : [undefined];
    visibleKeys.forEach((dayKey, dayIndex) => {
      const day = dates.dayStart(dayKey);
      const isToday = dayKey === todayKey;
      const isOff = settings.isOff(dayKey);
      slots.forEach((resource, r) => {
        if (r === 0 || resourceColumns)
          nav.push({
            dayKey,
            resourceId: resourceColumns ? resource?.id : undefined,
            first: columns.length,
            stop: create
              ? dayStopId(dayKey, resourceColumns ? resource?.id : undefined)
              : null,
            chips: [],
          });
        columns.push({
          key: `${dayKey}\u0001${resource?.id ?? ""}`,
          dayKey,
          day,
          dayIndex,
          resource,
          order: columns.length,
          nav: nav.length - 1,
          isToday,
          isOff,
          last: dayIndex === visibleKeys.length - 1 && r === slots.length - 1,
          dayHeaderId: `${part}d${dayKey}`,
          resourceHeaderId: `${part}r${dayKey}\u0001${resource?.id ?? ""}`,
        });
      });
    });
    const belongs = (
      occurrence: EventCalendarOccurrence,
      resource?: EventCalendarResource,
    ) => !split || occurrence.event.resourceId === resource?.id;

    const timed: TimedChip[][] = columns.map((column) => {
      if (!hours) return [];
      const segments = index
        .segments(column.dayKey)
        .filter((segment) => belongs(segment.occurrence, column.resource));
      const byKey = new Map(
        segments.map((segment) => [segment.occurrence.key, segment]),
      );
      const placed = layoutEventCalendarColumn(
        segments.map((segment) => ({
          key: segment.occurrence.key,
          top: segment.top,
          bottom: segment.bottom,
        })),
        { snapMinutes: settings.snapMinutes, dayStart, dayEnd, overlap },
      );

      return placed.map((placement) => ({
        segment: byKey.get(placement.key)!,
        placement,
        stop: false,
      }));
    });

    const pieces: LanePiece[] = [];
    let lanes = 0;
    if (lane) {
      const groups = split
        ? resourceList.map((resource, r) => ({ resource, r }))
        : [{ resource: undefined, r: 0 }];
      for (const { resource, r } of groups) {
        const items = eventCalendarRowItems(index, visibleKeys, {
          bars: true,
          timed: false,
          chips: split,
        }).filter((item) => belongs(item.occurrence, resource));
        const packed = packEventCalendarLanes(items, visibleKeys.length);
        lanes = Math.max(lanes, packed.lanes);
        const byKey = new Map(items.map((item) => [item.key, item]));
        for (const placed of packed.items) {
          const item = byKey.get(placed.key)!;
          const dayKey = visibleKeys[placed.colStart]!;
          pieces.push({
            key: placed.key,
            occurrence: item.occurrence,
            dayKey,
            col: placed.colStart * perDay + r,
            span: split ? 1 : placed.colSpan,
            lane: placed.lane,
            isStart: split
              ? dayKey === index.firstDay(item.occurrence)
              : !item.continuesBefore,
            isEnd: split
              ? dayKey === index.lastDay(item.occurrence)
              : !item.continuesAfter,
            resource,
            stop: false,
          });
        }
      }
      pieces.sort((a, b) => a.col - b.col || a.lane - b.lane);
    }

    // One stop per occurrence, on the piece drawn first in reading order.
    const seen = new Set<string>();
    const byColumn = new Map<number, LanePiece[]>();
    for (const piece of pieces) {
      const list = byColumn.get(piece.col) ?? [];
      list.push(piece);
      byColumn.set(piece.col, list);
    }
    columns.forEach((column, c) => {
      const target = nav[column.nav]!;
      for (const piece of byColumn.get(c) ?? []) {
        if (seen.has(piece.occurrence.key)) continue;
        seen.add(piece.occurrence.key);
        piece.stop = true;
        if (chipsInteractive)
          target.chips.push({
            id: eventStopId(piece.occurrence.key),
            minute: -1,
          });
      }
    });
    columns.forEach((column, c) => {
      const target = nav[column.nav]!;
      for (const chip of timed[c]!) {
        const key = chip.segment.occurrence.key;
        if (seen.has(key)) continue;
        seen.add(key);
        chip.stop = true;
        if (chipsInteractive)
          target.chips.push({
            id: eventStopId(key),
            minute: chip.placement.top,
          });
      }
    });
    for (const column of nav) column.chips.sort((a, b) => a.minute - b.minute);
    // With chips to press but none drawn, each column keeps a stop that only navigates.
    const navOnly =
      !create &&
      chipsInteractive &&
      nav.every((column) => !column.chips.length);
    if (navOnly)
      for (const column of nav)
        column.stop = dayStopId(column.dayKey, column.resourceId);
    // Each column's stop after its chips: a chip that leaves hands focus to the next chip, else that stop.
    const stops = nav.flatMap((column) => [
      ...column.chips.map((chip) => chip.id),
      ...(column.stop ? [column.stop] : []),
    ]);

    return {
      columns,
      nav,
      timed,
      pieces,
      lanes: Math.max(1, lanes),
      stops,
      navOnly,
    };
  }, [
    visibleKeys,
    dates,
    todayKey,
    settings,
    split,
    resourceList,
    resourceColumns,
    create,
    part,
    hours,
    lane,
    index,
    dayStart,
    dayEnd,
    overlap,
    perDay,
    chipsInteractive,
  ]);
  const { columns, nav, stops } = model;

  // The stop a new view or page starts on: the paged-to day, the selected event, the anchor day.
  let initial: string | null = null;
  if (pageTarget) {
    const target = nav.find((column) => column.dayKey === pageTarget.dayKey);
    initial = target
      ? (nearestChip(target.chips, pageTarget.minute) ?? target.stop)
      : null;
  }
  if (!initial && settings.selectedEventId != null) {
    const id = eventStopId(settings.selectedEventId);
    if (stops.includes(id)) initial = id;
  }
  if (!initial && anchorKey !== null) {
    const target = nav.find(
      (column) =>
        column.dayKey >= anchorKey && (column.stop || column.chips.length),
    );
    initial = target ? (target.stop ?? target.chips[0]?.id ?? null) : null;
  }

  const locate = (id: string) => {
    for (let at = 0; at < nav.length; at += 1) {
      const column = nav[at]!;
      if (column.stop === id) return { at, chip: -1 };
      const chip = column.chips.findIndex((each) => each.id === id);
      if (chip !== -1) return { at, chip };
    }

    return null;
  };

  const page = (
    from: { at: number; chip: number },
    event: React.KeyboardEvent<HTMLElement>,
  ) => {
    const direction = event.key === "PageDown" ? 1 : -1;
    if (
      !(direction === 1 ? navigation.canNext : navigation.canPrevious) ||
      anchorKey === null
    )
      return null;
    const column = nav[from.at]!;
    const o = {
      dates,
      dayCount: settings.dayCount,
      agendaDays: settings.agendaDays,
      hidden: settings.hidden,
      minDay: settings.minDay,
      maxDay: settings.maxDay,
    };
    const keys = eventCalendarRange(
      view,
      stepEventCalendar(view, anchorKey, direction, o),
      o,
    ).visible;
    const at = visibleKeys.indexOf(column.dayKey);
    const dayKey =
      keys.find((key) => dates.weekday(key) === dates.weekday(column.dayKey)) ??
      keys[Math.min(Math.max(0, at), keys.length - 1)];
    if (dayKey === undefined) return null;
    if (direction === 1) navigation.next(event.nativeEvent);
    else navigation.previous(event.nativeEvent);
    if (create && column.stop) return dayStopId(dayKey, column.resourceId);
    setPageTarget({
      dayKey,
      minute: column.chips[from.chip]?.minute ?? dayStart,
    });

    return `page\u0001${dayKey}`;
  };

  const roving = useEventCalendarRoving(part, {
    stops,
    initial,
    move: (from, event, rtl) => {
      const place = locate(from);
      if (!place) return undefined;
      const column = nav[place.at]!;
      const onStop = place.chip === -1;
      switch (event.key) {
        case "ArrowDown":
          return onStop
            ? (column.chips[0]?.id ?? null)
            : (column.chips[place.chip + 1]?.id ?? null);
        case "ArrowUp":
          if (onStop) return null;

          return place.chip > 0
            ? column.chips[place.chip - 1]!.id
            : (column.stop ?? null);
        case "ArrowLeft":
        case "ArrowRight": {
          const step =
            event.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1;
          if (onStop) return nav[place.at + step]?.stop ?? null;
          const minute = column.chips[place.chip]!.minute;
          for (
            let at = place.at + step;
            at >= 0 && at < nav.length;
            at += step
          ) {
            const next = nav[at]!;
            if (next.chips.length) return nearestChip(next.chips, minute);
            if (next.stop) return next.stop;
          }

          return null;
        }
        case "Home":
        case "End": {
          if (!onStop)
            return event.key === "Home"
              ? column.chips[0]!.id
              : column.chips[column.chips.length - 1]!.id;
          const withStops = nav.filter((each) => each.stop);

          return (
            (event.key === "Home"
              ? withStops[0]
              : withStops[withStops.length - 1]
            )?.stop ?? null
          );
        }
        case "PageDown":
        case "PageUp":
          return page(place, event);
        default:
          return undefined;
      }
    },
  });

  // The last stop gone while focus was inside, the title takes it.
  const stopCount = stops.length;
  const hadStops = React.useRef(stopCount > 0);
  React.useLayoutEffect(() => {
    const had = hadStops.current;
    hadStops.current = stopCount > 0;
    if (stopCount > 0 || !had || !controller.focusWasInside) return;
    const holder = document.activeElement;
    if (holder && holder !== document.body) return;
    controller.root
      ?.querySelector<HTMLElement>("[data-slot=event-calendar-title-text]")
      ?.focus();
  }, [controller, stopCount]);

  // Keyboard create: a draft the column stop drives, committed through the calendar's slot callbacks.
  const verdict = (col: number, start: number, end: number) => {
    const column = columns[col]!;
    const inBounds =
      (settings.minDay === undefined || column.dayKey >= settings.minDay) &&
      (settings.maxDay === undefined || column.dayKey <= settings.maxDay);
    if (!inBounds) return false;
    const slot: EventCalendarSlot = {
      ...slotTimes(settings, column.dayKey, start, end),
      allDay: false,
      resourceId: column.resource?.id,
      input: "keyboard",
    };

    return controller.latest.canSelectSlot?.(slot) !== false;
  };
  const sayDraft = (next: Draft) => {
    const column = columns[next.col]!;
    const label = placeLabel(settings, column.dayKey, next.start, next.end);
    const words = settings.labels.draft({ label });
    seam.announce(
      next.valid ? words : `${words} ${settings.labels.refused({})}`,
    );
  };
  const openDraft = (stop: string) => {
    const place = locate(stop);
    if (!place || !hours) return;
    const col = nav[place.at]!.first;
    const snap = Math.max(1, settings.snapMinutes);
    const length = Math.min(span, Math.max(60, snap));
    let start = dayStart;
    const body = controller.root?.querySelector<HTMLElement>(
      `[data-slot=event-calendar-time-grid-body][data-part="${CSS.escape(part)}"]`,
    );
    const height = body?.getBoundingClientRect().height ?? 0;
    if (geometry.viewport && height > 0)
      start =
        Math.ceil(
          (dayStart + (geometry.viewport.scrollTop / height) * span) / snap,
        ) * snap;
    start = Math.min(Math.max(start, dayStart), dayEnd - length);
    const next = {
      col,
      start,
      end: start + length,
      origin: stop,
      valid: verdict(col, start, start + length),
    };
    setDraft(next);
    sayDraft(next);
  };
  const commitDraft = (open: Draft) => {
    setDraft(null);
    const column = columns[open.col]!;
    if (!open.valid) {
      seam.announce(settings.labels.refused({}));
      return;
    }
    controller.latest.onSlotSelect?.({
      ...slotTimes(settings, column.dayKey, open.start, open.end),
      allDay: false,
      resourceId: column.resource?.id,
      input: "keyboard",
    });
    seam.announce(
      settings.labels.created({
        label: placeLabel(settings, column.dayKey, open.start, open.end),
      }),
    );
  };
  const dropDraft = () => {
    setDraft(null);
    seam.announce(settings.labels.draftCancelled);
  };
  const draftKey = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!draft || event.nativeEvent.isComposing) return;
    const key = event.key;
    if (key === "Tab") {
      dropDraft();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    swallowUntil.current = Date.now() + 300;
    if (key === "Escape") {
      dropDraft();
      return;
    }
    if (key === "Enter" || key === " ") {
      commitDraft(draft);
      return;
    }
    const snap = Math.max(1, settings.snapMinutes);
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let next: Omit<Draft, "valid"> | null = null;
    if (key === "ArrowUp" || key === "ArrowDown") {
      const sign = key === "ArrowDown" ? 1 : -1;
      if (event.shiftKey) {
        const end = draft.end + sign * snap;
        if (end <= dayEnd && end >= draft.start + snap)
          next = { ...draft, end };
      } else {
        const start = draft.start + sign * snap;
        const end = draft.end + sign * snap;
        if (start >= dayStart && end <= dayEnd) next = { ...draft, start, end };
      }
    } else if (key === "ArrowLeft" || key === "ArrowRight") {
      const col =
        draft.col + (key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1);
      if (columns[col]) next = { ...draft, col };
    } else return;
    if (!next) {
      seam.announce(settings.labels.edge);
      return;
    }
    const placed = { ...next, valid: verdict(next.col, next.start, next.end) };
    setDraft(placed);
    sayDraft(placed);
  };
  const stopProps = (id: string) => {
    const own = roving.stopProps(id);

    return {
      ...own,
      onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
        if (draft && draft.origin === id) draftKey(event);
        if (!event.defaultPrevented) own.onKeyDown(event);
      },
      // A screen reader's browse mode presses by click: a click on the open draft's stop adds it.
      onClick: () => {
        if (Date.now() < swallowUntil.current) return;
        if (draft) {
          if (draft.origin === id) commitDraft(draft);
          return;
        }
        openDraft(id);
      },
      onBlur: () => {
        if (draft && draft.origin === id) dropDraft();
      },
    };
  };

  // Scroll to time before paint, on the grid's first mount and from Today and actions.scrollToTime.
  const bodyRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return undefined;
      const viewport = node.closest<HTMLElement>(
        '[data-slot="scroll-area-viewport"]',
      );
      setGeometry(geometry, "viewport", viewport);
      if (!viewport) return undefined;
      const scrollTo = (minutes: number) => {
        const height = node.getBoundingClientRect().height;
        const lead =
          parseFloat(getComputedStyle(document.documentElement).fontSize) *
          0.75;
        const minute = clampMinute(minutes, dayStart, dayEnd);
        viewport.scrollTop = Math.max(
          0,
          ((minute - dayStart) / span) * height - (lead || 12),
        );
      };
      scrollTo(opening);
      controller.scrollers.add(scrollTo);

      return () => {
        controller.scrollers.delete(scrollTo);
        setGeometry(geometry, "viewport", null);
      };
    },
    [controller, geometry, dayStart, dayEnd, span, opening],
  );
  const stickyRef = React.useCallback(
    (node: HTMLDivElement | null) => setGeometry(geometry, "sticky", node),
    [geometry],
  );
  const gutterRef = React.useCallback(
    (node: HTMLDivElement | null) => setGeometry(geometry, "gutter", node),
    [geometry],
  );
  const clip = React.useCallback(() => clipOf(geometry), [geometry]);

  // The auto-scroll band starts below the sticky header, measured on every resize.
  const contained = scroll === "contained";
  const laneCount = model.lanes;
  React.useLayoutEffect(() => {
    const viewport = geometry.viewport;
    if (!contained || !viewport) return undefined;
    const update = () =>
      setEventCalendarScrollThreshold(
        controller,
        eventCalendarScrollThreshold({
          sticky: geometry.sticky?.getBoundingClientRect().height ?? 0,
          band: SCROLL_BAND,
          viewport: viewport.getBoundingClientRect().height,
        }),
      );
    update();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    if (geometry.sticky) observer.observe(geometry.sticky);

    return () => observer.disconnect();
  }, [controller, geometry, contained, laneCount]);

  const onFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const target = event.target;
    const viewport = geometry.viewport;
    if (
      controller.session ||
      !viewport ||
      !(target instanceof HTMLElement) ||
      !target.closest("[data-slot=event-calendar-time-grid-column]")
    )
      return;
    scrollClear(geometry, viewport, target);
  };

  const bandsOf = (column: Column) => {
    const open = openHours?.(column.day, column.resource);

    return open ? closedBands(open, dayStart, dayEnd) : [];
  };
  const shared: Shared = {
    part,
    settings,
    dates,
    view,
    dayStart,
    dayEnd,
    span,
    overlap,
    renderEvent,
    clip,
    split,
    stopProps,
    eventStop: roving.stopProps,
    chipsInteractive,
    navOnly: model.navOnly,
    firstDay: visibleKeys[0] ?? 0,
    lastDay: visibleKeys[visibleKeys.length - 1] ?? 0,
  };
  const minimum = resourceColumns
    ? "var(--event-calendar-resource-min)"
    : split
      ? `calc(var(--event-calendar-column-min) / ${perDay})`
      : "var(--event-calendar-column-min)";
  const lines: number[] = [];
  for (
    let minute = Math.floor(dayStart / interval) * interval + interval;
    minute < dayEnd;
    minute += interval
  )
    lines.push(minute);
  const corner = cornerVariants({ sticky: contained });

  const content = (
    <div className="flex w-fit min-w-full flex-col">
      <div
        ref={stickyRef}
        data-slot="event-calendar-time-grid-header"
        className={cn(
          "flex flex-col border-b bg-(--event-calendar-surface)",
          contained && "sticky top-0 z-30",
        )}
      >
        {showDayRow ? (
          <div className="flex">
            <div className={corner} />
            <div className="grid flex-1 grid-cols-(--event-calendar-time-grid-cols)">
              {columns
                .filter(
                  (column) =>
                    column.resource === undefined ||
                    column.resource === resourceList[0],
                )
                .map((column) => (
                  <DayHeader
                    key={column.dayKey}
                    shared={shared}
                    column={column}
                    resources={resourceList}
                    perDay={perDay}
                    last={column.dayIndex === visibleKeys.length - 1}
                    stop={resourceColumns ? null : nav[column.nav]!.stop}
                    renderDayHeader={renderDayHeader}
                  />
                ))}
            </div>
          </div>
        ) : null}
        {resourceColumns ? (
          <div className={cn("flex", showDayRow && "border-t")}>
            <div className={corner}>
              {showDayRow ? null : (
                <span id={columns[0]?.dayHeaderId} className="sr-only">
                  {columns[0]
                    ? settings.formatters.dayLabel(columns[0].day, settings.ctx)
                    : null}
                </span>
              )}
            </div>
            <div className="grid flex-1 grid-cols-(--event-calendar-time-grid-cols)">
              {columns.map((column) => (
                <ResourceHeader
                  key={column.key}
                  shared={shared}
                  column={column}
                  stop={nav[column.nav]!.stop}
                  renderResourceHeader={renderResourceHeader}
                />
              ))}
            </div>
          </div>
        ) : null}
        {lane ? (
          <div
            data-slot="event-calendar-time-grid-all-day"
            className={cn(
              "flex",
              (showDayRow || resourceColumns) && "border-t",
            )}
          >
            <div
              className={cn(
                corner,
                "flex items-center justify-end px-2 text-xs text-muted-foreground",
              )}
            >
              {settings.labels.allDay}
            </div>
            <div className="relative flex-1">
              <div className="absolute inset-0 grid grid-cols-(--event-calendar-time-grid-cols)">
                {columns.map((column) => (
                  <LaneCell key={column.key} shared={shared} column={column} />
                ))}
              </div>
              <div className="pointer-events-none relative grid min-h-(--event-calendar-lane) auto-rows-(--event-calendar-lane) grid-cols-(--event-calendar-time-grid-cols)">
                {model.pieces.map((piece) => (
                  <LaneBar
                    key={`${piece.key}\u0001${piece.resource?.id ?? ""}`}
                    shared={shared}
                    piece={piece}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
      {hours ? (
        <div className="flex">
          <div
            ref={gutterRef}
            data-slot="event-calendar-time-grid-gutter"
            aria-hidden
            className={cn(
              "relative h-(--event-calendar-time-grid-height) w-(--event-calendar-gutter) shrink-0 border-e bg-(--event-calendar-surface) @max-sm/event-calendar-time-grid:w-(--event-calendar-gutter-narrow)",
              contained && "sticky start-0 z-20",
            )}
          >
            {lines.map((minute) => (
              <span
                key={minute}
                style={
                  {
                    "--event-top": minutesCss(minute - dayStart),
                  } as React.CSSProperties
                }
                className="absolute end-2 top-(--event-top) -translate-y-1/2 text-xs text-muted-foreground tabular-nums"
              >
                {settings.formatters.hour(minute, settings.ctx)}
              </span>
            ))}
            {nowIndicator &&
            todayKey !== null &&
            columns.some((column) => column.dayKey === todayKey) ? (
              <NowLabel shared={shared} todayKey={todayKey} />
            ) : null}
          </div>
          <div
            ref={bodyRef}
            data-slot="event-calendar-time-grid-body"
            data-part={part}
            className="relative isolate grid h-(--event-calendar-time-grid-height) flex-1 grid-cols-(--event-calendar-time-grid-cols)"
          >
            {columns.map((column) => (
              <TimeColumn
                key={column.key}
                shared={shared}
                column={column}
                chips={model.timed[column.order]!}
                bands={bandsOf(column)}
                draft={draft && draft.col === column.order ? draft : null}
                labelledBy={
                  resourceColumns
                    ? `${column.dayHeaderId} ${column.resourceHeaderId}`
                    : column.dayHeaderId
                }
              />
            ))}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {lines.map((minute) => (
                <div
                  key={minute}
                  style={
                    {
                      "--event-top": minutesCss(minute - dayStart),
                    } as React.CSSProperties
                  }
                  className="absolute inset-x-0 top-(--event-top) border-t"
                />
              ))}
            </div>
            {nowIndicator && todayKey !== null ? (
              <NowLine
                shared={shared}
                todayKey={todayKey}
                columns={columns}
                perDay={perDay}
                all={nowIndicator === true}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-time-grid",
        "data-scroll": scroll,
        role: "group",
        "aria-label": navigation.title || undefined,
        className: cn(timeGridVariants(), className),
        style: {
          ...style,
          "--event-calendar-time-grid-height": minutesCss(span),
          "--event-calendar-time-grid-cols": `repeat(${Math.max(1, columns.length)}, minmax(${minimum}, 1fr))`,
        } as React.CSSProperties,
        onFocus,
        children: contained ? (
          <ScrollArea className="min-h-0 flex-1">
            {content}
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : (
          content
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

type RovingStop = ReturnType<
  ReturnType<typeof useEventCalendarRoving>["stopProps"]
>;
type StopProps = RovingStop & { onClick: () => void; onBlur: () => void };

// Shared by every cell of one grid.
interface Shared {
  part: string;
  settings: Settings;
  dates: EventCalendarPartSeam["dates"];
  view: EventCalendarView;
  dayStart: number;
  dayEnd: number;
  span: number;
  overlap: "columns" | "cascade";
  renderEvent: RenderEvent;
  clip: () => ReturnType<typeof clipOf>;
  split: boolean;
  stopProps: (id: string) => StopProps;
  eventStop: (id: string) => RovingStop;
  chipsInteractive: boolean;
  navOnly: boolean;
  firstDay: number;
  lastDay: number;
}

const stopVariants = cva(
  "inline-flex h-full min-w-0 flex-1 items-center justify-center gap-1 rounded-sm transition-colors duration-150 ease-out hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring motion-reduce:transition-none",
);

function ColumnStop({
  shared,
  column,
  id,
  label,
  children,
}: {
  shared: Shared;
  column: Column;
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  // The name starts with the header it shows, then the full day (WCAG 2.5.3, label in name).
  const content = (
    <>
      {children}
      <span className="sr-only">{`, ${label}`}</span>
    </>
  );

  // A stop that only navigates is the header itself made focusable.
  if (shared.navOnly)
    return (
      <span
        className={stopVariants()}
        {...shared.eventStop(id)}
        data-slot="event-calendar-time-grid-stop"
        data-navigation
        aria-current={column.isToday ? "date" : undefined}
      >
        {content}
      </span>
    );

  return (
    <button
      type="button"
      className={stopVariants()}
      {...shared.stopProps(id)}
      data-slot="event-calendar-time-grid-stop"
      aria-describedby={shared.settings.createInstructionsId}
      aria-current={column.isToday ? "date" : undefined}
    >
      {content}
    </button>
  );
}

function DayHeader({
  shared,
  column,
  resources,
  perDay,
  last,
  stop,
  renderDayHeader,
}: {
  shared: Shared;
  column: Column;
  resources: readonly EventCalendarResource[];
  perDay: number;
  last: boolean;
  stop: string | null;
  renderDayHeader?: (
    props: EventCalendarTimeGridDayHeaderProps,
  ) => React.ReactNode;
}) {
  const { formatters, ctx, labels } = shared.settings;
  const defaultContent = formatters.dayHeader(column.day, ctx);
  const content = renderDayHeader
    ? renderDayHeader({
        day: column.day,
        isToday: column.isToday,
        isOff: column.isOff,
        resources,
        defaultContent,
      })
    : defaultContent;
  const off = column.isOff
    ? labels.offDay({
        reason: typeof column.isOff === "string" ? column.isOff : undefined,
      })
    : "";
  const label = [formatters.dayLabel(column.day, ctx), off]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      id={column.dayHeaderId}
      data-slot="event-calendar-time-grid-day-header"
      data-today={column.isToday || undefined}
      data-off={column.isOff ? true : undefined}
      data-last={last || undefined}
      style={{ "--event-span": perDay } as React.CSSProperties}
      className="col-span-(--event-span) flex h-(--event-calendar-day-header) min-w-0 items-center justify-center border-e px-(--event-calendar-day-header-pad) font-medium data-last:border-e-0 data-today:text-primary"
    >
      {stop ? (
        <ColumnStop shared={shared} column={column} id={stop} label={label}>
          {content}
        </ColumnStop>
      ) : (
        <>
          {content}
          {off ? <span className="sr-only">{`, ${off}`}</span> : null}
        </>
      )}
    </div>
  );
}

function ResourceHeader({
  shared,
  column,
  stop,
  renderResourceHeader,
}: {
  shared: Shared;
  column: Column;
  stop: string | null;
  renderResourceHeader?: (
    props: EventCalendarTimeGridResourceHeaderProps,
  ) => React.ReactNode;
}) {
  const resource = column.resource!;
  const { formatters, ctx } = shared.settings;
  const content = renderResourceHeader
    ? renderResourceHeader({ resource, day: column.day })
    : resource.title;

  return (
    <div
      id={column.resourceHeaderId}
      data-slot="event-calendar-time-grid-resource-header"
      data-today={column.isToday || undefined}
      data-last={column.last || undefined}
      className="min-w-0 truncate border-e px-3 py-2 text-center data-last:border-e-0"
    >
      {stop ? (
        <ColumnStop
          shared={shared}
          column={column}
          id={stop}
          label={formatters.dayLabel(column.day, ctx)}
        >
          {content}
        </ColumnStop>
      ) : (
        content
      )}
    </div>
  );
}

// The drop place a gesture proposes in this column, as a primitive so other columns stay still.
function useTimeGhost(
  shared: Shared,
  column: Column,
  index: EventCalendarPartSeam["index"],
) {
  const { part, dates, dayStart, dayEnd, split } = shared;

  return useEventCalendarDrag((drag) => {
    const active = drag.active;
    const p = drag.proposal;
    if (
      !active ||
      !p ||
      active.part !== part ||
      active.granularity !== "time" ||
      p.allDay
    )
      return "";
    if (split && p.resourceId !== column.resource?.id) return "";
    const first = dates.localDay(p.start);
    const last = dates.localDay(Math.max(p.start, p.end - 1));
    if (column.dayKey < first || column.dayKey > last) return "";
    const top = column.dayKey > first ? 0 : dates.wallMinute(p.start);
    const bottom =
      dates.localDay(p.end) > column.dayKey ? 1440 : dates.wallMinute(p.end);
    const t = Math.max(top, dayStart);
    const b = Math.min(bottom, dayEnd);
    if (b < t) return "";
    const color = index.byKey.get(active.key)?.event.color ?? "var(--primary)";

    return `${t}|${b}|${drag.refused ? 1 : 0}|${color}`;
  });
}

const ghostVariants = cva(
  "pointer-events-none absolute inset-x-0.5 top-(--event-top) z-50 h-(--event-height) min-h-(--event-calendar-event-min) rounded-sm border border-dashed border-(--event-color)/50 bg-(--event-color)/8 data-drop-refused:border-destructive/70 data-drop-refused:bg-destructive/10 forced-colors:data-drop-refused:outline-dashed",
);

function TimeColumn({
  shared,
  column,
  chips,
  bands,
  draft,
  labelledBy,
}: {
  shared: Shared;
  column: Column;
  chips: TimedChip[];
  bands: { start: number; end: number }[];
  draft: Draft | null;
  labelledBy: string;
}) {
  const { index, settings } = useEventCalendarPart();
  const { part, dayStart, dayEnd } = shared;
  const resourceId = column.resource?.id;
  const drop = useEventCalendarDroppable({
    part,
    kind: "time",
    dayKey: column.dayKey,
    resourceId,
    order: column.order,
    dayStart,
    dayEnd,
    clip: shared.clip,
  });
  const create = useEventCalendarDraggable({
    part,
    kind: "create",
    dayKey: column.dayKey,
    resourceId,
    granularity: "time",
    layout: "time",
    dayStart,
    dayEnd,
  });
  const ghost = useTimeGhost(shared, column, index);
  const dropRef = drop.setNodeRef;
  const createRef = create.setNodeRef;
  const ref = React.useCallback(
    (node: HTMLDivElement | null) => {
      dropRef(node);
      createRef(node);
    },
    [dropRef, createRef],
  );
  const [ghostTop, ghostBottom, ghostRefused, ghostColor] = ghost.split("|");
  const draftSlot = draft
    ? slotTimes(settings, column.dayKey, draft.start, draft.end)
    : null;

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={labelledBy}
      aria-current={column.isToday ? "date" : undefined}
      className="relative min-w-0 touch-manipulation border-e data-last:border-e-0 data-off:bg-(--event-calendar-off)/(--event-calendar-off-strength)"
      {...pointerOnly(create.listeners as Record<string, unknown> | undefined)}
      {...drop.props}
      data-slot="event-calendar-time-grid-column"
      data-today={column.isToday || undefined}
      data-off={column.isOff ? true : undefined}
      data-last={column.last || undefined}
    >
      {bands.map((band) => (
        <div
          key={band.start}
          aria-hidden
          data-slot="event-calendar-time-grid-closed"
          data-closed
          style={
            {
              "--event-top": minutesCss(band.start - dayStart),
              "--event-height": minutesCss(band.end - band.start),
            } as React.CSSProperties
          }
          className="pointer-events-none absolute inset-x-0 top-(--event-top) h-(--event-height) bg-(--event-calendar-closed)"
        />
      ))}
      {chips.map((chip) => (
        <TimeChip
          key={chip.segment.occurrence.key}
          shared={shared}
          column={column}
          chip={chip}
        />
      ))}
      {ghost ? (
        <div
          aria-hidden
          data-slot="event-calendar-time-grid-ghost"
          data-drop-refused={ghostRefused === "1" || undefined}
          style={
            {
              "--event-top": minutesCss(Number(ghostTop) - dayStart),
              "--event-height": minutesCss(
                Number(ghostBottom) - Number(ghostTop),
              ),
              "--event-color": ghostColor,
            } as React.CSSProperties
          }
          className={ghostVariants()}
        />
      ) : null}
      {draft ? (
        <div
          aria-hidden
          data-slot="event-calendar-time-grid-draft"
          data-drop-refused={draft.valid ? undefined : true}
          style={
            {
              "--event-top": minutesCss(draft.start - dayStart),
              "--event-height": minutesCss(draft.end - draft.start),
              "--event-color": "var(--primary)",
            } as React.CSSProperties
          }
          className={cn(ghostVariants(), "px-1.5 py-1 text-xs font-medium")}
        >
          {draftSlot
            ? settings.formatters.timeRange(
                draftSlot.start,
                draftSlot.end,
                settings.ctx,
              )
            : null}
        </div>
      ) : null}
    </div>
  );
}

const chipSlotVariants = cva(
  "absolute top-(--event-top) z-(--event-z) h-(--event-height) min-h-(--event-calendar-event-min) w-(--event-width) start-(--event-start) rounded-sm hover:z-40 focus-within:z-40 data-cascade:ring-2 data-cascade:ring-(--event-calendar-surface) data-stacked:ring-1 data-stacked:ring-(--event-calendar-surface)",
);

// The gutter's cells: the corner above it and the all-day label, sticky to the start when contained.
const cornerVariants = cva(
  "w-(--event-calendar-gutter) shrink-0 border-e bg-(--event-calendar-surface) @max-sm/event-calendar-time-grid:w-(--event-calendar-gutter-narrow)",
  { variants: { sticky: { true: "sticky start-0 z-10", false: "" } } },
);

const gripVariants = cva("absolute touch-none", {
  variants: {
    edge: {
      top: "inset-x-0 top-0 h-1.5 cursor-ns-resize",
      bottom: "inset-x-0 bottom-0 h-1.5 cursor-ns-resize",
      start: "inset-y-0 start-0 w-1.5 cursor-ew-resize",
      end: "inset-y-0 end-0 w-1.5 cursor-ew-resize",
    },
  },
});

type GripOptions = Omit<
  Parameters<typeof useEventCalendarDraggable>[0],
  "kind"
>;

// A resize grip: its own draggable, pointer listeners only, hidden from assistive tech.
function Grip({
  options,
  kind,
  edge,
}: {
  options: GripOptions;
  kind: "resize-start" | "resize-end";
  edge: "top" | "bottom" | "start" | "end";
}) {
  const { setNodeRef, listeners, state } = useEventCalendarDraggable({
    ...options,
    kind,
  });
  if (state !== "on") return null;

  return (
    <span
      ref={setNodeRef}
      aria-hidden
      data-slot="event-calendar-time-grid-resize-handle"
      data-edge={edge}
      className={gripVariants({ edge })}
      {...pointerOnly(listeners as Record<string, unknown> | undefined)}
    />
  );
}

function TimeChip({
  shared,
  column,
  chip,
}: {
  shared: Shared;
  column: Column;
  chip: TimedChip;
}) {
  const { part, dayStart, dayEnd, view, renderEvent, overlap } = shared;
  const { segment, placement } = chip;
  const { occurrence } = segment;
  const resourceId = column.resource?.id;
  const isStart = segment.isStart && segment.top >= dayStart;
  const isEnd = segment.isEnd && segment.bottom <= dayEnd;
  const minutes = placement.bottom - placement.top;
  const renderCopy = React.useCallback(
    () =>
      renderEvent({
        occurrence,
        view,
        variant: "block",
        isStart: segment.isStart,
        isEnd: segment.isEnd,
        minutes,
        columnCount: placement.count,
        interactive: false,
        bind: EVENT_CALENDAR_INERT_BIND,
      }),
    [
      renderEvent,
      occurrence,
      view,
      segment.isStart,
      segment.isEnd,
      minutes,
      placement.count,
    ],
  );
  const stop = !shared.chipsInteractive
    ? undefined
    : chip.stop
      ? shared.eventStop(eventStopId(occurrence.key))
      : { tabIndex: -1 };
  const options = {
    part,
    dayKey: column.dayKey,
    occurrence,
    resourceId,
    granularity: "time" as const,
    layout: "time" as const,
    dayStart,
    dayEnd,
  };
  const { bind, interactive } = useEventCalendarEventBind({
    ...options,
    renderCopy,
    stop,
  });
  const after = (
    <>
      {isStart ? (
        <Grip options={options} kind="resize-start" edge="top" />
      ) : null}
      {isEnd ? (
        <Grip options={options} kind="resize-end" edge="bottom" />
      ) : null}
    </>
  );
  const withGrips: EventCalendarEventBind = { ...bind, after };

  return (
    <div
      data-slot="event-calendar-time-grid-event"
      data-cascade={
        overlap === "cascade" && placement.col > 0 ? true : undefined
      }
      data-stacked={
        overlap === "columns" && placement.count > 1 ? true : undefined
      }
      style={
        {
          "--event-top": minutesCss(placement.top - dayStart),
          "--event-height": minutesCss(minutes),
          "--event-start": `calc(${placement.start / 100} * (100% - var(--event-calendar-event-gutter)))`,
          "--event-width": `calc(${placement.width / 100} * (100% - var(--event-calendar-event-gutter)))`,
          "--event-z": 10 + placement.col,
        } as React.CSSProperties
      }
      className={chipSlotVariants()}
    >
      {renderEvent({
        occurrence,
        view,
        variant: "block",
        isStart: segment.isStart,
        isEnd: segment.isEnd,
        minutes,
        columnCount: placement.count,
        interactive,
        bind: withGrips,
      })}
    </div>
  );
}

function LaneCell({ shared, column }: { shared: Shared; column: Column }) {
  const { part, dates, split } = shared;
  const { setNodeRef, props: dropProps } = useEventCalendarDroppable({
    part,
    kind: "day",
    dayKey: column.dayKey,
    resourceId: column.resource?.id,
    order: column.order,
  });
  const ghost = useEventCalendarDrag((drag) => {
    const active = drag.active;
    const p = drag.proposal;
    if (!active || !p || active.part !== part || active.granularity !== "day")
      return "";
    if (split && p.resourceId !== column.resource?.id) return "";
    const first = dates.localDay(p.start);
    const last = dates.localDay(Math.max(p.start, p.end - 1));
    if (column.dayKey < first || column.dayKey > last) return "";

    return drag.refused ? "refused" : "target";
  });

  return (
    <div
      ref={setNodeRef}
      className="relative border-e data-last:border-e-0 data-off:bg-(--event-calendar-off)/(--event-calendar-off-strength)"
      {...dropProps}
      data-slot="event-calendar-time-grid-all-day-cell"
      data-today={column.isToday || undefined}
      data-off={column.isOff ? true : undefined}
      data-last={column.last || undefined}
    >
      {ghost ? (
        <div
          aria-hidden
          data-slot="event-calendar-time-grid-ghost"
          data-drop-refused={ghost === "refused" || undefined}
          className="pointer-events-none absolute inset-0.5 rounded-sm border border-dashed border-primary/50 bg-primary/8 data-drop-refused:border-destructive/70 data-drop-refused:bg-destructive/10 forced-colors:data-drop-refused:outline-dashed"
        />
      ) : null}
    </div>
  );
}

function LaneBar({ shared, piece }: { shared: Shared; piece: LanePiece }) {
  const { part, view, renderEvent } = shared;
  const { occurrence } = piece;
  const renderCopy = React.useCallback(
    () =>
      renderEvent({
        occurrence,
        view,
        variant: "bar",
        isStart: piece.isStart,
        isEnd: piece.isEnd,
        interactive: false,
        bind: EVENT_CALENDAR_INERT_BIND,
      }),
    [renderEvent, occurrence, view, piece.isStart, piece.isEnd],
  );
  const stop = !shared.chipsInteractive
    ? undefined
    : piece.stop
      ? shared.eventStop(eventStopId(occurrence.key))
      : { tabIndex: -1 };
  const options = {
    part,
    dayKey: piece.dayKey,
    occurrence,
    resourceId: piece.resource?.id,
    granularity: "day" as const,
    layout: "lane" as const,
    firstDay: shared.firstDay,
    lastDay: shared.lastDay,
  };
  const { bind, interactive } = useEventCalendarEventBind({
    ...options,
    renderCopy,
    stop,
  });
  const after = (
    <>
      {piece.isStart ? (
        <Grip options={options} kind="resize-start" edge="start" />
      ) : null}
      {piece.isEnd ? (
        <Grip options={options} kind="resize-end" edge="end" />
      ) : null}
    </>
  );

  return (
    <div
      data-slot="event-calendar-time-grid-bar"
      style={
        {
          "--event-col": piece.col + 1,
          "--event-span": piece.span,
          "--event-lane": piece.lane + 1,
        } as React.CSSProperties
      }
      className="pointer-events-auto col-span-(--event-span) col-start-(--event-col) row-start-(--event-lane) min-w-0 px-0.5 py-px"
    >
      {renderEvent({
        occurrence,
        view,
        variant: "bar",
        isStart: piece.isStart,
        isEnd: piece.isEnd,
        interactive,
        bind: { ...bind, after },
      })}
    </div>
  );
}

// The now line: faint across the days, full over today, a dot at today's inline-start.
function NowLine({
  shared,
  todayKey,
  columns,
  perDay,
  all,
}: {
  shared: Shared;
  todayKey: number;
  columns: readonly Column[];
  perDay: number;
  all: boolean;
}) {
  const { dates, dayStart, dayEnd } = shared;
  const minute = useEventCalendarNow((now) =>
    now !== null && dates.localDay(now) === todayKey
      ? dates.wallMinute(now)
      : -1,
  );
  const first = columns.findIndex((column) => column.dayKey === todayKey);
  if (first === -1 || minute < dayStart || minute > dayEnd) return null;
  const total = columns.length;

  return (
    <div
      data-slot="event-calendar-time-grid-now"
      aria-hidden
      style={
        {
          "--event-top": minutesCss(minute - dayStart),
          "--event-start": `${(first / total) * 100}%`,
          "--event-width": `${(perDay / total) * 100}%`,
          "--event-calendar-time-grid-dot":
            "calc(var(--event-calendar-now-dot) / 2)",
        } as React.CSSProperties
      }
      className="pointer-events-none absolute inset-x-0 top-(--event-top) z-40"
    >
      {all ? (
        <div className="absolute inset-x-0 h-(--event-calendar-now) -translate-y-1/2 bg-(--event-calendar-now-color)/40" />
      ) : null}
      <div className="absolute start-(--event-start) w-(--event-width) -translate-y-1/2 border-t-(length:--event-calendar-now) border-(--event-calendar-now-color)" />
      <div className="absolute start-(--event-start) size-0 -ms-(--event-calendar-time-grid-dot) -translate-y-1/2 rounded-full border-(length:--event-calendar-time-grid-dot) border-(--event-calendar-now-color)" />
    </div>
  );
}

// The now time in the gutter, over the hour labels; labels.now returning "" draws none.
function NowLabel({ shared, todayKey }: { shared: Shared; todayKey: number }) {
  const { dates, dayStart, dayEnd, settings } = shared;
  const now = useEventCalendarNow((date) =>
    date !== null && dates.localDay(date) === todayKey ? +date : null,
  );
  if (now === null) return null;
  const minute = dates.wallMinute(now);
  if (minute < dayStart || minute > dayEnd) return null;
  const words = settings.labels.now({
    time: settings.formatters.time(new Date(now), settings.ctx),
    part: "time-grid",
  });
  if (!words) return null;

  return (
    <span
      data-slot="event-calendar-time-grid-now-label"
      style={
        {
          "--event-top": minutesCss(minute - dayStart),
        } as React.CSSProperties
      }
      className="absolute end-1 top-(--event-top) z-10 -translate-y-1/2 bg-(--event-calendar-surface) px-0.5 text-xs font-semibold text-(--event-calendar-now-color) tabular-nums"
    >
      {words}
    </span>
  );
}

export { EventCalendarTimeGrid };

export type {
  EventCalendarTimeGridDayHeaderProps,
  EventCalendarTimeGridOpenHours,
  EventCalendarTimeGridProps,
  EventCalendarTimeGridResourceHeaderProps,
};
