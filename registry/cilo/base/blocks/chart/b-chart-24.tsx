"use client";

import { Bar, BarChart, Label, ReferenceLine, XAxis, YAxis } from "recharts";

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

// Hours booked against each crew's own capacity.
const CREWS = [
  { crew: "Framing", booked: 188, capacity: 160 },
  { crew: "Electrical", booked: 96, capacity: 120 },
  { crew: "Plumbing", booked: 130, capacity: 120 },
  { crew: "Drywall", booked: 72, capacity: 140 },
];

// Each row is normalized to its own capacity and split at 100 %, so every
// capacity line sits at one x; the raw hours ride along for the tooltip.
const DATA = CREWS.map(({ crew, booked, capacity }) => {
  const load = Math.round((booked / capacity) * 100);

  return {
    crew,
    hours: `${booked} h of ${capacity} h`,
    within: Math.min(load, 100),
    over: Math.max(load - 100, 0),
  };
});

const chartConfig = {
  within: { label: "Within capacity", color: "var(--chart-1)" },
  over: { label: "Over capacity", color: "var(--destructive)" },
} satisfies ChartConfig;

function formatLoad(value: unknown, name: unknown) {
  const label =
    chartConfig[name as keyof typeof chartConfig]?.label ?? String(name);

  return (
    <span className="flex w-full justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono font-medium tabular-nums">
        {String(value)}%
      </span>
    </span>
  );
}

function CapacityBarsChart() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Crew load</CardTitle>
        <CardDescription>
          Hours booked this week as a percent of each crew&apos;s capacity
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={DATA}
            layout="vertical"
            margin={{ top: 20, left: 4, right: 12 }}
          >
            <XAxis type="number" tickLine={false} axisLine={false} unit="%" />
            <YAxis
              type="category"
              dataKey="crew"
              tickLine={false}
              axisLine={false}
              width={80}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={formatLoad}
                  labelFormatter={(crew, payload) =>
                    `${crew} · ${String(payload?.[0]?.payload?.hours ?? "")}`
                  }
                />
              }
            />
            <Bar dataKey="within" stackId="load" fill="var(--color-within)" />
            <Bar
              dataKey="over"
              stackId="load"
              fill="var(--color-over)"
              radius={[0, 4, 4, 0]}
            />
            <ReferenceLine
              x={100}
              ifOverflow="extendDomain"
              stroke="var(--foreground)"
              strokeDasharray="3 3"
            >
              <Label
                value="Capacity"
                position="top"
                className="fill-muted-foreground text-xs"
              />
            </ReferenceLine>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export { CapacityBarsChart };
