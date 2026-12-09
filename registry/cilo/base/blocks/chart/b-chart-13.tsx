"use client";

import * as React from "react";
import { Label, Pie, PieChart } from "recharts";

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

// Four exclusive plans that add up to every active workspace — a known total.
const DATA = [
  { plan: "free", workspaces: 1240, fill: "var(--color-free)" },
  { plan: "pro", workspaces: 486, fill: "var(--color-pro)" },
  { plan: "team", workspaces: 214, fill: "var(--color-team)" },
  { plan: "enterprise", workspaces: 60, fill: "var(--color-enterprise)" },
];
const TOTAL = DATA.reduce((sum, item) => sum + item.workspaces, 0);

const chartConfig = {
  workspaces: { label: "Workspaces" },
  free: { label: "Free", color: "var(--chart-1)" },
  pro: { label: "Pro", color: "var(--chart-2)" },
  team: { label: "Team", color: "var(--chart-3)" },
  enterprise: { label: "Enterprise", color: "var(--chart-4)" },
} satisfies ChartConfig;

// Part-to-whole with few, exclusive categories and a known total; the total
// sits in the hole so the slices are read as shares of a stated number.
function DonutShareChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle id={titleId}>Active workspaces by plan</CardTitle>
        <CardDescription id={descriptionId}>
          {TOTAL.toLocaleString("en-US")} workspaces on 1 July 2026; each
          workspace is on exactly one plan
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square w-full max-w-64"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent nameKey="plan" hideLabel />}
              />
              <ChartLegend content={<ChartLegendContent nameKey="plan" />} />
              <Pie
                data={DATA}
                dataKey="workspaces"
                nameKey="plan"
                innerRadius={56}
                strokeWidth={4}
              >
                <Label
                  content={({ viewBox }) => {
                    if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                      return null;
                    }
                    const cx = viewBox.cx ?? 0;
                    const cy = viewBox.cy ?? 0;

                    return (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={cx}
                          y={cy}
                          className="fill-foreground text-2xl font-semibold"
                        >
                          {TOTAL.toLocaleString("en-US")}
                        </tspan>
                        <tspan
                          x={cx}
                          y={cy + 20}
                          className="fill-muted-foreground text-xs"
                        >
                          workspaces
                        </tspan>
                      </text>
                    );
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Free is 62% of workspaces; the three paid plans together are 38%.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { DonutShareChart };
