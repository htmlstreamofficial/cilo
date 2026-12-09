"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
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
import { Spinner } from "@/components/ui/spinner";

type Point = {
  hour: string;
  cpu: number;
  memory: number;
};

type Snapshot = {
  asOf: string;
  points: Point[];
};

const SNAPSHOTS: Snapshot[] = [
  {
    asOf: "09:40 UTC",
    points: [
      { hour: "06:00", cpu: 32, memory: 58 },
      { hour: "07:00", cpu: 41, memory: 60 },
      { hour: "08:00", cpu: 55, memory: 63 },
      { hour: "09:00", cpu: 61, memory: 67 },
    ],
  },
  {
    asOf: "09:55 UTC",
    points: [
      { hour: "06:00", cpu: 32, memory: 58 },
      { hour: "07:00", cpu: 41, memory: 60 },
      { hour: "08:00", cpu: 55, memory: 63 },
      { hour: "09:00", cpu: 64, memory: 68 },
      { hour: "10:00", cpu: 58, memory: 70 },
    ],
  },
];

// The demo source only moves forward: freshness never rolls back in time.
// One per mount, so each chart counts its own refreshes.
function createDemoLoad() {
  let calls = 0;

  return function demoLoad(): Promise<Snapshot> {
    const snapshot = SNAPSHOTS[Math.min(calls++, SNAPSHOTS.length - 1)]!;
    return new Promise((resolve) => setTimeout(() => resolve(snapshot), 1200));
  };
}

const chartConfig = {
  cpu: { label: "CPU", color: "var(--chart-1)" },
  memory: { label: "Memory", color: "var(--chart-2)" },
} satisfies ChartConfig;

const SERIES = Object.keys(chartConfig) as (keyof typeof chartConfig)[];

type LoadingRefreshChartProps = {
  load?: () => Promise<Snapshot>;
};

// Initial load reserves the plot's geometry and is busy; a refresh keeps the
// prior plot and its freshness on screen until the new one lands.
function LoadingRefreshChart({ load: loadProp }: LoadingRefreshChartProps) {
  const [demoLoad] = React.useState(() => createDemoLoad());
  const load = loadProp ?? demoLoad;
  const titleId = React.useId();
  const [snapshot, setSnapshot] = React.useState<Snapshot | null>(null);
  // Busy from the first paint: the load starts as the chart mounts.
  const [pending, setPending] = React.useState(true);
  const [failed, setFailed] = React.useState(false);
  const [source, setSource] = React.useState(() => load);
  const requestRef = React.useRef(0);

  // A new load is busy from the render that brings it, before its effect calls it.
  if (source !== load) {
    setSource(() => load);
    setPending(true);
  }

  const run = React.useCallback(() => {
    const request = ++requestRef.current;
    load().then(
      (next) => {
        if (request !== requestRef.current) return;
        setSnapshot(next);
        setFailed(false);
        setPending(false);
      },
      () => {
        if (request !== requestRef.current) return;
        setFailed(true);
        setPending(false);
      },
    );
  }, [load]);

  React.useEffect(() => {
    run();
  }, [run]);

  let status: string;
  if (!snapshot) {
    status = failed
      ? "Couldn't load cluster utilization."
      : "Loading cluster utilization.";
  } else if (pending) {
    status = `Refreshing; showing CPU and Memory as of ${snapshot.asOf}.`;
  } else if (failed) {
    status = `Couldn't refresh; showing CPU and Memory as of ${snapshot.asOf}.`;
  } else {
    status = `Showing CPU and Memory, up to date as of ${snapshot.asOf}.`;
  }

  return (
    <Card role="region" aria-labelledby={titleId} className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Cluster utilization</CardTitle>
        <CardDescription>
          Today, percent of capacity per hour, UTC
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() => {
              setPending(true);
              run();
            }}
          >
            {/* Hidden: the status line below already announces the refresh. */}
            {pending ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : null}
            {failed ? "Retry" : "Refresh"}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {snapshot ? (
            <div aria-busy={pending}>
              <ChartContainer config={chartConfig}>
                <AreaChart
                  accessibilityLayer
                  data={snapshot.points}
                  margin={{ left: 4, right: 12 }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="hour"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={36}
                    domain={[0, 100]}
                    tickFormatter={(value: number) => `${value}%`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  {SERIES.map((key) => (
                    <Area
                      key={key}
                      type="monotone"
                      dataKey={key}
                      stroke={`var(--color-${key})`}
                      fill={`var(--color-${key})`}
                      fillOpacity={0.3}
                    />
                  ))}
                </AreaChart>
              </ChartContainer>
            </div>
          ) : (
            // Same aspect ratio as the chart, so nothing moves when it arrives.
            <div
              aria-busy={pending}
              className={cn(
                "flex aspect-video items-center justify-center rounded-lg bg-muted/50 text-sm text-muted-foreground",
                pending && "motion-safe:animate-pulse",
              )}
            >
              {pending ? "Loading chart…" : "Chart unavailable"}
            </div>
          )}
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export { LoadingRefreshChart, type Snapshot, type LoadingRefreshChartProps };
