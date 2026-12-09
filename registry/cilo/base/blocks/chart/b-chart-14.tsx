"use client";

import * as React from "react";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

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

// Written highest first on purpose: the ranking is the relationship shown.
const RANKED = [
  { team: "Platform infrastructure", closed: 148 },
  { team: "Payments", closed: 121 },
  { team: "Growth", closed: 97 },
  { team: "Mobile apps", closed: 84 },
  { team: "Developer experience", closed: 63 },
  { team: "Data platform", closed: 41 },
];

const chartConfig = {
  closed: { label: "Closed tickets", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Horizontal bars for a ranking: long category names read as text on the left,
// the order is by value, and the description says so.
function RankedBarChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Tickets closed by team</CardTitle>
        <CardDescription id={descriptionId}>
          Last 30 days, ranked highest first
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
              data={RANKED}
              layout="vertical"
              margin={{ left: 4, right: 40 }}
            >
              <XAxis type="number" dataKey="closed" hide />
              <YAxis
                type="category"
                dataKey="team"
                tickLine={false}
                axisLine={false}
                width={150}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="closed" fill="var(--color-closed)" radius={4}>
                <LabelList
                  dataKey="closed"
                  position="right"
                  offset={8}
                  className="fill-foreground"
                  fontSize={12}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Platform infrastructure closed more than three times as many tickets
            as Data platform.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { RankedBarChart };
