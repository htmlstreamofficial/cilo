"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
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
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Budget changes in thousands; a total restarts from zero, a step moves the running total.
const STEPS = [
  { name: "Contract", value: 1200, total: true },
  { name: "Change order 1", value: 80 },
  { name: "Change order 2", value: 45 },
  { name: "Credit", value: -30 },
  { name: "Allowance", value: 25 },
  { name: "Projected", value: 1320, total: true },
];

type Kind = "total" | "increase" | "decrease";

const chartConfig = {
  amount: { label: "Amount" },
  total: { label: "Total", color: "var(--chart-1)" },
  increase: { label: "Increase", color: "var(--chart-2)" },
  decrease: { label: "Decrease", color: "var(--destructive)" },
} satisfies ChartConfig;

// Each step floats on an invisible base series stacked under it, so a bar
// starts where the running total left off; its label and tooltip carry the sign.
const DATA = STEPS.reduce<{
  rows: {
    name: string;
    base: number;
    amount: number;
    signed: string;
    kind: Kind;
  }[];
  run: number;
}>(
  ({ rows, run }, step) => {
    if (step.total) {
      return {
        rows: [
          ...rows,
          {
            name: step.name,
            base: 0,
            amount: step.value,
            signed: step.value.toLocaleString("en-US"),
            kind: "total",
          },
        ],
        run: step.value,
      };
    }
    const next = run + step.value;
    const kind: Kind = step.value < 0 ? "decrease" : "increase";

    return {
      rows: [
        ...rows,
        {
          name: step.name,
          base: Math.min(run, next),
          amount: Math.abs(step.value),
          signed: `${step.value < 0 ? "−" : "+"}${Math.abs(step.value)}`,
          kind,
        },
      ],
      run: next,
    };
  },
  { rows: [], run: 0 },
).rows;

function WaterfallChart() {
  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Budget bridge</CardTitle>
        <CardDescription>
          From the contract to the projected total, in thousands of dollars
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-64 w-full"
        >
          <BarChart
            accessibilityLayer
            data={DATA}
            layout="vertical"
            margin={{ right: 44 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              type="category"
              dataKey="name"
              tickLine={false}
              axisLine={false}
              width={120}
              interval={0}
            />
            <XAxis
              type="number"
              tickLine={false}
              axisLine={false}
              domain={[0, "auto"]}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideIndicator
                  formatter={(_, __, item) => {
                    const row = item.payload as (typeof DATA)[number];

                    return `${chartConfig[row.kind].label} ${row.signed}`;
                  }}
                />
              }
            />
            <Bar
              dataKey="base"
              stackId="bridge"
              fill="transparent"
              tooltipType="none"
            />
            <Bar dataKey="amount" stackId="bridge" radius={4}>
              {DATA.map((row) => (
                <Cell key={row.name} fill={`var(--color-${row.kind})`} />
              ))}
              <LabelList
                dataKey="signed"
                position="right"
                offset={6}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export { WaterfallChart };
