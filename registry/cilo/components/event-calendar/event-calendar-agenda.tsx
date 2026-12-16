"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import {
  EVENT_CALENDAR_INERT_BIND,
  EventCalendarEvent,
  EventCalendarEventTitle,
  eventStopId,
  useEventCalendarNow,
  useEventCalendarPart,
  useEventCalendarRoving,
  type EventCalendarEventBind,
  type EventCalendarEventRenderProps,
  type EventCalendarOccurrence,
  type EventCalendarPartSeam,
  type EventCalendarView,
} from "@/components/cilo/event-calendar/event-calendar";

// Public types

interface EventCalendarAgendaDayHeaderProps {
  day: Date;
  to?: Date;
  isToday: boolean;
  isOff: boolean | string;
  defaultContent: React.ReactNode;
}

interface EventCalendarAgendaEmptyProps {
  day: Date | null;
  to?: Date;
}

type EventCalendarAgendaProps<TData = unknown> = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  layout?: "list" | "columns";
  heads?: "above" | "beside";
  showEmptyDays?: boolean | "merged";
  renderEmpty?: (props: EventCalendarAgendaEmptyProps) => React.ReactNode;
  renderDayHeader?: (
    props: EventCalendarAgendaDayHeaderProps,
  ) => React.ReactNode;
  nowIndicator?: boolean;
  renderEvent?: (
    props: EventCalendarEventRenderProps<TData>,
  ) => React.ReactNode;
};

// Internal model

type Settings = EventCalendarPartSeam["settings"];
type Controller = EventCalendarPartSeam["controller"];
type RenderEvent = (props: EventCalendarEventRenderProps) => React.ReactNode;
type Form = "list" | "beside" | "columns";

interface Item {
  occurrence: EventCalendarOccurrence;
  span: string;
  stop: string | null;
}

// A day, or with showEmptyDays="merged" a run of empty days from key to last.
interface AgendaDay {
  key: number;
  last: number;
  day: Date;
  isToday: boolean;
  isOff: boolean | string;
  items: Item[];
}

// Day names and dates for the heads, one formatter per locale, zone and form.
const FORMATS = new Map<string, Intl.DateTimeFormat>();

function formatDay(
  day: Date,
  settings: Settings,
  options: Intl.DateTimeFormatOptions,
) {
  const key = `${settings.ctx.locale.code}\u0001${settings.timeZone}\u0001${JSON.stringify(options)}`;
  let format = FORMATS.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat(settings.ctx.locale.code, {
      ...options,
      timeZone: settings.timeZone,
    });
    FORMATS.set(key, format);
  }

  return format.format(day);
}

const SHORT_DAY: Intl.DateTimeFormatOptions = {
  weekday: "short",
  month: "short",
  day: "numeric",
};

// What the time column says: the hours, "All day", or the days a multi-day event spans.
function spanText(
  occurrence: EventCalendarOccurrence,
  seam: EventCalendarPartSeam,
) {
  const { settings, index, dates } = seam;
  const first = index.firstDay(occurrence);
  const last = index.lastDay(occurrence);
  if (!occurrence.allDay)
    return settings.formatters.timeRange(
      occurrence.start,
      occurrence.end,
      settings.ctx,
    );
  if (first === last) return settings.labels.allDay;

  return `${settings.formatters.dayHeader(dates.dayStart(first), settings.ctx)} – ${settings.formatters.dayHeader(dates.dayStart(last), settings.ctx)}`;
}

function compareItems(a: EventCalendarOccurrence, b: EventCalendarOccurrence) {
  return (
    Number(b.allDay) - Number(a.allDay) ||
    +a.start - +b.start ||
    +b.end - +a.end ||
    (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)
  );
}

// Consecutive empty days with the same closing become one run; today stays its own.
function mergeEmptyDays(days: AgendaDay[]) {
  const merged: AgendaDay[] = [];
  for (const day of days) {
    const run = merged[merged.length - 1];
    const joins =
      run !== undefined &&
      run.items.length === 0 &&
      day.items.length === 0 &&
      !run.isToday &&
      !day.isToday &&
      run.isOff === day.isOff &&
      run.last + 1 === day.key;
    if (joins) merged[merged.length - 1] = { ...run, last: day.key };
    else merged.push(day);
  }

  return merged;
}

const timeVariants = cva(
  "shrink-0 truncate text-muted-foreground tabular-nums",
  {
    variants: {
      form: { list: "w-28", beside: "", columns: "w-28" },
    },
  },
);

// The row shows its time before its title, so its name starts with that time (WCAG 2.5.3).
function rowLabel(
  occurrence: EventCalendarOccurrence,
  span: string,
  settings: Settings,
) {
  const label = settings.formatters.eventLabel(occurrence, settings.ctx, {
    time: span,
  });

  return label.startsWith(span) ? label : `${span}, ${label}`;
}

function defaultRow(
  props: EventCalendarEventRenderProps,
  span: string,
  form: Form,
  settings: Settings,
) {
  return (
    <EventCalendarEvent
      {...props}
      aria-label={
        props.interactive
          ? rowLabel(props.occurrence, span, settings)
          : undefined
      }
    >
      <span
        data-slot="event-calendar-agenda-time"
        className={timeVariants({ form })}
      >
        {span}
      </span>{" "}
      <span
        aria-hidden
        data-slot="event-calendar-agenda-dot"
        className="size-2 shrink-0 rounded-full bg-(--event-color)"
      />
      <EventCalendarEventTitle>
        {props.occurrence.event.title}
      </EventCalendarEventTitle>
    </EventCalendarEvent>
  );
}

const agendaVariants = cva(
  "@container/event-calendar-agenda min-h-0 min-w-0 overflow-auto",
  {
    variants: {
      layout: {
        list: "flex h-full flex-col",
        columns:
          "grid h-full auto-rows-fr grid-cols-(--event-calendar-agenda-cols)",
      },
    },
  },
);

const dayVariants = cva("flex min-w-0", {
  variants: {
    form: {
      list: "flex-col",
      beside:
        "gap-x-3 border-b border-(--event-calendar-agenda-rule) px-5 py-2.5 last:border-b-0",
      columns:
        "min-h-52 flex-col gap-y-2 border-s border-(--event-calendar-agenda-rule) p-2.5 first:border-s-0 data-off:bg-(--event-calendar-off)/(--event-calendar-off-strength)",
    },
  },
});

const headVariants = cva("", {
  variants: {
    form: {
      list: "sticky top-0 z-10 bg-(--event-calendar-surface)",
      beside:
        "flex w-24 shrink-0 flex-col pt-0.5 text-sm data-today:text-primary",
      columns: "flex flex-col gap-0.5 text-xs data-today:text-primary",
    },
  },
});

// The agenda: the range's days in order, each a group of its events, a multi-day event once.
function EventCalendarAgenda<TData = unknown>({
  layout = "list",
  heads = "above",
  showEmptyDays = false,
  renderEmpty,
  renderDayHeader,
  nowIndicator = true,
  renderEvent: renderEventProp,
  render,
  className,
  style,
  ...props
}: EventCalendarAgendaProps<TData>) {
  const seam = useEventCalendarPart("EventCalendarAgenda");
  const { settings, dates, index, navigation, visibleKeys, todayKey } = seam;
  const { controller } = seam;
  const part = React.useId();
  const view: EventCalendarView = navigation.view;
  const interactive = settings.can.click;
  const form: Form =
    layout === "columns" ? "columns" : heads === "beside" ? "beside" : "list";

  const model = React.useMemo(() => {
    const seen = new Set<string>();
    const days: AgendaDay[] = visibleKeys.map((key) => {
      const own = index
        .onDay(key)
        .filter((occurrence) => !seen.has(occurrence.key));
      for (const occurrence of own) seen.add(occurrence.key);

      return {
        key,
        last: key,
        day: dates.dayStart(key),
        isToday: key === todayKey,
        isOff: settings.isOff(key),
        items: [...own].sort(compareItems).map((occurrence) => ({
          occurrence,
          span: spanText(occurrence, seam),
          stop: interactive ? eventStopId(occurrence.key) : null,
        })),
      };
    });
    const groups = days.map((day) =>
      day.items.flatMap((item) => (item.stop ? [item.stop] : [])),
    );

    return { days, groups, stops: groups.flat() };
  }, [visibleKeys, index, dates, todayKey, settings, interactive, seam]);
  const { days, groups, stops } = model;
  let shown = days;
  if (!showEmptyDays) shown = days.filter((day) => day.items.length > 0);
  else if (showEmptyDays === "merged" && layout === "list")
    shown = mergeEmptyDays(days);

  let initial: string | null = null;
  if (settings.selectedEventId != null) {
    const id = eventStopId(settings.selectedEventId);
    if (stops.includes(id)) initial = id;
  }

  const roving = useEventCalendarRoving(part, {
    stops,
    initial,
    move: (from, event, rtl) => {
      const at = stops.indexOf(from);
      if (at === -1) return undefined;
      switch (event.key) {
        case "ArrowDown":
          return stops[at + 1] ?? null;
        case "ArrowUp":
          return stops[at - 1] ?? null;
        case "Home":
          return stops[0]!;
        case "End":
          return stops[stops.length - 1]!;
        case "ArrowLeft":
        case "ArrowRight": {
          if (layout !== "columns") return undefined;
          const step =
            event.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1;
          const day = groups.findIndex((group) => group.includes(from));
          const row = groups[day]!.indexOf(from);
          for (
            let next = day + step;
            next >= 0 && next < groups.length;
            next += step
          ) {
            const group = groups[next]!;
            if (group.length) return group[Math.min(row, group.length - 1)]!;
          }

          return null;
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

  const renderEvent = renderEventProp as RenderEvent | undefined;
  const shared: Shared = {
    settings,
    controller,
    view,
    form,
    renderEvent,
    // A double click's second press and a press ending a drag do not count.
    bindFor: (item) =>
      item.stop
        ? {
            props: {
              ...roving.stopProps(item.stop),
              onClick: (event: React.MouseEvent<HTMLElement>) => {
                if (controller.session || event.detail > 1) return;
                if (Date.now() - controller.endedAt < 250) return;
                controller.latest.onEventClick?.(item.occurrence, {
                  event,
                  anchor: event.currentTarget,
                });
              },
            },
          }
        : EVENT_CALENDAR_INERT_BIND,
    renderDayHeader,
    renderEmpty,
    nowIndicator,
    merged: showEmptyDays === "merged" && layout === "list",
  };

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "event-calendar-agenda",
        "data-layout": layout,
        "data-heads": layout === "list" ? heads : undefined,
        className: cn(agendaVariants({ layout }), className),
        style: {
          ...style,
          "--event-calendar-agenda-cols": `repeat(${Math.max(1, shown.length)}, minmax(0, 1fr))`,
        } as React.CSSProperties,
        children: shown.length ? (
          shown.map((day) => (
            <AgendaDayGroup key={day.key} shared={shared} day={day} />
          ))
        ) : (
          <p
            data-slot="event-calendar-agenda-empty"
            className="px-4 py-6 text-center text-sm text-muted-foreground"
          >
            {renderEmpty
              ? renderEmpty({ day: null })
              : settings.labels.noEvents}
          </p>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// Shared by every day of one agenda.
interface Shared {
  settings: Settings;
  controller: Controller;
  view: EventCalendarView;
  form: Form;
  renderEvent: RenderEvent | undefined;
  bindFor: (item: Item) => EventCalendarEventBind;
  renderDayHeader?: (
    props: EventCalendarAgendaDayHeaderProps,
  ) => React.ReactNode;
  renderEmpty?: (props: EventCalendarAgendaEmptyProps) => React.ReactNode;
  nowIndicator: boolean;
  merged: boolean;
}

const rowVariants = cva("min-w-0", {
  variants: {
    form: {
      list: "px-4 py-1 text-sm",
      beside: "text-sm",
      columns: "text-xs",
    },
  },
});

const listVariants = cva("flex flex-col", {
  variants: {
    form: {
      list: "py-1",
      beside: "min-w-0 flex-1 gap-y-1.5",
      columns: "gap-(--event-calendar-agenda-gap)",
    },
  },
});

const emptyVariants = cva("text-muted-foreground", {
  variants: {
    form: {
      list: "px-4 py-2.5 text-sm",
      beside: "min-w-0 flex-1 pt-0.5 text-sm",
      columns: "text-xs",
    },
  },
});

// The rule is borders, so forced colours keep it; its words come from labels.now.
const nowVariants = cva(
  "flex items-center gap-1.5 text-xs font-semibold text-(--event-calendar-now-color) tabular-nums",
  {
    variants: {
      form: { list: "mx-4 my-1", beside: "my-0.5", columns: "my-0.5" },
    },
  },
);

function NowRule({ shared, now }: { shared: Shared; now: number }) {
  const { settings, form } = shared;
  const words = settings.labels.now({
    time: settings.formatters.time(new Date(now), settings.ctx),
    part: "agenda",
  });

  return (
    <li
      aria-hidden
      data-slot="event-calendar-agenda-now"
      style={
        {
          "--event-calendar-agenda-dot":
            "calc(var(--event-calendar-now-dot) / 2)",
        } as React.CSSProperties
      }
      className={nowVariants({ form })}
    >
      <span className="size-0 shrink-0 rounded-full border-(length:--event-calendar-agenda-dot) border-(--event-calendar-now-color)" />
      {words ? <span className="shrink-0">{words}</span> : null}
      <span className="min-w-0 flex-1 border-t-(length:--event-calendar-now) border-(--event-calendar-now-color)" />
    </li>
  );
}

function AgendaDayGroup({ shared, day }: { shared: Shared; day: AgendaDay }) {
  const { settings, form, view } = shared;
  const { formatters, labels, ctx } = settings;
  const labelId = React.useId();
  const now = useEventCalendarNow((date) =>
    date !== null && day.isToday && shared.nowIndicator ? +date : null,
  );
  const to =
    day.last === day.key ? undefined : settings.dates.dayStart(day.last);
  const weekday = formatters.weekday(day.day, { narrow: false }, ctx);
  const reason = typeof day.isOff === "string" ? day.isOff : null;
  const closed = day.isOff
    ? labels.offDay({ reason: reason ?? undefined })
    : "";
  const range = to
    ? `${formatDay(day.day, settings, SHORT_DAY)} – ${formatDay(to, settings, SHORT_DAY)}`
    : formatDay(day.day, settings, SHORT_DAY);
  const name = [
    to
      ? `${formatters.dayLabel(day.day, ctx)} – ${formatters.dayLabel(to, ctx)}`
      : formatters.dayLabel(day.day, ctx),
    closed,
  ]
    .filter(Boolean)
    .join(", ");
  const words =
    day.items.length > 0
      ? null
      : shared.renderEmpty
        ? shared.renderEmpty({ day: day.day, to })
        : labels.noEvents;
  const group = {
    role: "group",
    "aria-labelledby": labelId,
    "aria-current": day.isToday ? ("date" as const) : undefined,
    "data-slot": "event-calendar-agenda-day",
    "data-today": day.isToday || undefined,
    "data-off": day.isOff ? true : undefined,
    "data-run": to ? true : undefined,
  };
  const nameNode = (
    <span id={labelId} className="sr-only">
      {name}
    </span>
  );

  // With merged empty days the list draws each empty day or run as one line.
  if (form === "list" && shared.merged && day.items.length === 0) {
    return (
      <div className={dayVariants({ form })} {...group}>
        {nameNode}
        <p
          data-slot="event-calendar-agenda-empty"
          className={emptyVariants({ form })}
        >
          <span
            aria-hidden
          >{`${range}${reason ? ` · ${reason}` : ""} · `}</span>
          {words}
        </p>
      </div>
    );
  }

  let defaultHead: React.ReactNode;
  if (form === "list")
    defaultHead = (
      <div className="flex items-center justify-between gap-2 border-b border-(--event-calendar-agenda-rule) bg-muted/60 px-4 py-2 text-sm">
        <span className="font-medium">{weekday}</span>
        <span className="truncate text-muted-foreground">
          {reason ? `${reason} · ` : null}
          {formatDay(day.day, settings, { month: "long", day: "numeric" })}
        </span>
      </div>
    );
  else if (form === "beside")
    defaultHead = (
      <>
        <span className="font-medium">
          {to ? range : formatters.dayHeader(day.day, ctx)}
        </span>
        {reason ? (
          <span className="truncate text-xs text-muted-foreground">
            {reason}
          </span>
        ) : null}
      </>
    );
  else
    defaultHead = (
      <>
        <span className="font-medium">{weekday}</span>
        <span className="text-base font-medium tabular-nums">
          {settings.dates.fields(day.key).day}
        </span>
      </>
    );
  const nowAt =
    now !== null
      ? (() => {
          const next = day.items.findIndex(
            (item) => !item.occurrence.allDay && +item.occurrence.start >= now,
          );

          return next === -1 ? day.items.length : next;
        })()
      : -1;
  const rows: React.ReactNode[] = day.items.map((item) => {
    const bind = shared.bindFor(item);
    const props: EventCalendarEventRenderProps = {
      occurrence: item.occurrence,
      view,
      variant: "row",
      interactive: bind !== EVENT_CALENDAR_INERT_BIND,
      bind,
    };

    return (
      <li
        key={item.occurrence.key}
        data-slot="event-calendar-agenda-event"
        className={rowVariants({ form })}
      >
        {shared.renderEvent
          ? shared.renderEvent(props)
          : defaultRow(props, item.span, form, shared.settings)}
      </li>
    );
  });
  if (now !== null)
    rows.splice(nowAt, 0, <NowRule key="now" shared={shared} now={now} />);

  return (
    <div className={dayVariants({ form })} {...group}>
      <div
        data-slot="event-calendar-agenda-day-header"
        data-today={day.isToday || undefined}
        className={headVariants({ form })}
      >
        {nameNode}
        <div aria-hidden className="contents">
          {shared.renderDayHeader
            ? shared.renderDayHeader({
                day: day.day,
                to,
                isToday: day.isToday,
                isOff: day.isOff,
                defaultContent: defaultHead,
              })
            : defaultHead}
        </div>
      </div>
      {day.items.length ? (
        <ul
          role="list"
          data-slot="event-calendar-agenda-events"
          className={listVariants({ form })}
        >
          {rows}
        </ul>
      ) : (
        <p
          data-slot="event-calendar-agenda-empty"
          className={emptyVariants({ form })}
        >
          {words}
        </p>
      )}
    </div>
  );
}

export { EventCalendarAgenda };

export type {
  EventCalendarAgendaDayHeaderProps,
  EventCalendarAgendaEmptyProps,
  EventCalendarAgendaProps,
};
