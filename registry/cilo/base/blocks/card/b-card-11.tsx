"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SUBTOTAL = 142;
const DELIVERY_FREE_OVER = 150;
const DELIVERY = 9.5;
const TAX_RATE = 0.0825;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Each charge says why it is what it is in its label; the total is ruled off
// and set heavier, and the card that paid is its brand and last four digits.
function OrderSummaryCard() {
  const delivery = SUBTOTAL >= DELIVERY_FREE_OVER ? 0 : DELIVERY;
  const tax = Math.round(SUBTOTAL * TAX_RATE * 100) / 100;
  const lines = [
    { label: "Subtotal, 3 items", amount: SUBTOTAL },
    {
      label: "Delivery, free over $150",
      amount: delivery,
    },
    { label: "Sales tax 8.25%", amount: tax },
  ];
  const total = lines.reduce((sum, line) => sum + line.amount, 0);

  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
        <CardDescription>#1617 · placed Sep 25</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-2 text-sm">
          {lines.map((line) => (
            <div key={line.label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{line.label}</dt>
              <dd className="tabular-nums">{money.format(line.amount)}</dd>
            </div>
          ))}
          <div className="mt-1 flex justify-between gap-4 border-t pt-3 font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{money.format(total)}</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter className="gap-2">
        <IconPlaceholder
          lucide="CreditCardIcon"
          hugeicons="CreditCardIcon"
          phosphor="CreditCardIcon"
          tabler="IconCreditCard"
          remixicon="RiBankCardLine"
          className="size-4 text-muted-foreground"
        />
        <span className="text-sm">
          Visa{" "}
          <span className="text-muted-foreground">
            <span aria-hidden="true">···· </span>
            <span className="sr-only">ending in </span>
            4242
          </span>
        </span>
      </CardFooter>
    </Card>
  );
}

export { OrderSummaryCard };
