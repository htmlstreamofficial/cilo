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
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Per minute, 10:30–10:50: requests always, latency missing 10:38–10:41
// while its collector restarted (null, never zero).
const DATA: { minute: string; requests: number; latency: number | null }[] = [
  { minute: "10:30", requests: 1180, latency: 212 },
  { minute: "10:31", requests: 1205, latency: 208 },
  { minute: "10:32", requests: 1190, latency: 215 },
  { minute: "10:33", requests: 1222, latency: 221 },
  { minute: "10:34", requests: 1240, latency: 219 },
  { minute: "10:35", requests: 1236, latency: 226 },
  { minute: "10:36", requests: 1251, latency: 230 },
  { minute: "10:37", requests: 1248, latency: 228 },
  { minute: "10:38", requests: 1262, latency: null },
  { minute: "10:39", requests: 1270, latency: null },
  { minute: "10:40", requests: 1240, latency: null },
  { minute: "10:41", requests: 1288, latency: null },
  { minute: "10:42", requests: 1301, latency: 241 },
  { minute: "10:43", requests: 1295, latency: 236 },
  { minute: "10:44", requests: 1310, latency: 233 },
  { minute: "10:45", requests: 1322, latency: 238 },
  { minute: "10:46", requests: 1318, latency: 244 },
  { minute: "10:47", requests: 1330, latency: 240 },
  { minute: "10:48", requests: 1342, latency: 236 },
  { minute: "10:49", requests: 1338, latency: 231 },
  { minute: "10:50", requests: 1350, latency: 229 },
];

const chartConfig = {
  requests: { label: "Requests per minute", color: "var(--chart-1)" },
  latency: { label: "p95 latency, ms", color: "var(--chart-2)" },
} satisfies ChartConfig;

// Each chart's tooltip reads its own series at the shared minute; a missing
// sample reads Unavailable rather than borrowing a neighbour's value.
function Reading({ value, label }: { value: unknown; label: string }) {
  return (
    <div className="flex flex-1 items-center justify-between gap-4 leading-none">
      <span className="text-muted-foreground">{label}</span>
      {value == null ? (
        <span className="text-muted-foreground italic">Unavailable</span>
      ) : (
        <span className="font-mono font-medium text-foreground tabular-nums">
          {Number(value).toLocaleString("en-US")}
        </span>
      )}
    </div>
  );
}

const MARGIN = { left: 4, right: 12 };

// Both charts share syncId and match by the minute value, so pointing at or
// arrowing through one moves the crosshair in both; it inspects, never selects.
function LinkedCrosshairChart() {
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Requests and latency</CardTitle>
        <CardDescription id={descriptionId}>
          Today 10:30–10:50, one sample per minute
        </CardDescription>
      </CardHeader>
      <CardContent>
        <figure
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          className="flex flex-col gap-3"
        >
          {(["requests", "latency"] as const).map((key) => (
            <ChartContainer
              key={key}
              config={chartConfig}
              className="aspect-auto h-28 w-full"
            >
              <LineChart
                accessibilityLayer
                data={DATA}
                syncId="requests-latency"
                syncMethod="value"
                margin={MARGIN}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="minute"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                  hide={key === "requests"}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={40}
                  domain={["auto", "auto"]}
                />
                <ChartTooltip
                  filterNull={false}
                  content={
                    <ChartTooltipContent
                      formatter={(value) => (
                        <Reading value={value} label={chartConfig[key].label} />
                      )}
                    />
                  }
                />
                <Line
                  dataKey={key}
                  type="monotone"
                  connectNulls={false}
                  stroke={`var(--color-${key})`}
                  strokeWidth={2}
                  strokeDasharray={key === "latency" ? "5 3" : undefined}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          ))}
          <figcaption className="text-sm text-muted-foreground">
            Requests (solid, top) and p95 latency (dashed, bottom) share one
            minute axis. Latency has no samples 10:38–10:41 while its collector
            restarted; the gap reads Unavailable.
          </figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}

export { LinkedCrosshairChart };
