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

// Each row keeps its full name for the tooltip; the axis shows
// only the initial so twelve ticks fit a narrow card without clipping.
const DATA = [
  { month: "January", short: "J", orders: 210 },
  { month: "February", short: "F", orders: 188 },
  { month: "March", short: "M", orders: 245 },
  { month: "April", short: "A", orders: 262 },
  { month: "May", short: "M", orders: 298 },
  { month: "June", short: "J", orders: 310 },
  { month: "July", short: "J", orders: 287 },
  { month: "August", short: "A", orders: 275 },
  { month: "September", short: "S", orders: 322 },
  { month: "October", short: "O", orders: 341 },
  { month: "November", short: "N", orders: 398 },
  { month: "December", short: "D", orders: 452 },
];

const chartConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Narrow width: abbreviated ticks that never clip, and the full label in the
// tooltip.
function CompactTrendChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card size="sm" className="w-full max-w-64">
      <CardHeader>
        <CardTitle id={titleId}>Orders per month</CardTitle>
        <CardDescription id={descriptionId}>
          2025, orders placed
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig} className="aspect-4/3">
            <BarChart
              accessibilityLayer
              data={DATA}
              margin={{ left: 0, right: 0 }}
            >
              <XAxis
                dataKey="short"
                tickLine={false}
                axisLine={false}
                tickMargin={6}
                interval={0}
                fontSize={10}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelFormatter={(_, payload) =>
                      String(payload?.[0]?.payload?.month ?? "")
                    }
                  />
                }
              />
              <Bar dataKey="orders" fill="var(--color-orders)" radius={2} />
            </BarChart>
          </ChartContainer>
          <figcaption className="text-xs text-muted-foreground">
            Orders climbed through the year and peaked in December.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { CompactTrendChart };
