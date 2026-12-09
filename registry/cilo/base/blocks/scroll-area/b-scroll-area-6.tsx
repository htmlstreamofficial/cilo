"use client";

import * as React from "react";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

// Orders per day, September 1–30, 2026, oldest first.
const DAYS = [
  { date: "2026-09-01", label: "Sep 1", orders: 96 },
  { date: "2026-09-02", label: "Sep 2", orders: 104 },
  { date: "2026-09-03", label: "Sep 3", orders: 88 },
  { date: "2026-09-04", label: "Sep 4", orders: 112 },
  { date: "2026-09-05", label: "Sep 5", orders: 121 },
  { date: "2026-09-06", label: "Sep 6", orders: 98 },
  { date: "2026-09-07", label: "Sep 7", orders: 90 },
  { date: "2026-09-08", label: "Sep 8", orders: 107 },
  { date: "2026-09-09", label: "Sep 9", orders: 115 },
  { date: "2026-09-10", label: "Sep 10", orders: 109 },
  { date: "2026-09-11", label: "Sep 11", orders: 126 },
  { date: "2026-09-12", label: "Sep 12", orders: 131 },
  { date: "2026-09-13", label: "Sep 13", orders: 102 },
  { date: "2026-09-14", label: "Sep 14", orders: 95 },
  { date: "2026-09-15", label: "Sep 15", orders: 118 },
  { date: "2026-09-16", label: "Sep 16", orders: 124 },
  { date: "2026-09-17", label: "Sep 17", orders: 129 },
  { date: "2026-09-18", label: "Sep 18", orders: 111 },
  { date: "2026-09-19", label: "Sep 19", orders: 104 },
  { date: "2026-09-20", label: "Sep 20", orders: 133 },
  { date: "2026-09-21", label: "Sep 21", orders: 138 },
  { date: "2026-09-22", label: "Sep 22", orders: 127 },
  { date: "2026-09-23", label: "Sep 23", orders: 119 },
  { date: "2026-09-24", label: "Sep 24", orders: 141 },
  { date: "2026-09-25", label: "Sep 25", orders: 136 },
  { date: "2026-09-26", label: "Sep 26", orders: 122 },
  { date: "2026-09-27", label: "Sep 27", orders: 130 },
  { date: "2026-09-28", label: "Sep 28", orders: 145 },
  { date: "2026-09-29", label: "Sep 29", orders: 139 },
  { date: "2026-09-30", label: "Sep 30", orders: 142 },
];

const LATEST = DAYS[DAYS.length - 1]!;

// The newest day is at the inline end, so the strip opens there once: scrollLeft
// is the max in LTR and its negative in RTL. Later renders never move the reader.
function LatestEndScrollArea() {
  const listRef = React.useRef<HTMLOListElement>(null);

  React.useLayoutEffect(() => {
    const scroller = listRef.current?.closest<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (!scroller) return;

    const max = scroller.scrollWidth - scroller.clientWidth;
    const rtl = getComputedStyle(scroller).direction === "rtl";
    scroller.scrollLeft = rtl ? -max : max;
  }, []);

  return (
    <figure className="flex w-full max-w-md flex-col gap-3">
      <figcaption className="flex flex-col gap-1 text-sm">
        <span className="font-medium">Orders per day, September 2026</span>
        <span className="text-muted-foreground">
          Opens at the latest day: {LATEST.label}, {LATEST.orders} orders.
        </span>
      </figcaption>
      <ScrollArea className="w-full rounded-md border">
        <ol ref={listRef} className="flex w-max gap-2 p-4">
          {DAYS.map((day) => (
            <li
              key={day.date}
              className="relative flex w-16 flex-col items-center gap-1 rounded-md bg-muted px-2 py-3"
            >
              <time
                dateTime={day.date}
                className="text-xs text-muted-foreground"
              >
                {day.label}
              </time>
              <span className="font-medium tabular-nums">
                {day.orders}
                <span className="sr-only"> orders</span>
              </span>
            </li>
          ))}
        </ol>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </figure>
  );
}

export { LatestEndScrollArea };
