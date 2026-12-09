"use client";

import * as React from "react";
import { CartesianGrid, Scatter, ScatterChart, XAxis, YAxis } from "recharts";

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

// One point per page: transferred weight in KB against median load time in ms.
const DATA = [
  { page: "Home", weight: 310, load: 820 },
  { page: "Pricing", weight: 420, load: 960 },
  { page: "Docs", weight: 540, load: 1180 },
  { page: "Blog", weight: 610, load: 1340 },
  { page: "Changelog", weight: 260, load: 700 },
  { page: "Login", weight: 180, load: 520 },
  { page: "Dashboard", weight: 890, load: 1910 },
  { page: "Settings", weight: 470, load: 1010 },
  { page: "Billing", weight: 520, load: 1240 },
  { page: "Search", weight: 730, load: 1620 },
  { page: "Profile", weight: 350, load: 860 },
  { page: "Help", weight: 290, load: 640 },
];

const chartConfig = {
  pages: { label: "Pages", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Two numeric variables, one mark per record: both axes name their variable
// and unit, and the tooltip identifies the record behind the dot.
function ScatterRelationshipChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Page weight against load time</CardTitle>
        <CardDescription id={descriptionId}>
          Twelve pages, median of the last 7 days; weight in kilobytes, load
          time in milliseconds
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <ScatterChart
              accessibilityLayer
              margin={{ top: 8, left: 4, right: 12, bottom: 4 }}
            >
              <CartesianGrid />
              <XAxis
                type="number"
                dataKey="weight"
                name="Weight (KB)"
                unit=" KB"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                type="number"
                dataKey="load"
                name="Load time (ms)"
                tickLine={false}
                axisLine={false}
                width={44}
                tickFormatter={(value: number) => value.toLocaleString("en-US")}
              />
              <ChartTooltip
                cursor={{ strokeDasharray: "3 3" }}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelKey="page"
                    labelFormatter={(_, payload) =>
                      String(payload?.[0]?.payload?.page ?? "")
                    }
                  />
                }
              />
              <Scatter name="Pages" data={DATA} fill="var(--color-pages)" />
            </ScatterChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Load time rises with page weight: every 100 KB adds roughly 200 ms.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { ScatterRelationshipChart };
