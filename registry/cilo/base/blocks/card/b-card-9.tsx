"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

const AGAINST = "Aug 24";

const FACTS = [
  {
    label: "Revenue",
    value: "$12,480",
    change: 62.6,
    mark: (
      <IconPlaceholder
        lucide="BanknoteIcon"
        hugeicons="Money01Icon"
        phosphor="MoneyIcon"
        tabler="IconCash"
        remixicon="RiMoneyDollarBoxLine"
      />
    ),
  },
  {
    label: "Orders",
    value: "214",
    change: 41.7,
    mark: (
      <IconPlaceholder
        lucide="ShoppingBagIcon"
        hugeicons="ShoppingBag01Icon"
        phosphor="ShoppingBagIcon"
        tabler="IconShoppingBag"
        remixicon="RiShoppingBagLine"
      />
    ),
  },
  {
    label: "Average basket",
    value: "$58.30",
    change: -8.3,
    mark: (
      <IconPlaceholder
        lucide="ShoppingCartIcon"
        hugeicons="ShoppingCart01Icon"
        phosphor="ShoppingCartIcon"
        tabler="IconShoppingCart"
        remixicon="RiShoppingCartLine"
      />
    ),
  },
];

// One small card per fact a merchant asks of a day; each change names the day
// it is set against, so "+62.6%" cannot be read as that day's own change.
function FactTiles() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      {FACTS.map((fact) => (
        <Card key={fact.label} size="sm">
          <CardHeader>
            <CardDescription>{fact.label}</CardDescription>
            <CardAction aria-hidden="true">
              <span className="text-muted-foreground">{fact.mark}</span>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-medium tabular-nums">
                {fact.value}
              </span>
              <span
                className={cn(
                  "text-sm tabular-nums",
                  fact.change >= 0 ? "text-success" : "text-destructive",
                )}
              >
                {fact.change >= 0 ? "+" : "−"}
                {Math.abs(fact.change)}% vs {AGAINST}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export { FactTiles };
