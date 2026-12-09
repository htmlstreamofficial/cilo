"use client";

import * as React from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  XAxis,
  YAxis,
  type BarShapeProps,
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

// Hours from pickup to delivery, September 2026, every delivery per carrier.
const SAMPLES: Record<string, number[]> = {
  North: [19, 22, 24, 26, 27, 29, 31, 31, 33, 35, 37, 38, 41, 47, 66],
  Coastal: [28, 31, 34, 36, 38, 40, 41, 43, 46, 49, 52, 55, 61],
  Metro: [14, 16, 18, 19, 20, 21, 22, 23, 24, 26, 27, 29, 49, 53],
  Island: [32],
};

// Quartiles by linear interpolation between the sorted values.
function quantile(sorted: number[], p: number) {
  const at = (sorted.length - 1) * p;
  const low = Math.floor(at);
  const high = Math.ceil(at);

  return sorted[low]! + (sorted[high]! - sorted[low]!) * (at - low);
}

// Tukey whiskers: the furthest observed values within 1.5 × IQR of the box;
// anything beyond is drawn as its own point, not discarded.
const ROWS = Object.entries(SAMPLES).map(([carrier, values]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = quantile(sorted, 0.25);
  const median = quantile(sorted, 0.5);
  const q3 = quantile(sorted, 0.75);
  const fence = 1.5 * (q3 - q1);
  const inside = sorted.filter((v) => v >= q1 - fence && v <= q3 + fence);

  return {
    carrier,
    n: sorted.length,
    q1,
    median,
    q3,
    low: inside[0]!,
    high: inside.at(-1)!,
    min: sorted[0]!,
    max: sorted.at(-1)!,
    outliers: sorted.filter((v) => !inside.includes(v)),
  };
});
type Row = (typeof ROWS)[number];

const chartConfig = {
  spread: { label: "Delivery time", color: "var(--chart-2)" },
} satisfies ChartConfig;

function h(value: number) {
  return `${Math.round(value * 10) / 10} h`;
}

// The range bar spans every observation; box, median, caps and outliers are
// placed on it by value. A single observation collapses to one tick.
function BoxShape(props: BarShapeProps) {
  const { x, y, width, height, payload } = props;
  const row = payload as Row;
  const left = Number(x);
  const top = Number(y);
  const w = Number(width);
  const center = left + w / 2;
  const span = row.max - row.min;
  const at = (value: number) =>
    span === 0 ? top : top + (Number(height) * (row.max - value)) / span;

  if (row.n === 1) {
    return (
      <line
        x1={left}
        x2={left + w}
        y1={at(row.median)}
        y2={at(row.median)}
        stroke="var(--color-spread)"
        strokeWidth={3}
      />
    );
  }

  return (
    <g stroke="var(--color-spread)" strokeWidth={1.5}>
      <line x1={center} x2={center} y1={at(row.high)} y2={at(row.q3)} />
      <line x1={center} x2={center} y1={at(row.q1)} y2={at(row.low)} />
      <line
        x1={center - w / 4}
        x2={center + w / 4}
        y1={at(row.high)}
        y2={at(row.high)}
      />
      <line
        x1={center - w / 4}
        x2={center + w / 4}
        y1={at(row.low)}
        y2={at(row.low)}
      />
      <rect
        x={left}
        y={at(row.q3)}
        width={w}
        height={at(row.q1) - at(row.q3)}
        rx={2}
        fill="var(--color-spread)"
        fillOpacity={0.2}
      />
      <line
        x1={left}
        x2={left + w}
        y1={at(row.median)}
        y2={at(row.median)}
        strokeWidth={3}
      />
      {row.outliers.map((value) => (
        <circle
          key={value}
          cx={center}
          cy={at(value)}
          r={3}
          stroke="none"
          fill="var(--foreground)"
        />
      ))}
    </g>
  );
}

function summary(row: Row) {
  if (row.n === 1) return `${row.carrier}: one delivery, ${h(row.median)}`;
  const outliers = row.outliers.length
    ? `, outliers ${row.outliers.map(h).join(", ")}`
    : "";

  return `${row.carrier}: n ${row.n}, median ${h(row.median)}, quartiles ${h(row.q1)}–${h(row.q3)}, whiskers ${h(row.low)}–${h(row.high)}${outliers}`;
}

// A distribution per carrier, not an average: the caption names the quartile
// and whisker conventions and lists every group's figures.
function BoxPlotChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Delivery time by carrier</CardTitle>
        <CardDescription id={descriptionId}>
          Hours from pickup to delivery, September 2026
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <ComposedChart
              accessibilityLayer
              data={ROWS}
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="carrier"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={0}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={36}
                domain={[0, "auto"]}
                tickFormatter={(value: number) => `${value} h`}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    formatter={(_, __, item) => {
                      const row = item.payload as Row;

                      return row.n === 1
                        ? `One delivery, ${h(row.median)}`
                        : `n ${row.n} · median ${h(row.median)} · box ${h(row.q1)}–${h(row.q3)}`;
                    }}
                  />
                }
              />
              <Bar
                dataKey={(row: Row) => [row.min, row.max]}
                name="spread"
                maxBarSize={32}
                shape={BoxShape}
              />
            </ComposedChart>
          </ChartContainer>
          <figcaption className="flex flex-col gap-1 text-sm text-muted-foreground">
            <span>
              Box: quartiles (linear interpolation) with the median as the thick
              line. Whiskers: furthest deliveries within 1.5 × IQR; dots beyond
              them are outliers, still real deliveries.
            </span>
            <ul className="flex flex-col gap-0.5">
              {ROWS.map((row) => (
                <li key={row.carrier}>{summary(row)}</li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { BoxPlotChart };
