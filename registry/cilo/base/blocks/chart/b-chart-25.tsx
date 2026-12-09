"use client";

import * as React from "react";
import { Bar, BarChart, Rectangle, XAxis, type BarShapeProps } from "recharts";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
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

const DATA = [
  { day: "Sep 12", orders: 41 },
  { day: "Sep 13", orders: 38 },
  { day: "Sep 14", orders: 52 },
  { day: "Sep 15", orders: 47 },
  { day: "Sep 16", orders: 44 },
  { day: "Sep 17", orders: 58 },
  { day: "Sep 18", orders: 73 },
  { day: "Sep 19", orders: 69 },
  { day: "Sep 20", orders: 49 },
  { day: "Sep 21", orders: 52 },
  { day: "Sep 22", orders: 47 },
  { day: "Sep 23", orders: 61 },
  { day: "Sep 24", orders: 44 },
  { day: "Sep 25", orders: 73 },
];

const chartConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

// The chosen day keeps its bar's colour and gains a dot above it, so the pick
// reads without recolouring a bar that the tooltip may be pointing at.
function SelectableBar(props: BarShapeProps & { selected: number }) {
  const { x, y, width, index, selected } = props;
  return (
    <g>
      <Rectangle {...props} radius={2} />
      {index === selected && (
        <circle
          cx={Number(x) + Number(width) / 2}
          cy={Number(y) - 6}
          r={2.5}
          className="fill-foreground"
        />
      )}
    </g>
  );
}

// A click anywhere in a day's column picks it, not just on its thin bar; the
// buttons are the keyboard's way along the days.
function SelectableBarsChart() {
  const [selected, setSelected] = React.useState(DATA.length - 1);
  const day = DATA[selected]!;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Orders</CardTitle>
        <CardDescription>Last 14 days · click a day to pick it</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <ChartContainer config={chartConfig} className="h-24 w-full">
            <BarChart
              accessibilityLayer
              data={DATA}
              margin={{ top: 12 }}
              onClick={(state) => {
                if (state.activeTooltipIndex != null)
                  setSelected(Number(state.activeTooltipIndex));
              }}
            >
              <XAxis dataKey="day" hide />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideIndicator />}
              />
              <Bar
                dataKey="orders"
                fill="var(--color-orders)"
                shape={(props: BarShapeProps) => (
                  <SelectableBar {...props} selected={selected} />
                )}
              />
            </BarChart>
          </ChartContainer>
          <div className="flex items-center gap-2">
            <p aria-live="polite" className="text-sm">
              {day.day}{" "}
              <span className="text-muted-foreground">
                · {day.orders} orders
              </span>
            </p>
            <Button
              variant="ghost"
              size="icon-sm"
              className="ms-auto"
              aria-label="Previous day"
              disabled={selected === 0}
              onClick={() => setSelected((i) => i - 1)}
            >
              <IconPlaceholder
                lucide="ChevronLeftIcon"
                hugeicons="ArrowLeft01Icon"
                phosphor="CaretLeftIcon"
                tabler="IconChevronLeft"
                remixicon="RiArrowLeftSLine"
              />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Next day"
              disabled={selected === DATA.length - 1}
              onClick={() => setSelected((i) => i + 1)}
            >
              <IconPlaceholder
                lucide="ChevronRightIcon"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                tabler="IconChevronRight"
                remixicon="RiArrowRightSLine"
              />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { SelectableBarsChart };
