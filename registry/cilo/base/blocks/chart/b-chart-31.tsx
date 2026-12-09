"use client";

import { Line, LineChart } from "recharts";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";

type Day = {
  date: string;
  revenue: number;
};

const sparklineStat: Day[] = [
  { date: "2026-09-17", revenue: 3120 },
  { date: "2026-09-18", revenue: 2980 },
  { date: "2026-09-19", revenue: 3305 },
  { date: "2026-09-20", revenue: 3410 },
  { date: "2026-09-21", revenue: 3190 },
  { date: "2026-09-22", revenue: 3560 },
  { date: "2026-09-23", revenue: 3720 },
  { date: "2026-09-24", revenue: 3480 },
  { date: "2026-09-25", revenue: 3650 },
  { date: "2026-09-26", revenue: 3890 },
  { date: "2026-09-27", revenue: 3770 },
  { date: "2026-09-28", revenue: 3940 },
  { date: "2026-09-29", revenue: 4120 },
  { date: "2026-09-30", revenue: 4005 },
];

// Revenue over the 14 days before Sep 17, the total the change is measured from.
const previousRevenue = 44610;

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

// The badge's figure carries its sign; the sentence says it in words.
const signed = new Intl.NumberFormat("en-US", {
  style: "percent",
  signDisplay: "exceptZero",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

// The value, change and trend sentence carry the meaning; the line only adds
// shape, so it leaves the accessibility tree and has no tab stop.
function SparklineStat() {
  const total = sparklineStat.reduce((sum, day) => sum + day.revenue, 0);
  const change = (total - previousRevenue) / previousRevenue;
  const up = change >= 0;

  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardDescription>Revenue, Sep 17–30</CardDescription>
        <CardTitle>{money.format(total)}</CardTitle>
        <CardAction>
          <Badge variant="outline">
            {up ? (
              <IconPlaceholder
                lucide="TrendingUpIcon"
                hugeicons="ChartUpIcon"
                phosphor="TrendUpIcon"
                tabler="IconTrendingUp"
                remixicon="RiArrowRightUpLine"
                data-icon="inline-start"
              />
            ) : (
              <IconPlaceholder
                lucide="TrendingDownIcon"
                hugeicons="ChartDownIcon"
                phosphor="TrendDownIcon"
                tabler="IconTrendingDown"
                remixicon="RiArrowRightDownLine"
                data-icon="inline-start"
              />
            )}
            {signed.format(change)}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          aria-hidden="true"
          className="aspect-auto h-12 w-full"
        >
          <LineChart
            data={sparklineStat}
            accessibilityLayer={false}
            margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
          >
            <Line
              dataKey="revenue"
              type="monotone"
              stroke="var(--color-revenue)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">
          {up ? "Up" : "Down"} {percent.format(Math.abs(change))} from{" "}
          {money.format(previousRevenue)} in the previous {sparklineStat.length}{" "}
          {sparklineStat.length === 1 ? "day" : "days"}.
        </p>
      </CardFooter>
    </Card>
  );
}

export { SparklineStat };
