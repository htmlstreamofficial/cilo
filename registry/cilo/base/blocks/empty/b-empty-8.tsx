"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

const ORDERS = [
  { id: "#1612", day: "Sep 4", held: true },
  { id: "#1614", day: "Sep 6", held: true },
  { id: "#1616", day: "Sep 7", held: true },
  { id: "#1617", day: "Sep 8", held: false },
  { id: "#1618", day: "Sep 8", held: false },
];

type Order = (typeof ORDERS)[number];

// Each filter carries its own words, so the copy follows whichever filter emptied the list.
const FILTERS = {
  day: {
    label: "Placed Sep 8",
    phrase: "placed Sep\u00a08",
    drop: "Show every day",
    test: (o: Order) => o.day === "Sep 8",
  },
  held: {
    label: "Held by name",
    phrase: "held by name",
    drop: "Show every hold status",
    test: (o: Order) => o.held,
  },
};
type Filter = keyof typeof FILTERS;

// Names the filter that emptied the list and what exists without it; dropping
// the other removes the button, so focus continues on the orders it revealed.
function FilterCauseEmpty() {
  const [active, setActive] = React.useState<Filter[]>(["day", "held"]);
  const recovered = React.useRef(false);
  const shown = ORDERS.filter((o) => active.every((f) => FILTERS[f].test(o)));
  const cause = active.at(-1);
  const others = active.filter((f) => f !== cause);
  const without = ORDERS.filter((o) => others.every((f) => FILTERS[f].test(o)));
  const causeOnly = cause ? ORDERS.filter(FILTERS[cause].test) : [];

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <p className="text-sm text-muted-foreground">
        Filters: {active.map((f) => FILTERS[f].label).join(" · ") || "none"}
      </p>
      {shown.length ? (
        <ul
          ref={(node) => {
            if (!node || !recovered.current) return;
            recovered.current = false;
            node.focus();
          }}
          tabIndex={-1}
          aria-label={`${shown.length} ${shown.length === 1 ? "order" : "orders"}`}
          className="flex flex-col divide-y rounded-lg border text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {shown.map((o) => (
            <li key={o.id} className="flex gap-3 px-3 py-2">
              <span>{o.id}</span>
              <span className="text-muted-foreground">
                {o.day}
                {o.held && " · held by name"}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>No orders match “{FILTERS[cause!].label}”</EmptyTitle>
            <EmptyDescription>
              None of the {without.length}{" "}
              {without.length === 1 ? "order" : "orders"}{" "}
              {others.map((f) => FILTERS[f].phrase).join(", ")} is{" "}
              {FILTERS[cause!].phrase}. The store holds {causeOnly.length},
              placed {causeOnly[0]?.day} to {causeOnly.at(-1)?.day}.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                recovered.current = true;
                setActive((a) => a.filter((f) => f === cause));
              }}
            >
              {others.map((f) => FILTERS[f].drop).join(", ")}
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}

export { FilterCauseEmpty };
