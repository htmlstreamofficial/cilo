"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { useDirection } from "@/components/ui/direction";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

// Revenue per available room, the last four nights and tonight, in dollars.
const NIGHTS = [
  { night: "Sat", value: 96 },
  { night: "Sun", value: 132 },
  { night: "Mon", value: 115 },
  { night: "Tue", value: 168 },
  { night: "Tonight", value: 197 },
];
const MAX = Math.max(...NIGHTS.map((n) => n.value));
// Tonight in full primary, the past nights at 30%.
const ROWS = NIGHTS.map((n) => ({
  ...n,
  fillOpacity: n.night === "Tonight" ? 1 : 0.3,
}));

// Each band keeps 2px either side and the axis runs 2px past both edges: 4px between
// the bars and none at the ends, as the row of columns drew them.
const FLUSH = { left: -2, right: -2 };

const chartConfig = {
  value: { label: "RevPAR", color: "var(--primary)" },
} satisfies ChartConfig;

// The legend stays on the chart; what a legend cannot say (how a bar's height is
// made) sits behind the info button in CardAction, one press away.
function HowToReadCard() {
  const dir = useDirection();

  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Tonight&apos;s RevPAR</CardTitle>
        <CardAction>
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="How to read Tonight's RevPAR"
                />
              }
            >
              <IconPlaceholder
                lucide="InfoIcon"
                tabler="IconInfoCircle"
                hugeicons="InformationCircleIcon"
                phosphor="InfoIcon"
                remixicon="RiInformationLine"
              />
            </PopoverTrigger>
            <PopoverContent align="end">
              <PopoverHeader>
                <PopoverTitle>How to read this</PopoverTitle>
                <PopoverDescription>
                  Each bar is one night&apos;s revenue per available room. Its
                  height is the rate times the share of rooms sold, so a tall
                  bar can be a full house at a low rate.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <ChartContainer
            config={chartConfig}
            role="img"
            aria-label="Sat $96, Sun $132, Mon $115, Tue $168, Tonight $197"
            initialDimension={{ width: 272, height: 64 }}
            className="aspect-auto h-16 w-full"
          >
            <BarChart
              data={ROWS}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              barCategoryGap={2}
              accessibilityLayer={false}
            >
              <XAxis
                dataKey="night"
                hide
                padding={FLUSH}
                reversed={dir === "rtl"}
              />
              <YAxis
                hide
                domain={[0, MAX]}
                orientation={dir === "rtl" ? "right" : "left"}
              />
              <Bar
                dataKey="value"
                fill="var(--color-value)"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ChartContainer>
          <ul className="flex gap-4 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 bg-primary/30" />
              Past nights
            </li>
            <li className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 bg-primary" />
              Tonight, $197
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export { HowToReadCard };
