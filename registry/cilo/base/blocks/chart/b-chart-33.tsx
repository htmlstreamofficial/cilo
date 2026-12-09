"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// New sign-ups per week, 8 weeks from Aug 3, 2026; both counts are positive.
const DATA = [
  { week: "Aug 3", paid: 40, free: 70 },
  { week: "Aug 10", paid: 55, free: 68 },
  { week: "Aug 17", paid: 48, free: 64 },
  { week: "Aug 24", paid: 70, free: 62 },
  { week: "Aug 31", paid: 62, free: 58 },
  { week: "Sep 7", paid: 80, free: 56 },
  { week: "Sep 14", paid: 74, free: 52 },
  { week: "Sep 21", paid: 90, free: 50 },
];

// Only the plotted copy is negated: below the line means "free", not "negative".
const PLOT = DATA.map((row) => ({ ...row, free: -row.free }));

// One symmetric scale keeps zero centred so both halves compare by length.
const LIMIT =
  Math.ceil(Math.max(...DATA.flatMap((row) => [row.paid, row.free])) / 25) * 25;

const chartConfig = {
  paid: { label: "Paid (above)", color: "var(--chart-1)" },
  free: { label: "Free (below)", color: "var(--chart-2)" },
} satisfies ChartConfig;

function count(value: unknown) {
  return Math.abs(Number(value)).toLocaleString("en-US");
}

const PAID_TOTAL = DATA.reduce((sum, row) => sum + row.paid, 0);
const FREE_TOTAL = DATA.reduce((sum, row) => sum + row.free, 0);
const LEAD = DATA.findIndex((_, index) =>
  DATA.slice(index).every((row) => row.paid > row.free),
);
const CAPTION = `${
  LEAD >= 0
    ? `Paid sign-ups passed free in the week of ${DATA[LEAD]!.week} and stayed ahead`
    : "Paid sign-ups did not stay ahead of free"
}; over 8 weeks, ${PAID_TOTAL} paid and ${FREE_TOTAL} free.`;

// Two counts of one unit mirrored around zero, stacked by sign so each keeps
// its own baseline; ticks and tooltip strip the drawn minus sign.
function MirroredBarsChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>New sign-ups per week</CardTitle>
        <CardDescription id={descriptionId}>
          8 weeks from Aug 3, 2026; paid above the line, free below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={PLOT} stackOffset="sign">
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                domain={[-LIMIT, LIMIT]}
                tickFormatter={count}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <ReferenceLine y={0} />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    formatter={(value, name, item) => (
                      <div className="flex flex-1 items-center justify-between gap-4 leading-none">
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <span
                            aria-hidden="true"
                            className="size-2.5 shrink-0 rounded-xs bg-(--color-swatch)"
                            style={
                              {
                                "--color-swatch": item.color,
                              } as React.CSSProperties
                            }
                          />
                          {chartConfig[name as keyof typeof chartConfig]
                            ?.label ?? name}
                        </span>
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {count(value)}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="paid"
                stackId="signups"
                fill="var(--color-paid)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="free"
                stackId="signups"
                fill="var(--color-free)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            {CAPTION}
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { MirroredBarsChart };
