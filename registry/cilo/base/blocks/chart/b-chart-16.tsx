"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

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

// Sensor readings per week: week 3 is missing (null), week 5 is a real zero.
const DATA: { week: string; alerts: number | null }[] = [
  { week: "W1", alerts: 42 },
  { week: "W2", alerts: 38 },
  { week: "W3", alerts: null },
  { week: "W4", alerts: 51 },
  { week: "W5", alerts: 0 },
  { week: "W6", alerts: 29 },
];

const REPORTED = DATA.filter(
  (row): row is { week: string; alerts: number } => row.alerts !== null,
);
const AVERAGE = Math.round(
  REPORTED.reduce((sum, row) => sum + row.alerts, 0) / REPORTED.length,
);

const chartConfig = {
  alerts: { label: "Alerts", color: "var(--chart-1)" },
} satisfies ChartConfig;

// A missing observation is a gap, reads as Unavailable, and stays out of the
// average; a genuine zero is drawn at zero and counted. The caption says both.
function MissingValueChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Alerts per week</CardTitle>
        <CardDescription id={descriptionId}>
          Last 6 weeks, alerts fired per week
        </CardDescription>
        <CardAction>
          <span className="text-sm text-muted-foreground">
            {REPORTED.length} of {DATA.length}{" "}
            {DATA.length === 1 ? "week" : "weeks"} reported
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={DATA}
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={32}
                domain={[0, "auto"]}
              />
              <ChartTooltip
                filterNull={false}
                content={
                  <ChartTooltipContent
                    formatter={(value) => (
                      <div className="flex flex-1 items-center justify-between gap-4 leading-none">
                        <span className="text-muted-foreground">
                          {chartConfig.alerts.label}
                        </span>
                        {value == null ? (
                          <span className="text-muted-foreground italic">
                            Unavailable
                          </span>
                        ) : (
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {value.toLocaleString("en-US")}
                          </span>
                        )}
                      </div>
                    )}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey="alerts"
                connectNulls={false}
                stroke="var(--color-alerts)"
                strokeWidth={2}
              />
            </LineChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Week 3 is unavailable (collector offline) and is left out of the
            average; week 5 had zero alerts and counts. Average of the{" "}
            {REPORTED.length} reported weeks: {AVERAGE}.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { MissingValueChart };
