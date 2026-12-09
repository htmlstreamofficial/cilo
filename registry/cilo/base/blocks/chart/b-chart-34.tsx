"use client";

import * as React from "react";
import { ReferenceLine, Scatter, ScatterChart, XAxis, YAxis } from "recharts";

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

type Key = "onTime" | "margin" | "safety" | "budgetLeft";

type Project = {
  name: string;
  values: Record<Key, number>;
};

const SUBJECT: Project = {
  name: "Riverside clinic",
  values: { onTime: 55, margin: 12, safety: 81, budgetLeft: 22 },
};

const PEERS: Project[] = [
  {
    name: "Harbor school",
    values: { onTime: 72, margin: 9, safety: 94, budgetLeft: 15 },
  },
  {
    name: "Elm Street housing",
    values: { onTime: 58, margin: 14, safety: 88, budgetLeft: 31 },
  },
  {
    name: "North depot",
    values: { onTime: 31, margin: 6, safety: 90, budgetLeft: 8 },
  },
  {
    name: "Mill bridge",
    values: { onTime: 69, margin: 11, safety: 79, budgetLeft: 26 },
  },
  {
    name: "Station plaza",
    values: { onTime: 45, margin: 8, safety: 86, budgetLeft: 18 },
  },
  {
    name: "Lakeside library",
    values: { onTime: 52, margin: 10, safety: 92, budgetLeft: 12 },
  },
];

// Every metric is higher-is-better; a lower-is-better one would flip its scale and rank.
const METRICS: { key: Key; metric: string; unit: string }[] = [
  { key: "onTime", metric: "On-time", unit: "%" },
  { key: "margin", metric: "Margin", unit: "%" },
  { key: "safety", metric: "Safety score", unit: "" },
  { key: "budgetLeft", metric: "Budget left", unit: "%" },
];

const chartConfig = {
  peers: { label: "Other projects", color: "var(--chart-2)" },
  subject: { label: SUBJECT.name, color: "var(--chart-5)" },
} satisfies ChartConfig;

const ordinal = new Intl.PluralRules("en-US", { type: "ordinal" });
const SUFFIX: Record<string, string> = { one: "st", two: "nd", few: "rd" };
function nth(n: number) {
  return `${n}${SUFFIX[ordinal.select(n)] ?? "th"}`;
}

// Each row runs from its own lowest to highest value, so x is 0–1 per metric.
const ROWS = METRICS.map(({ key, metric, unit }) => {
  const all = [SUBJECT, ...PEERS].map((project) => project.values[key]);
  const peers = PEERS.map((project) => project.values[key]);
  const min = Math.min(...all);
  const span = Math.max(...all) - min || 1;
  const value = SUBJECT.values[key];
  const point = (project: Project) => ({
    metric,
    project: project.name,
    value: `${project.values[key]}${unit}`,
    x: (project.values[key] - min) / span,
  });

  return {
    metric,
    value: `${value}${unit}`,
    rank: 1 + peers.filter((peer) => peer > value).length,
    range: `${Math.min(...peers)}–${Math.max(...peers)}${unit}`,
    subject: point(SUBJECT),
    peers: PEERS.map(point),
  };
});

const BY_METRIC = new Map(ROWS.map((row) => [row.metric, row]));

// One row per metric, each on its own scale: the larger accent dot is the
// project, its value and rank at the row's end and every value in the caption.
function PeerRankChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle id={titleId}>{SUBJECT.name} among 7 projects</CardTitle>
        <CardDescription id={descriptionId}>
          Each row on its own scale, lowest on the left; rank counts from the
          highest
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
            className="aspect-auto h-60 w-full"
          >
            <ScatterChart
              accessibilityLayer
              data={ROWS}
              margin={{ top: 8, left: 4, right: 4, bottom: 0 }}
            >
              <XAxis
                type="number"
                dataKey="x"
                name="Value"
                domain={[0, 1]}
                hide
              />
              <YAxis
                yAxisId="name"
                type="category"
                dataKey="metric"
                name="Metric"
                allowDuplicatedCategory={false}
                reversed
                tickLine={false}
                axisLine={false}
                width={96}
              />
              <YAxis
                yAxisId="rank"
                orientation="right"
                type="category"
                dataKey="metric"
                allowDuplicatedCategory={false}
                reversed
                tickLine={false}
                axisLine={false}
                width={112}
                tickFormatter={(metric: string) => {
                  const row = BY_METRIC.get(metric);
                  return row ? `${row.value} · ${nth(row.rank)} of 7` : "";
                }}
              />
              {ROWS.map((row) => (
                <ReferenceLine
                  key={row.metric}
                  yAxisId="name"
                  segment={[
                    { x: 0, y: row.metric },
                    { x: 1, y: row.metric },
                  ]}
                />
              ))}
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelFormatter={(_, payload) =>
                      String(payload?.[0]?.payload?.project ?? "")
                    }
                    formatter={(value, name, item) => (
                      <div className="flex flex-1 items-center justify-between gap-4 leading-none">
                        <span className="text-muted-foreground">{name}</span>
                        {item.dataKey === "x" ? (
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {String(item.payload?.value ?? "")}
                          </span>
                        ) : (
                          <span className="font-medium text-foreground">
                            {String(value)}
                          </span>
                        )}
                      </div>
                    )}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Scatter
                name="peers"
                yAxisId="name"
                data={ROWS.flatMap((row) => row.peers)}
                fill="var(--color-peers)"
                shape={({ cx, cy }) => (
                  <circle cx={cx} cy={cy} r={4} fill="var(--color-peers)" />
                )}
              />
              <Scatter
                name="subject"
                yAxisId="name"
                data={ROWS.map((row) => row.subject)}
                fill="var(--color-subject)"
                shape={({ cx, cy }) => (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={7}
                    fill="var(--color-subject)"
                    stroke="var(--background)"
                    strokeWidth={2}
                  />
                )}
              />
            </ScatterChart>
          </ChartContainer>
          <figcaption className="text-sm text-muted-foreground">
            {SUBJECT.name}, the larger dot:{" "}
            {ROWS.map(
              (row) =>
                `${row.metric} ${row.value}, ${nth(row.rank)} of 7 (peers ${row.range})`,
            ).join("; ")}
            .
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { PeerRankChart };
