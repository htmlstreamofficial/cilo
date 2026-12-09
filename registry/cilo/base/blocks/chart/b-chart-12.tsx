"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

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

// Requests per 100 ms bin of response time; the last bin is open-ended.
const BIN_WIDTH_MS = 100;
const DATA = [
  { bin: "0–100", requests: 412 },
  { bin: "100–200", requests: 968 },
  { bin: "200–300", requests: 731 },
  { bin: "300–400", requests: 389 },
  { bin: "400–500", requests: 204 },
  { bin: "500–600", requests: 97 },
  { bin: "600–700", requests: 51 },
  { bin: "700+", requests: 38 },
];
const TOTAL = DATA.reduce((sum, item) => sum + item.requests, 0);

const chartConfig = {
  requests: { label: "Requests", color: "var(--chart-1)" },
} satisfies ChartConfig;

// A distribution across bins: bars touch because the bins are contiguous, and
// the description discloses the bin width and the open last bin.
function HistogramChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Response time distribution</CardTitle>
        <CardDescription id={descriptionId}>
          {TOTAL.toLocaleString("en-US")} requests in the last hour, binned
          every {BIN_WIDTH_MS} ms; the last bin holds everything above 700 ms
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
              barCategoryGap={1}
              margin={{ left: 4, right: 4 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="bin"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={0}
                tickFormatter={(bin: string) => bin.split("–")[0] ?? bin}
              />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(label) => `${label} ms`}
                  />
                }
              />
              <Bar dataKey="requests" fill="var(--color-requests)" />
            </BarChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Most requests finish within 300 ms; the tail past 500 ms is 6% of
            the total.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { HistogramChart };
