"use client";

import {
  Bar,
  BarChart,
  LabelList,
  ReferenceArea,
  ReferenceLine,
  XAxis,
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

// Only the peak and the latest day print their figure (`mark`); every other
// bar is read from the tooltip, so the labels never crowd.
const DATA: { day: string; orders: number; mark?: number }[] = [
  { day: "Sep 5", orders: 41 },
  { day: "Sep 6", orders: 38 },
  { day: "Sep 7", orders: 52 },
  { day: "Sep 8", orders: 47 },
  { day: "Sep 9", orders: 44 },
  { day: "Sep 10", orders: 58 },
  { day: "Sep 11", orders: 49 },
  { day: "Sep 12", orders: 46 },
  { day: "Sep 13", orders: 43 },
  { day: "Sep 14", orders: 55 },
  { day: "Sep 15", orders: 51 },
  { day: "Sep 16", orders: 48 },
  { day: "Sep 17", orders: 91 },
  { day: "Sep 18", orders: 104, mark: 104 },
  { day: "Sep 19", orders: 88 },
  { day: "Sep 20", orders: 50 },
  { day: "Sep 21", orders: 47 },
  { day: "Sep 22", orders: 53 },
  { day: "Sep 23", orders: 49 },
  { day: "Sep 24", orders: 56 },
  { day: "Sep 25", orders: 62, mark: 62 },
];
const DISCOUNT = { from: "Sep 17", to: "Sep 19" };

const average = DATA.reduce((sum, d) => sum + d.orders, 0) / DATA.length;

const chartConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

// The average line carries no label of its own, which would collide with the
// bars; its key sits in the legend under the chart, beside the discount's.
function AverageLineBarChart() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Orders per day</CardTitle>
        <CardDescription>Sep 5 – Sep 25, 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <ChartContainer config={chartConfig} className="h-48 w-full">
            <BarChart
              accessibilityLayer
              data={DATA}
              margin={{ top: 20, left: 12, right: 12 }}
            >
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={6}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideIndicator />}
              />
              <ReferenceArea
                x1={DISCOUNT.from}
                x2={DISCOUNT.to}
                fill="var(--muted-foreground)"
                fillOpacity={0.1}
              />
              <ReferenceLine
                y={average}
                stroke="var(--foreground)"
                strokeOpacity={0.5}
                strokeDasharray="4 4"
              />
              <Bar dataKey="orders" fill="var(--color-orders)" radius={2}>
                <LabelList
                  dataKey="mark"
                  position="top"
                  offset={6}
                  className="fill-foreground"
                  fontSize={11}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-4 border-t border-dashed border-foreground/50"
              />
              Average, {Math.round(average)} a day
            </li>
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-sm bg-muted-foreground/10"
              />
              Discount, Sep 17 – 19
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export { AverageLineBarChart };
