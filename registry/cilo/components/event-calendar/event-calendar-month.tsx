"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  EVENT_CALENDAR_INERT_BIND,
  EventCalendarEvent,
  EventCalendarScope,
  dayStopId,
  eventCalendarRowItems,
  eventStopId,
  packEventCalendarLanes,
  useEventCalendarDrag,
  useEventCalendarDroppable,
  useEventCalendarEventBind,
  useEventCalendarPart,
  useEventCalendarRoving,
  type EventCalendarEventRenderProps,
  type EventCalendarOccurrence,
  type EventCalendarPartSeam,
  type EventCalendarRowItem,
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";

// Public types

interface EventCalendarMonthPressDetails {
  event: React.MouseEvent | React.KeyboardEvent;
  anchor: HTMLElement;
}

interface EventCalendarMonthCellProps {
  day: Date;
  occurrences: readonly EventCalendarOccurrence[];
  isToday: boolean;
  isOutside: boolean;
  isOff: boolean | string;
  defaultContent: React.ReactNode;
}

interface EventCalendarMonthMoreProps {
  day: Date;
  count: number;
  occurrences: readonly EventCalendarOccurrence[];
  defaultContent: React.ReactNode;
}

interface EventCalendarMonthWeekdayHeaderProps {
  day: Date;
  index: number;
  defaultContent: React.ReactNode;
}

type EventCalendarMonthProps<TData = unknown> = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  maxEvents?: number;
  scroll?: "contained" | "none";
  fixedWeeks?: boolean;
  outsideDays?: "show" | "muted" | "hidden";
  allDayDisplay?: "bars" | "chips";
  eventsInteractive?: boolean;
  onDayClick?: (day: Date, details: EventCalendarMonthPressDetails) => void;
  onMoreClick?: (
    day: Date,
    occurrences: readonly EventCalendarOccurrence<TData>[],
    details: EventCalendarMonthPressDetails,
  ) => boolean | void;
  renderMore?: (props: EventCalendarMonthMoreProps) => React.ReactNode;
  renderCell?: (props: EventCalendarMonthCellProps) => React.ReactNode;
  renderWeekdayHeader?: (
    props: EventCalendarMonthWeekdayHeaderProps,
  ) => React.ReactNode;
  renderEvent?: (
    props: EventCalendarEventRenderProps<TData>,
  ) => React.ReactNode;
};

// Internal model

type Settings = EventCalendarPartSeam["settings"];
type RenderEvent = (props: EventCalendarEventRenderProps) => React.ReactNode;
type RovingStop = ReturnType<
  ReturnType<typeof useEventCalendarRoving>["stopProps"]
>;

interface Piece {
  key: string;
  occurrence: EventCalendarOccurrence;
  lane: number;
  span: number;
  isStart: boolean;
  isEnd: boolean;
  stop: string | null;
}

interface Cell {
  key: number;
  day: Date;
  row: number;
  col: number;
  isToday: boolean;
  isOff: boolean | string;
  isOutside: boolean;
  inRange: boolean;
  muted: boolean;
  blank: boolean;
  last: boolean;
  lastRow: boolean;
  pieces: Piece[];
  hidden: EventCalendarOccurrence[];
  lanes: number;
  more: string | null;
  widgets: string[];
  stop: string | null;
}

const NO_OCCURRENCES: readonly EventCalendarOccurrence[] = [];

const defaultRenderEvent: RenderEvent = (props) => (
  <EventCalendarEvent {...props} />
);

function moreStopId(dayKey: number) {
  return `more\u0001${dayKey}`;
}

function lanesCss(lanes: number) {
  return `calc(${lanes} * var(--event-calendar-lane))`;
}

function spanCss(span: number) {
  return `calc(${span} * (100% + 1px) - 1px)`;
}

// Full weekday names for the column headers, one formatter per locale and zone.
const WEEKDAYS = new Map<string, Intl.DateTimeFormat>();

function weekdayName(day: Date, settings: Settings) {
  const key = `${settings.ctx.locale.code}\u0001${settings.timeZone}`;
  let format = WEEKDAYS.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(settings.ctx.locale.code, {
      weekday: "long",
      timeZone: settings.timeZone,
    });
    WEEKDAYS.set(key, format);
  }

  return format.format(day);
}

// Hidden outside days draw nothing: an item is cut to the row's days inside the month.
function clipToInside(
  items: EventCalendarRowItem[],
  inside: readonly boolean[],
): EventCalendarRowItem[] {
  const first = inside.indexOf(true);
  const last = inside.lastIndexOf(true);
  if (first === -1) return [];

  return items.flatMap((item) => {
    const from = Math.max(item.colStart, first);
    const to = Math.min(item.colStart + item.colSpan - 1, last);
    if (to < from) return [];

    return [
      {
        ...item,
        colStart: from,
        colSpan: to - from + 1,
        continuesBefore: item.continuesBefore || from > item.colStart,
        continuesAfter:
          item.continuesAfter || to < item.colStart + item.colSpan - 1,
      },
    ];
  });
}

const monthVariants = cva(
  "@container/event-calendar-month grid min-h-0 min-w-0 grid-rows-(--event-calendar-month-rows)",
  {
    variants: {
      scroll: {
        contained: "h-full overflow-y-auto",
        none: "",
      },
    },
  },
);

// The month view: weeks of day cells, events in lanes with multi-day bars, "N more" in a popover.
function EventCalendarMonth<TData = unknown>({
  maxEvents: maxEventsProp = 3,
  scroll = "contained",
  fixedWeeks = false,
  outsideDays = "muted",
  allDayDisplay = "bars",
  eventsInteractive = true,
  onDayClick,
  onMoreClick,
  renderMore,
  renderCell,
  renderWeekdayHeader,
  renderEvent: renderEventProp,
  render,
  className,
  style,
  ...props
}: EventCalendarMonthProps<TData>) {
  const seam = useEventCalendarPart("EventCalendarMonth");
  const {
    settings,
    dates,
    index,
    navigation,
    anchorKey,
    todayKey,
    controller,
  } = seam;
  const part = React.useId();
  const maxEvents = Math.max(1, Math.floor(maxEventsProp) || 1);
  const renderEvent = (renderEventProp ?? defaultRenderEvent) as RenderEvent;
  const view: EventCalendarView = navigation.view;
  const chipsInteractive =
    eventsInteractive && (settings.can.click || settings.can.update);
  const moreWidget = renderMore === undefined;
  const pressable = onDayClick !== undefined;

  const model = React.useMemo(() => {
    if (anchorKey === null)
      return {
        rows: [] as Cell[][],
        columns: 0,
        stops: [] as string[],
        firstDay: 0,
        lastDay: 0,
      };
    const hide = (key: number) =>
      settings.hidden.size < 7 && settings.hidden.has(dates.weekday(key));
    const monthFirst = dates.monthStart(anchorKey);
    const monthEnd = dates.addMonths(monthFirst, 1);
    const grid = dates.monthGrid(monthFirst, fixedWeeks);
    const weeks: number[][] = [];
    for (let at = 0; at < grid.length; at += 7)
      weeks.push(grid.slice(at, at + 7).filter((key) => !hide(key)));
    const seen = new Set<string>();
    const rows: Cell[][] = weeks.map((keys, row) => {
      const outside = keys.map((key) => key < monthFirst || key >= monthEnd);
      const blank = outside.map((each) => each && outsideDays === "hidden");
      let items = eventCalendarRowItems(index, keys, {
        bars: true,
        timed: true,
        chips: allDayDisplay === "chips",
      });
      if (outsideDays === "hidden")
        items = clipToInside(
          items,
          blank.map((each) => !each),
        );
      const packed = packEventCalendarLanes(items, keys.length, maxEvents);
      const byKey = new Map(items.map((item) => [item.key, item]));
      const cells: Cell[] = keys.map((key, col) => ({
        key,
        day: dates.dayStart(key),
        row,
        col,
        isToday: key === todayKey,
        isOff: settings.isOff(key),
        isOutside: outside[col]!,
        inRange:
          (settings.minDay === undefined || key >= settings.minDay) &&
          (settings.maxDay === undefined || key <= settings.maxDay),
        muted: outside[col]! && outsideDays === "muted",
        blank: blank[col]!,
        last: col === keys.length - 1,
        lastRow: row === weeks.length - 1,
        pieces: [],
        hidden: [],
        lanes: 0,
        more: null,
        widgets: [],
        stop: null,
      }));
      for (const placed of packed.items) {
        const item = byKey.get(placed.key)!;
        if (placed.hidden) {
          for (
            let col = placed.colStart;
            col < placed.colStart + placed.colSpan;
            col += 1
          )
            cells[col]?.hidden.push(item.occurrence);
          continue;
        }
        cells[placed.colStart]?.pieces.push({
          key: placed.key,
          occurrence: item.occurrence,
          lane: placed.lane,
          span: placed.colSpan,
          isStart: !item.continuesBefore,
          isEnd: !item.continuesAfter,
          stop: null,
        });
      }
      for (const cell of cells) {
        cell.pieces.sort((a, b) => a.lane - b.lane);
        cell.hidden.sort(
          (a, b) =>
            +a.start - +b.start || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0),
        );
        const used = packed.used[cell.col] ?? 0;
        cell.lanes = Math.max(used, cell.hidden.length ? maxEvents + 1 : 0);
        if (chipsInteractive)
          for (const piece of cell.pieces) {
            const first = !seen.has(piece.occurrence.key);
            seen.add(piece.occurrence.key);
            piece.stop = first
              ? eventStopId(piece.occurrence.key)
              : `${eventStopId(piece.occurrence.key)}\u0001${cell.key}`;
            cell.widgets.push(piece.stop);
          }
        if (cell.hidden.length && moreWidget) {
          cell.more = moreStopId(cell.key);
          cell.widgets.push(cell.more);
        }
      }

      return cells;
    });
    const anyWidget = rows.some((cells) =>
      cells.some((cell) => cell.widgets.length > 0),
    );
    // Interactive chips make every day a stop, so a month with none still pages.
    const stops: string[] = [];
    const drawn: number[] = [];
    for (const cells of rows)
      for (const cell of cells) {
        if (cell.blank) continue;
        drawn.push(cell.key);
        stops.push(...cell.widgets);
        if (cell.inRange && (pressable || chipsInteractive || anyWidget)) {
          cell.stop = dayStopId(cell.key);
          stops.push(cell.stop);
        }
      }

    return {
      rows,
      columns: weeks[0]?.length ?? 0,
      stops,
      firstDay: drawn[0] ?? 0,
      lastDay: drawn[drawn.length - 1] ?? 0,
    };
  }, [
    anchorKey,
    dates,
    settings,
    fixedWeeks,
    index,
    outsideDays,
    allDayDisplay,
    maxEvents,
    todayKey,
    chipsInteractive,
    moreWidget,
    pressable,
  ]);
  const { rows, stops } = model;

  const cells = React.useMemo(() => rows.flat(), [rows]);
  const locate = (id: string) => {
    for (const cell of cells) {
      if (cell.stop === id) return { cell, widget: -1 };
      const widget = cell.widgets.indexOf(id);
      if (widget !== -1) return { cell, widget };
    }

    return null;
  };
  const inBounds = (key: number) =>
    (settings.minDay === undefined || key >= settings.minDay) &&
    (settings.maxDay === undefined || key <= settings.maxDay);
  const hidden = (key: number) =>
    settings.hidden.size < 7 && settings.hidden.has(dates.weekday(key));

  // A day outside the grid's stops pages the month there, as APG's date grid.
  const reach = (key: number, event: React.KeyboardEvent<HTMLElement>) => {
    if (!inBounds(key)) return null;
    const id = dayStopId(key);
    if (stops.includes(id)) return id;
    navigation.goTo(dates.dayStart(key), event.nativeEvent);

    return id;
  };

  let initial: string | null = null;
  if (settings.selectedEventId != null) {
    const id = eventStopId(settings.selectedEventId);
    if (stops.includes(id)) initial = id;
  }
  if (!initial && anchorKey !== null && stops.includes(dayStopId(anchorKey)))
    initial = dayStopId(anchorKey);

  const roving = useEventCalendarRoving(part, {
    stops,
    initial,
    move: (from, event, rtl) => {
      const place = locate(from);
      if (!place) return undefined;
      const { cell } = place;
      if (place.widget !== -1) {
        const count = cell.widgets.length;
        switch (event.key) {
          case "ArrowDown":
            return cell.widgets[(place.widget + 1) % count]!;
          case "ArrowUp":
            return cell.widgets[(place.widget - 1 + count) % count]!;
          case "Home":
            return cell.widgets[0]!;
          case "End":
            return cell.widgets[count - 1]!;
          default:
            return undefined;
        }
      }
      switch (event.key) {
        case "ArrowLeft":
        case "ArrowRight": {
          const step =
            event.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1;
          let key = cell.key + step;
          for (let tries = 0; tries < 7 && hidden(key); tries += 1) key += step;

          return reach(key, event);
        }
        case "ArrowDown":
        case "ArrowUp":
          return reach(cell.key + (event.key === "ArrowDown" ? 7 : -7), event);
        case "Home":
        case "End": {
          const row = rows[cell.row]!.filter((each) => each.stop);

          return (
            (event.key === "Home" ? row[0] : row[row.length - 1])?.stop ?? null
          );
        }
        case "PageDown":
        case "PageUp": {
          const key = dates.addMonths(
            cell.key,
            event.key === "PageDown" ? 1 : -1,
          );

          return reach(key, event);
        }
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

  // Enter, Space and F2 on a day; Escape and F2 inside it lead back (APG's grid cells with widgets).
  const dayKeys = (cell: Cell, own: RovingStop) => ({
    ...own,
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      if (event.target === event.currentTarget) own.onFocus();
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.nativeEvent.isComposing) return;
      const enter =
        event.key === "F2" || (event.key === "Enter" && !onDayClick);
      if (enter) {
        event.preventDefault();
        if (cell.widgets[0]) roving.focus(cell.widgets[0]);
        return;
      }
      if (onDayClick && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        onDayClick(cell.day, { event, anchor: event.currentTarget });
        return;
      }
      own.onKeyDown(event);
    },
  });
  const widgetKeys = (cell: Cell, own: RovingStop) => ({
    ...own,
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      if (controller.session) return;
      if (event.key === "Escape" || event.key === "F2") {
        event.preventDefault();
        event.stopPropagation();
        if (cell.stop) roving.focus(cell.stop);
        return;
      }
      own.onKeyDown(event);
    },
  });
  const dayClick = (cell: Cell) => (event: React.MouseEvent<HTMLElement>) => {
    if (!onDayClick || !cell.inRange) return;
    const target = event.target as Element;
    const holder = target.closest("button, a, [data-event-calendar-stop]");
    if (holder && holder !== event.currentTarget) return;
    if (controller.session || Date.now() - controller.endedAt < 250) return;
    if (event.detail > 1) return;
    onDayClick(cell.day, { event, anchor: event.currentTarget });
  };

  const shared: Shared = {
    part,
    settings,
    controller,
    view,
    renderEvent,
    chipsInteractive,
    firstDay: model.firstDay,
    lastDay: model.lastDay,
    eventStop: (cell, id) => widgetKeys(cell, roving.stopProps(id)),
    maxEvents,
    onMoreClick: onMoreClick as Shared["onMoreClick"],
    renderMore,
  };

  const headerDays = rows[0] ?? [];
  const weekdayHeader = (
    <div
      role="row"
      data-slot="event-calendar-month-header"
      className={cn(
        "grid grid-cols-(--event-calendar-month-cols) border-b bg-(--event-calendar-surface)",
        scroll === "contained" && "sticky top-0 z-20",
      )}
    >
      {headerDays.map((cell, at) => {
        const short = settings.formatters.weekday(
          cell.day,
          { narrow: false },
          settings.ctx,
        );
        const narrow = settings.formatters.weekday(
          cell.day,
          { narrow: true },
          settings.ctx,
        );
        const long = weekdayName(cell.day, settings);
        const defaultContent = (
          <>
            <span
              aria-hidden
              className="truncate @max-xl/event-calendar-month:hidden"
            >
              {short}
            </span>
            <span
              aria-hidden
              className="hidden @max-xl/event-calendar-month:inline"
            >
              {narrow}
            </span>
            <span className="sr-only">{long}</span>
          </>
        );

        // The default head reads its full name as text (axe empty-table-header); one of your own keeps it as a label.
        return (
          <div
            key={cell.col}
            role="columnheader"
            aria-label={renderWeekdayHeader ? long : undefined}
            className="flex h-7.75 min-w-0 items-center justify-center px-(--event-calendar-month-pad) py-1.5 font-medium text-muted-foreground"
          >
            {renderWeekdayHeader
              ? renderWeekdayHeader({
                  day: cell.day,
                  index: at,
                  defaultContent,
                })
              : defaultContent}
          </div>
        );
      })}
    </div>
  );

  // A week is never shorter than its tallest day, renderCell's included, so "N more" stays inside its cell;
  // the days hold --event-calendar-row-min, and a contained month scrolls when its weeks outgrow the panel.
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-month",
        "data-scroll": scroll,
        role: "grid",
        "aria-label": navigation.title || undefined,
        className: cn(monthVariants({ scroll }), className),
        style: {
          ...style,
          "--event-calendar-month-cols": `repeat(${Math.max(1, model.columns)}, minmax(0, 1fr))`,
          "--event-calendar-month-rows": `auto repeat(${Math.max(1, rows.length)}, minmax(auto, ${scroll === "contained" ? "1fr" : "auto"}))`,
        } as React.CSSProperties,
        children: (
          <>
            {weekdayHeader}
            {rows.map((cellsOfRow, row) => (
              <div
                key={cellsOfRow[0]?.key ?? row}
                role="row"
                data-slot="event-calendar-month-row"
                className="grid grid-cols-(--event-calendar-month-cols) grid-rows-1"
              >
                {cellsOfRow.map((cell) =>
                  cell.blank ? (
                    <div
                      key={cell.key}
                      role="gridcell"
                      data-slot="event-calendar-month-day"
                      data-outside
                      data-last={cell.last || undefined}
                      data-last-row={cell.lastRow || undefined}
                      className="min-h-0 border-e border-b data-last:border-e-0 data-last-row:border-b-0"
                    />
                  ) : (
                    <DayCell
                      key={cell.key}
                      shared={shared}
                      cell={cell}
                      stop={
                        cell.stop
                          ? dayKeys(cell, roving.stopProps(cell.stop))
                          : undefined
                      }
                      pressable={pressable && cell.inRange}
                      onClick={dayClick(cell)}
                      renderCell={renderCell}
                    />
                  ),
                )}
              </div>
            ))}
          </>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// Shared by every cell of one month.
interface Shared {
  part: string;
  settings: Settings;
  controller: EventCalendarPartSeam["controller"];
  view: EventCalendarView;
  renderEvent: RenderEvent;
  chipsInteractive: boolean;
  firstDay: number;
  lastDay: number;
  eventStop: (cell: Cell, id: string) => RovingStop;
  maxEvents: number;
  onMoreClick?: EventCalendarMonthProps["onMoreClick"];
  renderMore?: (props: EventCalendarMonthMoreProps) => React.ReactNode;
}

const dayVariants = cva(
  "relative flex min-h-(--event-calendar-row-min) min-w-0 flex-col overflow-y-clip border-e border-b focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-last:border-e-0 data-last-row:border-b-0 data-off:bg-(--event-calendar-off)/(--event-calendar-off-strength) data-pressable:cursor-pointer data-pressable:hover:bg-muted/50 data-today:bg-primary/(--event-calendar-today-wash) data-today:after:pointer-events-none data-today:after:absolute data-today:after:inset-x-0 data-today:after:bottom-0 data-today:after:h-(--event-calendar-today-rule) data-today:after:bg-primary/40",
);

const numberVariants = cva(
  "inline-flex size-5 items-center justify-center rounded-full tabular-nums data-off:text-muted-foreground data-outside:text-muted-foreground data-today:bg-primary data-today:font-medium data-today:text-primary-foreground forced-colors:data-today:border",
);

const laneVariants = cva(
  "absolute start-0 top-(--event-lane) z-10 h-(--event-calendar-lane) w-(--event-span) px-1 py-px",
);

function DayCell({
  shared,
  cell,
  stop,
  pressable,
  onClick,
  renderCell,
}: {
  shared: Shared;
  cell: Cell;
  stop:
    | (Omit<RovingStop, "onFocus"> & {
        onFocus: React.FocusEventHandler<HTMLElement>;
      })
    | undefined;
  pressable: boolean;
  onClick: (event: React.MouseEvent<HTMLElement>) => void;
  renderCell?: (props: EventCalendarMonthCellProps) => React.ReactNode;
}) {
  const { index } = useEventCalendarPart();
  const { part, settings } = shared;
  const { formatters, labels, ctx } = settings;
  const { setNodeRef, props: dropProps } = useEventCalendarDroppable({
    part,
    kind: "day",
    dayKey: cell.key,
    order: cell.key,
  });
  const occurrences = index.onDay(cell.key) ?? NO_OCCURRENCES;
  const dayLabel = formatters.dayLabel(cell.day, ctx);
  const label = [
    dayLabel,
    cell.isOff
      ? labels.offDay({
          reason: typeof cell.isOff === "string" ? cell.isOff : undefined,
        })
      : "",
    labels.events({ count: occurrences.length }),
  ]
    .filter(Boolean)
    .join(", ");
  const target = dropProps["data-drop-target"];
  const refused = dropProps["data-drop-refused"];

  const defaultContent = (
    <>
      <div className="flex h-6 shrink-0 items-center justify-end px-(--event-calendar-month-pad)">
        <span
          data-slot="event-calendar-month-date"
          data-today={cell.isToday || undefined}
          data-outside={cell.muted || undefined}
          data-off={cell.isOff ? true : undefined}
          className={numberVariants()}
        >
          {settings.dates.fields(cell.key).day}
        </span>
      </div>
      <div
        data-slot="event-calendar-month-events"
        style={
          {
            "--event-calendar-month-lanes": `calc(${cell.lanes} * var(--event-calendar-lane) + 0.25rem)`,
          } as React.CSSProperties
        }
        className="relative h-(--event-calendar-month-lanes) shrink-0"
      >
        {cell.pieces.map((piece) =>
          shared.chipsInteractive ? (
            <MonthChip
              key={piece.key}
              shared={shared}
              cell={cell}
              piece={piece}
            />
          ) : (
            <InertChip key={piece.key} shared={shared} piece={piece} />
          ),
        )}
        {cell.hidden.length ? (
          <MoreLane shared={shared} cell={cell} dayLabel={dayLabel} />
        ) : null}
      </div>
    </>
  );

  // Named from its content, the date it shows first, its words after it (WCAG 2.5.3), renderCell's too.
  return (
    <div
      ref={setNodeRef}
      role="gridcell"
      aria-current={cell.isToday ? "date" : undefined}
      className={dayVariants()}
      {...dropProps}
      {...stop}
      onClick={onClick}
      data-slot="event-calendar-month-day"
      data-today={cell.isToday || undefined}
      data-outside={cell.isOutside || undefined}
      data-off={cell.isOff ? true : undefined}
      data-pressable={pressable || undefined}
      data-last={cell.last || undefined}
      data-last-row={cell.lastRow || undefined}
    >
      {target || refused ? (
        <div
          aria-hidden
          data-slot="event-calendar-month-ghost"
          data-drop-refused={refused || undefined}
          className="pointer-events-none absolute inset-0.5 rounded-sm border border-dashed border-primary/50 bg-primary/8 data-drop-refused:border-destructive/70 data-drop-refused:bg-destructive/10 forced-colors:data-drop-refused:outline-dashed"
        />
      ) : null}
      {renderCell
        ? renderCell({
            day: cell.day,
            occurrences,
            isToday: cell.isToday,
            isOutside: cell.isOutside,
            isOff: cell.isOff,
            defaultContent,
          })
        : defaultContent}
      <span className="sr-only">{`, ${label}`}</span>
    </div>
  );
}

function InertChip({ shared, piece }: { shared: Shared; piece: Piece }) {
  return (
    <div
      data-slot="event-calendar-month-event"
      style={
        {
          "--event-lane": lanesCss(piece.lane),
          "--event-span": spanCss(piece.span),
        } as React.CSSProperties
      }
      className={laneVariants()}
    >
      {shared.renderEvent({
        occurrence: piece.occurrence,
        view: shared.view,
        variant: "bar",
        isStart: piece.isStart,
        isEnd: piece.isEnd,
        interactive: false,
        bind: EVENT_CALENDAR_INERT_BIND,
      })}
    </div>
  );
}

function MonthChip({
  shared,
  cell,
  piece,
}: {
  shared: Shared;
  cell: Cell;
  piece: Piece;
}) {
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
  const { bind, interactive } = useEventCalendarEventBind({
    part,
    dayKey: cell.key,
    occurrence,
    granularity: "day",
    layout: "month",
    firstDay: shared.firstDay,
    lastDay: shared.lastDay,
    renderCopy,
    stop: piece.stop ? shared.eventStop(cell, piece.stop) : undefined,
  });

  return (
    <div
      data-slot="event-calendar-month-event"
      style={
        {
          "--event-lane": lanesCss(piece.lane),
          "--event-span": spanCss(piece.span),
        } as React.CSSProperties
      }
      className={laneVariants()}
    >
      {renderEvent({
        occurrence,
        view,
        variant: "bar",
        isStart: piece.isStart,
        isEnd: piece.isEnd,
        interactive,
        bind,
      })}
    </div>
  );
}

// "N more": the cell's own lane button, a stock Popover listing the hidden events by default.
function MoreLane({
  shared,
  cell,
  dayLabel,
}: {
  shared: Shared;
  cell: Cell;
  dayLabel: string;
}) {
  const { part, settings, controller } = shared;
  const { labels } = settings;
  const count = cell.hidden.length;
  const keys = cell.hidden.map((occurrence) => occurrence.key);
  const [open, setOpen] = React.useState(false);
  const [moving, setMoving] = React.useState<{
    key: string;
    keyboard: boolean;
  } | null>(null);
  const [quiet, setQuiet] = React.useState(false);
  const dragged = useEventCalendarDrag((drag) =>
    drag.active &&
    drag.active.part === part &&
    drag.active.kind === "move" &&
    keys.includes(drag.active.key)
      ? `${drag.active.keyboard ? "k" : "p"}${drag.active.key}`
      : "",
  );
  // A drag out of the list hides it while it runs; a chip that left closes it, one that stayed shows it.
  if (open && dragged && moving?.key !== dragged.slice(1))
    setMoving({ key: dragged.slice(1), keyboard: dragged[0] === "k" });
  if (!dragged && moving) {
    setMoving(null);
    if (!keys.includes(moving.key)) {
      setQuiet(moving.keyboard);
      setOpen(false);
    }
  }
  const draggingOut = moving !== null && !moving.keyboard;
  const stop = cell.more ? shared.eventStop(cell, cell.more) : undefined;

  const trigger = (
    <PopoverTrigger
      className="flex size-full min-w-0 items-center truncate rounded-sm px-1.5 text-start text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring motion-reduce:transition-none forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2"
      {...stop}
      data-slot="event-calendar-month-more"
      aria-label={labels.moreLabel({ count, day: dayLabel })}
      onClick={(event) => {
        // A double click's second press would close what the first opened.
        if (event.detail > 1) {
          event.preventBaseUIHandler();
          return;
        }
        const decide = shared.onMoreClick?.(cell.day, cell.hidden, {
          event,
          anchor: event.currentTarget,
        });
        if (decide === false) event.preventBaseUIHandler();
      }}
    >
      {labels.more({ count })}
    </PopoverTrigger>
  );
  const listKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (controller.session || event.nativeEvent.isComposing) return;
    const chips = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        "[data-slot=event-calendar-event]",
      ),
    ];
    const at = chips.indexOf(document.activeElement as HTMLElement);
    if (!chips.length || at === -1) return;
    let next = -1;
    if (event.key === "ArrowDown") next = (at + 1) % chips.length;
    else if (event.key === "ArrowUp")
      next = (at - 1 + chips.length) % chips.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = chips.length - 1;
    else return;
    event.preventDefault();
    event.stopPropagation();
    chips[next]!.focus();
  };

  return (
    <div
      style={
        {
          "--event-lane": lanesCss(shared.maxEvents),
          "--event-span": "100%",
        } as React.CSSProperties
      }
      className={laneVariants()}
      data-slot="event-calendar-month-more-lane"
    >
      {shared.renderMore ? (
        shared.renderMore({
          day: cell.day,
          count,
          occurrences: cell.hidden,
          defaultContent: labels.more({ count }),
        })
      ) : (
        <Popover
          open={open || draggingOut}
          onOpenChange={(next) => {
            if (next) setQuiet(false);
            setOpen(next);
          }}
        >
          {trigger}
          <PopoverContent
            className="w-64 gap-2.5 p-2.5 data-dragging-out:invisible"
            data-dragging-out={draggingOut || undefined}
            finalFocus={!quiet}
          >
            <EventCalendarScope surface="var(--popover)">
              <PopoverHeader>
                <PopoverTitle>{dayLabel}</PopoverTitle>
              </PopoverHeader>
              <div
                data-slot="event-calendar-month-more-list"
                className="flex max-h-64 flex-col overflow-y-auto"
                onKeyDown={listKeys}
              >
                {cell.hidden.map((occurrence) => (
                  <MoreChip
                    key={occurrence.key}
                    shared={shared}
                    cell={cell}
                    occurrence={occurrence}
                  />
                ))}
              </div>
            </EventCalendarScope>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

function MoreChip({
  shared,
  cell,
  occurrence,
}: {
  shared: Shared;
  cell: Cell;
  occurrence: EventCalendarOccurrence;
}) {
  const { part, view, renderEvent } = shared;
  const renderCopy = React.useCallback(
    () =>
      renderEvent({
        occurrence,
        view,
        variant: "bar",
        isStart: true,
        isEnd: true,
        interactive: false,
        bind: EVENT_CALENDAR_INERT_BIND,
      }),
    [renderEvent, occurrence, view],
  );
  const { bind, interactive } = useEventCalendarEventBind({
    part,
    dayKey: cell.key,
    occurrence,
    granularity: "day",
    layout: "month",
    firstDay: shared.firstDay,
    lastDay: shared.lastDay,
    renderCopy,
  });
  const live = shared.chipsInteractive;

  return (
    <div
      data-slot="event-calendar-month-more-event"
      className="h-(--event-calendar-lane) py-px"
    >
      {renderEvent({
        occurrence,
        view,
        variant: "bar",
        isStart: true,
        isEnd: true,
        interactive: live && interactive,
        bind: live ? bind : EVENT_CALENDAR_INERT_BIND,
      })}
    </div>
  );
}

export { EventCalendarMonth };

export type {
  EventCalendarMonthCellProps,
  EventCalendarMonthMoreProps,
  EventCalendarMonthPressDetails,
  EventCalendarMonthProps,
  EventCalendarMonthWeekdayHeaderProps,
};
