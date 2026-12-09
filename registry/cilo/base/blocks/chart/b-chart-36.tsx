"use client";

import * as React from "react";
import { Area, AreaChart, Brush, CartesianGrid, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Orders per day, Monday Aug 31 to Sunday Sep 27, 2026.
const DATA = [
  { day: "Aug 31", orders: 38 },
  { day: "Sep 1", orders: 41 },
  { day: "Sep 2", orders: 44 },
  { day: "Sep 3", orders: 40 },
  { day: "Sep 4", orders: 52 },
  { day: "Sep 5", orders: 61 },
  { day: "Sep 6", orders: 57 },
  { day: "Sep 7", orders: 39 },
  { day: "Sep 8", orders: 43 },
  { day: "Sep 9", orders: 46 },
  { day: "Sep 10", orders: 42 },
  { day: "Sep 11", orders: 55 },
  { day: "Sep 12", orders: 66 },
  { day: "Sep 13", orders: 60 },
  { day: "Sep 14", orders: 41 },
  { day: "Sep 15", orders: 44 },
  { day: "Sep 16", orders: 45 },
  { day: "Sep 17", orders: 43 },
  { day: "Sep 18", orders: 58 },
  { day: "Sep 19", orders: 64 },
  { day: "Sep 20", orders: 59 },
  { day: "Sep 21", orders: 42 },
  { day: "Sep 22", orders: 47 },
  { day: "Sep 23", orders: 49 },
  { day: "Sep 24", orders: 44 },
  { day: "Sep 25", orders: 61 },
  { day: "Sep 26", orders: 70 },
  { day: "Sep 27", orders: 63 },
];
const ITEMS = DATA.map(({ day }) => ({ value: day, label: day }));

const chartConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

// A range is a pair of day indexes, inclusive at both ends.
type Range = {
  start: number;
  end: number;
};
const ALL: Range = { start: 0, end: DATA.length - 1 };

function same(a: Range, b: Range) {
  return a.start === b.start && a.end === b.end;
}

function describe({ start, end }: Range) {
  const total = DATA.slice(start, end + 1).reduce(
    (sum, row) => sum + row.orders,
    0,
  );

  const days = end - start + 1;

  return `${DATA[start]!.day} – ${DATA[end]!.day} · ${days} ${days === 1 ? "day" : "days"} · ${total} ${total === 1 ? "order" : "orders"}`;
}

// The brush and the two selects edit one draft; Apply commits it, Cancel
// drops only the draft, and Clear returns to the whole period.
function BrushRangeChart() {
  const titleId = React.useId();
  const startId = React.useId();
  const endId = React.useId();
  const [applied, setApplied] = React.useState<Range>(ALL);
  const [draft, setDraft] = React.useState<Range>(ALL);
  const pending = !same(draft, applied);

  // Ends can't cross: each select offers only days on its side of the other.
  const setEnd = (side: keyof Range, day: string | null) => {
    const index = DATA.findIndex((row) => row.day === day);
    if (index >= 0) setDraft((range) => ({ ...range, [side]: index }));
  };

  return (
    <Card role="region" aria-labelledby={titleId} className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Orders per day</CardTitle>
        <CardDescription>
          Aug 31 – Sep 27, 2026; drag the handles or pick the days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-56 w-full"
          >
            <AreaChart
              accessibilityLayer
              data={DATA}
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={28}
                domain={[0, "auto"]}
              />
              <ChartTooltip content={<ChartTooltipContent hideIndicator />} />
              <Area
                dataKey="orders"
                type="monotone"
                stroke="var(--color-orders)"
                fill="var(--color-orders)"
                fillOpacity={0.2}
              />
              <Brush
                dataKey="day"
                height={28}
                startIndex={draft.start}
                endIndex={draft.end}
                stroke="var(--muted-foreground)"
                fill="var(--background)"
                ariaLabel="Draft range of days"
                onChange={({ startIndex, endIndex }) =>
                  setDraft({ start: startIndex, end: endIndex })
                }
              />
            </AreaChart>
          </ChartContainer>
          <div className="flex flex-wrap items-center gap-2">
            <span id={startId} className="text-sm text-muted-foreground">
              From
            </span>
            <Select
              items={ITEMS}
              value={DATA[draft.start]!.day}
              onValueChange={(day) => setEnd("start", day)}
            >
              <SelectTrigger size="sm" aria-labelledby={startId}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {DATA.map((row, index) => (
                    <SelectItem
                      key={row.day}
                      value={row.day}
                      disabled={index > draft.end}
                    >
                      {row.day}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <span id={endId} className="text-sm text-muted-foreground">
              To
            </span>
            <Select
              items={ITEMS}
              value={DATA[draft.end]!.day}
              onValueChange={(day) => setEnd("end", day)}
            >
              <SelectTrigger size="sm" aria-labelledby={endId}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {DATA.map((row, index) => (
                    <SelectItem
                      key={row.day}
                      value={row.day}
                      disabled={index < draft.start}
                    >
                      {row.day}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button
              size="sm"
              disabled={!pending}
              onClick={() => setApplied(draft)}
            >
              Apply
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={!pending}
              onClick={() => setDraft(applied)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={same(applied, ALL) && same(draft, ALL)}
              onClick={() => {
                setApplied(ALL);
                setDraft(ALL);
              }}
            >
              Clear
            </Button>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <p role="status">
              {same(applied, ALL) ? "Whole period: " : "Applied: "}
              {describe(applied)}
            </p>
            {pending && (
              <p className="text-muted-foreground">
                Draft {describe(draft)}, not applied
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { BrushRangeChart };
