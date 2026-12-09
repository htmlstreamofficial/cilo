"use client";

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

const DATA = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 173, mobile: 190 },
];

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

type Indicator = "dot" | "line" | "dashed";

const VARIANTS: { indicator: Indicator; hideLabel?: boolean; title: string }[] =
  [
    { indicator: "dot", title: "Dot" },
    { indicator: "line", title: "Line" },
    { indicator: "dashed", hideLabel: true, title: "Dashed, no label" },
  ];

// ChartTooltipContent's options on real charts: the indicator beside each
// value, and hideLabel dropping the heading. defaultIndex opens it at rest.
function ChartTooltipIndicators() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      {VARIANTS.map((variant) => (
        <Card key={variant.indicator} size="sm">
          <CardHeader>
            <CardTitle>{variant.title}</CardTitle>
            <CardDescription>
              indicator=&quot;{variant.indicator}&quot;
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="aspect-square">
              <BarChart accessibilityLayer data={DATA} margin={{ top: 72 }}>
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  defaultIndex={1}
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      indicator={variant.indicator}
                      hideLabel={variant.hideLabel}
                    />
                  }
                />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export { ChartTooltipIndicators };
