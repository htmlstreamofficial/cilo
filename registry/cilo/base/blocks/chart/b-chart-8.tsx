"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

// Thousands of unique users per month; the x axis is ordered time, so a line.
const DATA = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 205, mobile: 96 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 251, mobile: 104 },
  { month: "May", desktop: 284, mobile: 132 },
  { month: "Jun", desktop: 305, mobile: 140 },
];

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

// The region names what is measured, over what interval, in what unit, and how
// fresh it is; the caption states the relationship the plot is there to show.
function TrendLineChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Monthly active users</CardTitle>
        <CardDescription id={descriptionId}>
          January to June 2026, thousands of unique users per month, UTC.
          Updated 09:40 UTC.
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
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={36}
                tickFormatter={(value: number) => `${value}k`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                type="monotone"
                dataKey="desktop"
                stroke="var(--color-desktop)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="mobile"
                stroke="var(--color-mobile)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Desktop grew every month, from 186k to 305k; mobile stayed between
            80k and 140k.
          </figcaption>
        </figure>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
          Tab to the plot, then the left and right arrow keys read each month.
        </p>
      </CardFooter>
    </Card>
  );
}

export { TrendLineChart };
