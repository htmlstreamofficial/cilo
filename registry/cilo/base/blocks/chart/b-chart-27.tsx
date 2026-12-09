"use client";

import {
  Bar,
  BarChart,
  Cell,
  Label,
  ReferenceArea,
  ReferenceLine,
  XAxis,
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

// Orders per $10 of basket value, from $0–10 up to $190–200. A marker names
// the whole bin it falls in (`range`), not a value the bins can't pin down.
const DATA = [
  { bin: "$0", range: "$0–10", orders: 6 },
  { bin: "$10", range: "$10–20", orders: 18 },
  { bin: "$20", range: "$20–30", orders: 41 },
  { bin: "$30", range: "$30–40", orders: 72 },
  { bin: "$40", range: "$40–50", orders: 98 },
  { bin: "$50", range: "$50–60", orders: 121 },
  { bin: "$60", range: "$60–70", orders: 134 },
  { bin: "$70", range: "$70–80", orders: 128 },
  { bin: "$80", range: "$80–90", orders: 117 },
  { bin: "$90", range: "$90–100", orders: 96 },
  { bin: "$100", range: "$100–110", orders: 81 },
  { bin: "$110", range: "$110–120", orders: 64 },
  { bin: "$120", range: "$120–130", orders: 52 },
  { bin: "$130", range: "$130–140", orders: 39 },
  { bin: "$140", range: "$140–150", orders: 31 },
  { bin: "$150", range: "$150–160", orders: 24 },
  { bin: "$160", range: "$160–170", orders: 17 },
  { bin: "$170", range: "$170–180", orders: 12 },
  { bin: "$180", range: "$180–190", orders: 8 },
  { bin: "$190", range: "$190–200", orders: 5 },
];

// The free-delivery threshold, the bin its baskets start in.
const THRESHOLD = "$150";

// The bin a running share of all orders reaches, for the median and the p90.
function binAt(share: number) {
  const total = DATA.reduce((sum, d) => sum + d.orders, 0);
  let seen = 0;

  return DATA.find((d) => (seen += d.orders) >= total * share)!;
}

const MEDIAN = binAt(0.5);
const P90 = binAt(0.9);

const chartConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Median and p90 are quiet hairlines; the free-delivery threshold is the one
// accented line, and the baskets past it are shaded and coloured as a group.
function HistogramMarkersChart() {
  const past = DATA.findIndex((d) => d.bin === THRESHOLD);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Basket value</CardTitle>
        <CardDescription>
          Orders by basket value in $10 bins, Sep 1 – 25
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <BarChart
            accessibilityLayer
            data={DATA}
            margin={{ top: 20 }}
            barCategoryGap={1}
          >
            <XAxis
              dataKey="bin"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={4}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideIndicator
                  labelFormatter={(_, payload) =>
                    String(payload?.[0]?.payload?.range ?? "")
                  }
                />
              }
            />
            <ReferenceArea
              x1={THRESHOLD}
              x2={DATA.at(-1)!.bin}
              fill="var(--color-orders)"
              fillOpacity={0.08}
            />
            <Bar dataKey="orders">
              {DATA.map((d, i) => (
                <Cell
                  key={d.bin}
                  fill={
                    i >= past
                      ? "var(--color-orders)"
                      : "var(--muted-foreground)"
                  }
                  fillOpacity={i >= past ? 1 : 0.35}
                />
              ))}
            </Bar>
            <ReferenceLine
              x={MEDIAN.bin}
              stroke="var(--muted-foreground)"
              strokeDasharray="3 3"
            >
              <Label
                value={`Median ${MEDIAN.range}`}
                position="top"
                fontSize={11}
                className="fill-muted-foreground"
              />
            </ReferenceLine>
            <ReferenceLine
              x={P90.bin}
              stroke="var(--muted-foreground)"
              strokeDasharray="3 3"
            >
              <Label
                value={`p90 ${P90.range}`}
                position="top"
                fontSize={11}
                className="fill-muted-foreground"
              />
            </ReferenceLine>
            <ReferenceLine x={THRESHOLD} stroke="var(--color-orders)">
              <Label
                value={`Free delivery ${THRESHOLD}+`}
                position="insideTopRight"
                fontSize={11}
                className="fill-foreground"
              />
            </ReferenceLine>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export { HistogramMarkersChart };
