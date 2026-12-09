"use client";

import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Kind = "payment" | "refund" | "dispute";
type Filter = "all" | Kind;

const FILTERS: { value: Filter; label: string; scope: string }[] = [
  { value: "all", label: "All", scope: "All payments" },
  { value: "refund", label: "Refunds", scope: "Refunds" },
  { value: "dispute", label: "Disputes", scope: "Disputes" },
];

const PAYMENTS: { id: string; date: string; kind: Kind; amount: string }[] = [
  { id: "#1630", date: "Oct 30", kind: "payment", amount: "$42.00" },
  { id: "#1629", date: "Oct 29", kind: "payment", amount: "$18.00" },
  { id: "#1628", date: "Oct 28", kind: "refund", amount: "$120.00" },
  { id: "#1627", date: "Oct 27", kind: "payment", amount: "$64.50" },
  { id: "#1626", date: "Oct 26", kind: "dispute", amount: "$9.99" },
  { id: "#1625", date: "Oct 25", kind: "payment", amount: "$230.00" },
  { id: "#1624", date: "Oct 24", kind: "payment", amount: "$42.00" },
  { id: "#1623", date: "Oct 23", kind: "refund", amount: "$18.00" },
  { id: "#1622", date: "Oct 22", kind: "payment", amount: "$120.00" },
  { id: "#1621", date: "Oct 21", kind: "dispute", amount: "$64.50" },
  { id: "#1620", date: "Oct 20", kind: "payment", amount: "$9.99" },
  { id: "#1619", date: "Oct 19", kind: "payment", amount: "$230.00" },
  { id: "#1618", date: "Oct 18", kind: "refund", amount: "$42.00" },
  { id: "#1617", date: "Oct 17", kind: "payment", amount: "$18.00" },
  { id: "#1616", date: "Oct 16", kind: "dispute", amount: "$120.00" },
  { id: "#1615", date: "Oct 15", kind: "payment", amount: "$64.50" },
  { id: "#1614", date: "Oct 14", kind: "payment", amount: "$9.99" },
  { id: "#1613", date: "Oct 13", kind: "refund", amount: "$230.00" },
  { id: "#1612", date: "Oct 12", kind: "payment", amount: "$42.00" },
  { id: "#1611", date: "Oct 11", kind: "dispute", amount: "$18.00" },
  { id: "#1610", date: "Oct 10", kind: "payment", amount: "$120.00" },
  { id: "#1609", date: "Oct 9", kind: "refund", amount: "$64.50" },
  { id: "#1608", date: "Oct 8", kind: "payment", amount: "$9.99" },
  { id: "#1607", date: "Oct 7", kind: "payment", amount: "$230.00" },
  { id: "#1606", date: "Oct 6", kind: "refund", amount: "$42.00" },
  { id: "#1605", date: "Oct 5", kind: "payment", amount: "$18.00" },
  { id: "#1604", date: "Oct 4", kind: "payment", amount: "$120.00" },
  { id: "#1603", date: "Oct 3", kind: "refund", amount: "$64.50" },
  { id: "#1602", date: "Oct 2", kind: "payment", amount: "$9.99" },
  { id: "#1601", date: "Oct 1", kind: "payment", amount: "$230.00" },
];

// Another filter is another result set, so the list starts again at its first row instead
// of an offset left from the old one; focus stays on the filter that changed it.
function FilterScopeScrollArea() {
  const id = React.useId();
  const listRef = React.useRef<HTMLUListElement>(null);
  const [filter, setFilter] = React.useState<Filter>("all");

  const rows = PAYMENTS.filter((p) => filter === "all" || p.kind === filter);
  const scope = FILTERS.find((f) => f.value === filter)!.scope;

  React.useLayoutEffect(() => {
    const viewport = listRef.current?.closest<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (viewport) viewport.scrollTop = 0;
  }, [filter]);

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="flex w-full max-w-sm flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={`${id}-heading`} className="text-sm font-medium">
          Payments
        </h3>
        <ToggleGroup
          variant="outline"
          size="sm"
          aria-label="Show"
          value={[filter]}
          onValueChange={(value) => {
            const next = value[0] as Filter | undefined;
            if (next) setFilter(next);
          }}
        >
          {FILTERS.map((f) => (
            <ToggleGroupItem key={f.value} value={f.value}>
              {f.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {scope} · {rows.length}, newest first
      </p>
      <ScrollArea className="h-56 rounded-md border">
        <ul ref={listRef} className="flex flex-col px-4 py-1 text-sm">
          {rows.map((row) => (
            <li key={row.id} className="flex justify-between gap-3 py-1.5">
              <span>
                <span className="text-muted-foreground">{row.date} · </span>
                Order {row.id}
                {row.kind !== "payment" && (
                  <span className="text-muted-foreground"> · {row.kind}</span>
                )}
              </span>
              <span className="tabular-nums">{row.amount}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </section>
  );
}

export { FilterScopeScrollArea };
