"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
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

// Funnel stages in process order — the order is part of the data contract and
// is never re-sorted by size.
const DATA = [
  { stage: "Visited", users: 12400 },
  { stage: "Signed up", users: 3180 },
  { stage: "Activated", users: 1920 },
  { stage: "Paid", users: 410 },
];

const chartConfig = {
  users: { label: "Users", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Discrete categories compared by height from a zero baseline, each bar
// labelled with its value so no reading depends on the tooltip.
function CategoryBarChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Onboarding funnel</CardTitle>
        <CardDescription id={descriptionId}>
          Users per stage, last 30 days; stages in process order, bars start at
          zero
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <BarChart
              accessibilityLayer
              data={DATA}
              margin={{ top: 20, left: 4, right: 4 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="stage"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={44}
                tickFormatter={(value: number) => value.toLocaleString("en-US")}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="users" fill="var(--color-users)" radius={4}>
                <LabelList
                  dataKey="users"
                  position="top"
                  offset={8}
                  className="fill-foreground"
                  fontSize={12}
                  formatter={(value) => Number(value).toLocaleString("en-US")}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            One in four visitors signs up; one in eight of those pays.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { CategoryBarChart };
