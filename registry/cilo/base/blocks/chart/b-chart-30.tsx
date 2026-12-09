"use client";

import * as React from "react";
import { Bar, BarChart, Cell, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const DATA = [
  { week: "Aug 31", orders: 262, revenue: 30012 },
  { week: "Sep 7", orders: 391, revenue: 42980 },
  { week: "Sep 14", orders: 284, revenue: 33190 },
  { week: "Sep 21", orders: 331, revenue: 37402 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig;

// The chart and the table are one set of rows: pointing at a column lights its
// row, and pointing at or focusing a row lights its column.
function LinkedHighlightChart() {
  const [lit, setLit] = React.useState<number | null>(null);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Revenue by week</CardTitle>
        <CardDescription>Aug 31 – Sep 27, 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ChartContainer config={chartConfig} className="h-40 w-full">
            <BarChart
              accessibilityLayer
              data={DATA}
              onMouseMove={(state) =>
                setLit(
                  state.activeTooltipIndex == null
                    ? null
                    : Number(state.activeTooltipIndex),
                )
              }
              onMouseLeave={() => setLit(null)}
            >
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <Bar dataKey="revenue" radius={4}>
                {DATA.map((row, i) => (
                  <Cell
                    key={row.week}
                    fill="var(--color-revenue)"
                    fillOpacity={lit === null || lit === i ? 1 : 0.35}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Week of</TableHead>
                <TableHead className="text-end">Orders</TableHead>
                <TableHead className="text-end">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DATA.map((row, i) => (
                <TableRow
                  key={row.week}
                  tabIndex={0}
                  data-state={lit === i ? "selected" : undefined}
                  onPointerEnter={() => setLit(i)}
                  onPointerLeave={() => setLit(null)}
                  onFocus={() => setLit(i)}
                  onBlur={() => setLit(null)}
                >
                  <TableCell>{row.week}</TableCell>
                  <TableCell className="text-end">{row.orders}</TableCell>
                  <TableCell className="text-end">
                    {money.format(row.revenue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export { LinkedHighlightChart };
