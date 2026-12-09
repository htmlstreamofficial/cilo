"use client";

import * as React from "react";
import { Pie, PieChart } from "recharts";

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

// September 2026 spend in USD, twelve categories ranked by amount: the four
// largest are drawn, the other eight fold into one Other slice.
const HEAD = [
  { key: "rent", amount: 8400, fill: "var(--color-rent)" },
  { key: "payroll", amount: 5500, fill: "var(--color-payroll)" },
  { key: "shipping", amount: 4000, fill: "var(--color-shipping)" },
  { key: "software", amount: 2500, fill: "var(--color-software)" },
] as const;
const TAIL = [
  { key: "marketing", label: "Marketing", amount: 1200 },
  { key: "travel", label: "Travel", amount: 900 },
  { key: "utilities", label: "Utilities", amount: 650 },
  { key: "insurance", label: "Insurance", amount: 600 },
  { key: "officeSupplies", label: "Office supplies", amount: 420 },
  { key: "training", label: "Training", amount: 300 },
  { key: "meals", label: "Meals", amount: 250 },
  { key: "bankFees", label: "Bank fees", amount: 180 },
];
const TOTAL = [...HEAD, ...TAIL].reduce((sum, item) => sum + item.amount, 0);
const OTHER = TAIL.reduce((sum, item) => sum + item.amount, 0);

// The head takes --chart-1…4 by rank and Other the fifth token, so the pie
// never needs more colours than shadcn's chart palette has.
const chartConfig = {
  amount: { label: "Spend" },
  rent: { label: "Rent", color: "var(--chart-1)" },
  payroll: { label: "Payroll", color: "var(--chart-2)" },
  shipping: { label: "Shipping", color: "var(--chart-3)" },
  software: { label: "Software", color: "var(--chart-4)" },
  other: { label: "Other (8 categories)", color: "var(--chart-5)" },
} satisfies ChartConfig;

const SLICES = [
  ...HEAD,
  { key: "other", amount: OTHER, fill: "var(--color-other)" },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const CAPTION = `Rent, Payroll, Shipping, and Software are ${percent.format(
  (TOTAL - OTHER) / TOTAL,
)} of September's ${money.format(TOTAL)}; the 8 smaller categories make up the other ${percent.format(
  OTHER / TOTAL,
)}.`;

function Swatch({ color }: { color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-2.5 shrink-0 rounded-xs bg-(--color-swatch)"
      style={{ "--color-swatch": color } as React.CSSProperties}
    />
  );
}

function Values({ amount }: { amount: number }) {
  return (
    <>
      <span className="tabular-nums">{money.format(amount)}</span>
      <span className="w-12 text-end text-muted-foreground tabular-nums">
        {percent.format(amount / TOTAL)}
      </span>
    </>
  );
}

// The pie draws the four largest categories and one Other slice; the list keeps
// every exact amount, and the Other row discloses what it folds in.
function LongTailPieChart() {
  const titleId = React.useId();
  const tailId = React.useId();
  const [showAll, setShowAll] = React.useState(false);

  return (
    <Card role="region" aria-labelledby={titleId} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle id={titleId}>Spend by category</CardTitle>
        <CardDescription>
          September 2026, USD, {money.format(TOTAL)} across 12 categories
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square w-full max-w-48"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent nameKey="key" hideLabel />}
              />
              <Pie data={SLICES} dataKey="amount" nameKey="key" />
            </PieChart>
          </ChartContainer>
          <ul className="flex flex-col gap-2 text-sm">
            {HEAD.map((item) => (
              <li key={item.key} className="flex items-center gap-2">
                <Swatch color={chartConfig[item.key].color} />
                <span className="flex-1">{chartConfig[item.key].label}</span>
                <Values amount={item.amount} />
              </li>
            ))}
            <li className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Swatch color={chartConfig.other.color} />
                <span className="flex-1">{chartConfig.other.label}</span>
                <Values amount={OTHER} />
              </div>
              <div className="ps-4.5">
                <Button
                  variant="outline"
                  size="sm"
                  aria-expanded={showAll}
                  aria-controls={tailId}
                  onClick={() => setShowAll((open) => !open)}
                >
                  {showAll ? "Hide" : "Show"} the 8 categories in Other
                </Button>
              </div>
              <ul
                id={tailId}
                hidden={!showAll}
                className="flex flex-col gap-2 ps-4.5"
              >
                {TAIL.map((item) => (
                  <li key={item.key} className="flex items-center gap-2">
                    <span className="flex-1">{item.label}</span>
                    <Values amount={item.amount} />
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <p className="text-sm text-muted-foreground">{CAPTION}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export { LongTailPieChart };
