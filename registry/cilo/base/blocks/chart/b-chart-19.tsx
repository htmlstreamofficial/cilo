"use client";

import * as React from "react";
import {
  CartesianGrid,
  Label,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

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

const SLO = 99.9;

// Daily availability in percent for two weeks; the dip on the 12th is an incident.
const DATA = [
  { day: "Mar 4", uptime: 99.98 },
  { day: "Mar 5", uptime: 99.97 },
  { day: "Mar 6", uptime: 99.99 },
  { day: "Mar 7", uptime: 99.96 },
  { day: "Mar 8", uptime: 99.98 },
  { day: "Mar 9", uptime: 99.95 },
  { day: "Mar 10", uptime: 99.97 },
  { day: "Mar 11", uptime: 99.94 },
  { day: "Mar 12", uptime: 99.42 },
  { day: "Mar 13", uptime: 99.88 },
  { day: "Mar 14", uptime: 99.97 },
  { day: "Mar 15", uptime: 99.98 },
  { day: "Mar 16", uptime: 99.99 },
  { day: "Mar 17", uptime: 99.98 },
];

const chartConfig = {
  uptime: { label: "Availability", color: "var(--chart-1)" },
} satisfies ChartConfig;

// A focused y domain (from 99%) is stated in the description, and the target and
// the incident are drawn as named references rather than left to memory.
function TargetReferenceChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Availability against SLO</CardTitle>
        <CardDescription id={descriptionId}>
          4 to 17 March 2026, daily availability in percent; the axis starts at
          99%, not zero, to show distance from the {SLO}% target
        </CardDescription>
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
              margin={{ top: 12, left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval="preserveStartEnd"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={48}
                domain={[99, 100]}
                ticks={[99, 99.5, 99.9, 100]}
                tickFormatter={(value: number) => `${value}%`}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => (
                      <div className="flex flex-1 justify-between">
                        <span className="text-muted-foreground">
                          Availability
                        </span>
                        <span className="font-mono font-medium tabular-nums">
                          {Number(value).toFixed(2)}%
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <ReferenceArea
                x1="Mar 12"
                x2="Mar 13"
                fill="var(--destructive)"
                fillOpacity={0.08}
              >
                <Label
                  value="Incident"
                  position="insideTop"
                  fontSize={11}
                  className="fill-destructive"
                />
              </ReferenceArea>
              <ReferenceLine
                y={SLO}
                stroke="var(--foreground)"
                strokeDasharray="4 4"
              >
                <Label
                  value={`SLO ${SLO}%`}
                  position="insideBottomLeft"
                  fontSize={11}
                  className="fill-foreground"
                />
              </ReferenceLine>
              <Line
                type="monotone"
                dataKey="uptime"
                stroke="var(--color-uptime)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Every day met the {SLO}% target except 12 and 13 March (99.42% and
            99.88%), during and just after the incident.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { TargetReferenceChart };
