"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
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

// Daily requests in thousands per client.
const DATA = [
  { day: "Mon", web: 120, ios: 64, android: 58 },
  { day: "Tue", web: 132, ios: 70, android: 61 },
  { day: "Wed", web: 141, ios: 75, android: 66 },
  { day: "Thu", web: 128, ios: 71, android: 63 },
  { day: "Fri", web: 150, ios: 80, android: 72 },
  { day: "Sat", web: 96, ios: 88, android: 79 },
  { day: "Sun", web: 90, ios: 91, android: 84 },
];

const chartConfig = {
  web: { label: "Web", color: "var(--chart-1)" },
  ios: { label: "iOS", color: "var(--chart-2)" },
  android: { label: "Android", color: "var(--chart-3)" },
} satisfies ChartConfig;

type SeriesKey = keyof typeof chartConfig;
const SERIES = Object.keys(chartConfig) as SeriesKey[];

// A legend toggle changes visibility only — the data and the query stay; the
// last visible series cannot be hidden, and the total says which series it sums.
function LegendToggleChart() {
  const titleId = React.useId();
  const [hidden, setHidden] = React.useState<SeriesKey[]>([]);
  const [notice, setNotice] = React.useState<string | null>(null);

  const visible = SERIES.filter((key) => !hidden.includes(key));
  const visibleTotal = DATA.reduce(
    (sum, row) => sum + visible.reduce((acc, key) => acc + row[key], 0),
    0,
  );
  const visibleLabels = visible.map((key) => chartConfig[key].label).join(", ");

  function toggle(series: SeriesKey) {
    if (!hidden.includes(series) && visible.length === 1) {
      setNotice(`${chartConfig[series].label} is the last visible series.`);
      return;
    }
    setNotice(null);
    setHidden((current) =>
      current.includes(series)
        ? current.filter((item) => item !== series)
        : [...current, series],
    );
  }

  return (
    <Card role="region" aria-labelledby={titleId} className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Requests by client</CardTitle>
        <CardDescription>
          Last 7 days, thousands of requests per day
        </CardDescription>
        <CardAction>
          <span className="text-sm text-muted-foreground tabular-nums">
            Visible total {visibleTotal.toLocaleString("en-US")}k
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <ChartContainer config={chartConfig}>
            <LineChart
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
              />
              <YAxis tickLine={false} axisLine={false} width={36} />
              <ChartTooltip content={<ChartTooltipContent />} />
              {SERIES.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  hide={hidden.includes(key)}
                  stroke={`var(--color-${key})`}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ChartContainer>
          {/* A toggle is a pressed button: the swatch hollows out and the label
            strikes through when hidden, so the state never rides on color alone. */}
          <div className="flex flex-wrap items-center justify-center gap-1">
            {SERIES.map((key) => {
              const shown = !hidden.includes(key);

              return (
                <Button
                  key={key}
                  variant="ghost"
                  size="sm"
                  aria-pressed={shown}
                  onClick={() => toggle(key)}
                >
                  <span
                    aria-hidden
                    data-shown={shown || undefined}
                    className="size-2 shrink-0 rounded-xs border border-(--color-swatch) data-shown:bg-(--color-swatch)"
                    style={
                      {
                        "--color-swatch": chartConfig[key].color,
                      } as React.CSSProperties
                    }
                  />
                  <span
                    className={cn(
                      !shown && "text-muted-foreground line-through",
                    )}
                  >
                    {chartConfig[key].label}
                  </span>
                </Button>
              );
            })}
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            {notice ?? `Showing ${visibleLabels}.`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export { LegendToggleChart };
