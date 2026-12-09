"use client";

import * as React from "react";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";

const ORDERS = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    stage: "Packing",
    items: ["Stoneware mug ×2", "Ramen bowl"],
    total: "$128.00",
  },
  {
    id: "#1616",
    customer: "Tom Achebe",
    stage: "On the road",
    items: ["Dinner plate ×4"],
    total: "$264.50",
  },
  {
    id: "#1615",
    customer: "Priya Nair",
    stage: "On the road",
    items: ["Salad bowl", "Espresso cup ×2"],
    total: "$212.00",
  },
];

// The rows are buttons that choose what the panel shows, not links: the open
// row carries aria-current and a start bar, the same mark a nav uses for "here".
function SelectionDetailItem() {
  const [open, setOpen] = React.useState(ORDERS[0]!.id);
  const order = ORDERS.find((o) => o.id === open)!;

  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-[16rem_1fr]">
      <ItemGroup aria-label="Order queue">
        {ORDERS.map((o) => (
          // ItemGroup is a list and a button cannot be its item, so each row is wrapped.
          <div key={o.id} role="listitem">
            <Item
              size="sm"
              variant={o.id === open ? "muted" : "default"}
              aria-current={o.id === open ? "true" : undefined}
              className="relative"
              render={<button type="button" onClick={() => setOpen(o.id)} />}
            >
              {o.id === open && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2 start-0 w-0.5 rounded-full bg-primary"
                />
              )}
              <ItemContent>
                <ItemTitle>{o.customer}</ItemTitle>
                <ItemDescription>
                  {o.id} · {o.stage}
                </ItemDescription>
              </ItemContent>
            </Item>
          </div>
        ))}
      </ItemGroup>
      <section
        aria-label={`Order ${order.id}`}
        className="flex flex-col gap-3 rounded-lg border p-4"
      >
        <div>
          <h3 className="font-medium">{order.customer}</h3>
          <p className="text-sm text-muted-foreground">
            {order.id} · {order.stage}
          </p>
        </div>
        <ul className="flex flex-col gap-1 text-sm">
          {order.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-auto border-t pt-3 text-sm font-medium">
          Total {order.total}
        </p>
      </section>
    </div>
  );
}

export { SelectionDetailItem };
