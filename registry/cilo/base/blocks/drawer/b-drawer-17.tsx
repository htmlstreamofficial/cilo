"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const LOAD_MS = 1200;

const order = {
  customer: "Grace H.",
  placed: "12 March 2026",
  items: ["Linen shirt", "Canvas tote", "Wool scarf"],
  total: "$129.00",
};

type Load = { status: "loading" } | { status: "failed" } | { status: "ready" };

// The demo's service fails every odd attempt, so Retry has something to do.
function fetchOrder(attempt: number) {
  const fails = attempt % 2 === 1;

  return new Promise<void>((resolve, reject) =>
    setTimeout(
      () => (fails ? reject(new Error("offline")) : resolve()),
      LOAD_MS,
    ),
  );
}

// The title and the exits stay while the details load; a reply that lands
// after the drawer closed belongs to a request nobody waits for and is dropped.
function LoadingDrawer() {
  const [load, setLoad] = React.useState<Load>({ status: "loading" });
  const request = React.useRef(0);
  const attempts = React.useRef(0);

  function start() {
    const id = ++request.current;
    setLoad({ status: "loading" });
    attempts.current += 1;
    fetchOrder(attempts.current).then(
      () => id === request.current && setLoad({ status: "ready" }),
      () => id === request.current && setLoad({ status: "failed" }),
    );
  }

  return (
    <Drawer
      swipeDirection="right"
      onOpenChange={(open) => {
        if (open) {
          start();
        } else {
          request.current += 1;
        }
      }}
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        View order #1042
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Order #1042</DrawerTitle>
          <DrawerDescription>Details from the order service.</DrawerDescription>
        </DrawerHeader>
        <div
          aria-busy={load.status === "loading"}
          className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 text-sm"
        >
          <p
            role="status"
            className={cn(
              load.status === "loading" ? "text-muted-foreground" : "sr-only",
            )}
          >
            {load.status === "loading" ? "Loading order details…" : ""}
          </p>
          {load.status === "failed" ? (
            <div role="alert" className="flex flex-col items-start gap-2">
              <p>Couldn&apos;t load this order. Nothing was changed.</p>
              <Button variant="outline" size="sm" onClick={start}>
                Retry
              </Button>
            </div>
          ) : null}
          {load.status === "ready" ? (
            <dl className="grid grid-cols-2 gap-2">
              <dt className="text-muted-foreground">Customer</dt>
              <dd>{order.customer}</dd>
              <dt className="text-muted-foreground">Placed</dt>
              <dd>{order.placed}</dd>
              <dt className="text-muted-foreground">Items</dt>
              <dd>{order.items.join(", ")}</dd>
              <dt className="text-muted-foreground">Total</dt>
              <dd>{order.total}</dd>
            </dl>
          ) : null}
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export { LoadingDrawer };
