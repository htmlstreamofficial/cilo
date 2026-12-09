"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// New signups per month by plan; the three plans are exclusive, so stacking
// them gives the month's total as the top edge.
const DATA = [
  { month: "Jan", free: 420, pro: 96, team: 22 },
  { month: "Feb", free: 460, pro: 110, team: 25 },
  { month: "Mar", free: 505, pro: 128, team: 31 },
  { month: "Apr", free: 490, pro: 141, team: 38 },
  { month: "May", free: 530, pro: 160, team: 44 },
  { month: "Jun", free: 552, pro: 178, team: 52 },
];

const chartConfig = {
  free: { label: "Free", color: "var(--chart-1)" },
  pro: { label: "Pro", color: "var(--chart-2)" },
  team: { label: "Team", color: "var(--chart-3)" },
} satisfies ChartConfig;

// Composition over time: the caption says what the top edge means and which
// series the total includes, so stacking never reads as three overlapping lines.
function StackedAreaChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>New signups by plan</CardTitle>
        <CardDescription id={descriptionId}>
          January to June 2026, signups per month, stacked: the top edge is the
          month&apos;s total across all three plans
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={DATA}
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                type="monotone"
                dataKey="free"
                stackId="signups"
                stroke="var(--color-free)"
                fill="var(--color-free)"
                fillOpacity={0.4}
              />
              <Area
                type="monotone"
                dataKey="pro"
                stackId="signups"
                stroke="var(--color-pro)"
                fill="var(--color-pro)"
                fillOpacity={0.4}
              />
              <Area
                type="monotone"
                dataKey="team"
                stackId="signups"
                stroke="var(--color-team)"
                fill="var(--color-team)"
                fillOpacity={0.4}
              />
            </AreaChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Total signups rose from 538 to 782 a month; paid plans grew from 22%
            to 29% of the total.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { StackedAreaChart };
