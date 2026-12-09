"use client";

import * as React from "react";
import { Bar, BarChart, XAxis } from "recharts";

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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Orders per day for four weeks, Monday Aug 31 to Sunday Sep 27.
const DAILY = [
  { key: "Aug 31", orders: 38 },
  { key: "Sep 1", orders: 41 },
  { key: "Sep 2", orders: 44 },
  { key: "Sep 3", orders: 40 },
  { key: "Sep 4", orders: 52 },
  { key: "Sep 5", orders: 61 },
  { key: "Sep 6", orders: 57 },
  { key: "Sep 7", orders: 39 },
  { key: "Sep 8", orders: 43 },
  { key: "Sep 9", orders: 46 },
  { key: "Sep 10", orders: 42 },
  { key: "Sep 11", orders: 55 },
  { key: "Sep 12", orders: 66 },
  { key: "Sep 13", orders: 60 },
  { key: "Sep 14", orders: 41 },
  { key: "Sep 15", orders: 44 },
  { key: "Sep 16", orders: 45 },
  { key: "Sep 17", orders: 43 },
  { key: "Sep 18", orders: 58 },
  { key: "Sep 19", orders: 64 },
  { key: "Sep 20", orders: 59 },
  { key: "Sep 21", orders: 42 },
  { key: "Sep 22", orders: 47 },
  { key: "Sep 23", orders: 49 },
  { key: "Sep 24", orders: 44 },
  { key: "Sep 25", orders: 61 },
  { key: "Sep 26", orders: 70 },
  { key: "Sep 27", orders: 63 },
];
const WEEKS = ["Wk of Aug 31", "Wk of Sep 7", "Wk of Sep 14", "Wk of Sep 21"];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function mean(days: { orders: number }[]) {
  const average = days.reduce((sum, d) => sum + d.orders, 0) / days.length;

  return Math.round(average * 10) / 10;
}

// A week and a weekday hold several days, so they are compared per day: a
// total would favour whichever group happens to hold more days.
const GRAINS = {
  day: {
    label: "Day",
    unit: "Orders",
    series: "Orders",
    rows: DAILY,
  },
  week: {
    label: "Week",
    unit: "Orders a day, by week",
    series: "Orders a day",
    rows: WEEKS.map((key, w) => ({
      key,
      orders: mean(DAILY.slice(w * 7, w * 7 + 7)),
    })),
  },
  weekday: {
    label: "Weekday",
    unit: "Orders a day, by weekday",
    series: "Orders a day",
    rows: WEEKDAYS.map((key, d) => ({
      key,
      orders: mean(DAILY.filter((_, i) => i % 7 === d)),
    })),
  },
} as const;
type Grain = keyof typeof GRAINS;

// The tooltip names the series the bars show at this grain.
function configFor(series: string) {
  return {
    orders: { label: series, color: "var(--chart-1)" },
  } satisfies ChartConfig;
}

function RegroupingGrainChart() {
  const [grain, setGrain] = React.useState<Grain>("day");
  const { unit, series, rows } = GRAINS[grain];

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{unit}</CardTitle>
        <CardDescription>Aug 31 – Sep 27, 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ToggleGroup
            variant="outline"
            size="sm"
            value={[grain]}
            onValueChange={(value) => value[0] && setGrain(value[0] as Grain)}
            aria-label="Group by"
          >
            {Object.entries(GRAINS).map(([value, { label }]) => (
              <ToggleGroupItem key={value} value={value}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <ChartContainer config={configFor(series)} className="h-48 w-full">
            <BarChart accessibilityLayer data={rows}>
              <XAxis
                dataKey="key"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval="preserveStartEnd"
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideIndicator />}
              />
              <Bar dataKey="orders" fill="var(--color-orders)" radius={3} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export { RegroupingGrainChart };
