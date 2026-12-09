"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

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

// Weekly conversions in percent per acquisition channel.
const DATA = [
  { week: "W1", organic: 3.1, paid: 2.4, referral: 4.0 },
  { week: "W2", organic: 3.3, paid: 2.6, referral: 3.8 },
  { week: "W3", organic: 3.0, paid: 2.9, referral: 4.2 },
  { week: "W4", organic: 3.6, paid: 2.7, referral: 4.1 },
  { week: "W5", organic: 3.8, paid: 3.0, referral: 4.5 },
  { week: "W6", organic: 4.0, paid: 2.8, referral: 4.4 },
];

// Legend glyphs reproduce each series' stroke pattern and marker, so the
// legend and the plot share a non-color cue.
function SolidGlyph() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M0 6h12" stroke="var(--color-organic)" strokeWidth={2} />
      <circle cx="6" cy="6" r="2.5" fill="var(--color-organic)" />
    </svg>
  );
}

function DashedGlyph() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M0 6h12"
        stroke="var(--color-paid)"
        strokeWidth={2}
        strokeDasharray="6 4"
      />
      <rect x="3.5" y="3.5" width="5" height="5" fill="var(--color-paid)" />
    </svg>
  );
}

function DottedGlyph() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M0 6h12"
        stroke="var(--color-referral)"
        strokeWidth={2}
        strokeDasharray="2 4"
      />
      <path d="M6 2.5l3.5 6h-7z" fill="var(--color-referral)" />
    </svg>
  );
}

type DotProps = {
  cx?: number;
  cy?: number;
  index?: number;
};

// Plot markers repeat the legend glyphs: circle, square, triangle.
function CircleDot({ cx = 0, cy = 0 }: DotProps) {
  return <circle cx={cx} cy={cy} r={3.5} fill="var(--color-organic)" />;
}

function SquareDot({ cx = 0, cy = 0 }: DotProps) {
  return (
    <rect
      x={cx - 3.5}
      y={cy - 3.5}
      width={7}
      height={7}
      fill="var(--color-paid)"
    />
  );
}

function TriangleDot({ cx = 0, cy = 0 }: DotProps) {
  return (
    <path d={`M${cx} ${cy - 4.5}l4.5 8h-9z`} fill="var(--color-referral)" />
  );
}

const chartConfig = {
  organic: { label: "Organic", color: "var(--chart-1)", icon: SolidGlyph },
  paid: { label: "Paid", color: "var(--chart-2)", icon: DashedGlyph },
  referral: { label: "Referral", color: "var(--chart-3)", icon: DottedGlyph },
} satisfies ChartConfig;

// Series differ by stroke pattern and marker shape as well as color; recharts
// skips the draw-in by default when the person asked for reduced motion.
function PatternedSeriesChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Conversion rate by channel</CardTitle>
        <CardDescription id={descriptionId}>
          Last 6 weeks, percent of sessions that converted
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={DATA}
              margin={{ left: 4, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={36}
                tickFormatter={(value: number) => `${value}%`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                type="monotone"
                dataKey="organic"
                stroke="var(--color-organic)"
                strokeWidth={2}
                dot={(props: DotProps) => (
                  <CircleDot key={props.index} {...props} />
                )}
              />
              <Line
                type="monotone"
                dataKey="paid"
                stroke="var(--color-paid)"
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={(props: DotProps) => (
                  <SquareDot key={props.index} {...props} />
                )}
              />
              <Line
                type="monotone"
                dataKey="referral"
                stroke="var(--color-referral)"
                strokeWidth={2}
                strokeDasharray="2 4"
                dot={(props: DotProps) => (
                  <TriangleDot key={props.index} {...props} />
                )}
              />
            </LineChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            Referral (dotted) converts best every week; organic (solid) is
            catching up while paid (dashed) stays flat.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { PatternedSeriesChart };
