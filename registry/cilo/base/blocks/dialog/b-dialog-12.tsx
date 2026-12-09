"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// The whole popup scrolls within the viewport, so on a short screen or with large
// text the start, the end and Got it stay reachable; reading starts at the top.
function ReadingDialog() {
  const id = React.useId();
  const popupRef = React.useRef<HTMLDivElement>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        What&apos;s new
      </DialogTrigger>
      <DialogContent
        ref={popupRef}
        initialFocus={popupRef}
        className="max-h-11/12 overflow-y-auto sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle>What&apos;s new in 4.2</DialogTitle>
          <DialogDescription>
            Three changes to how orders sync.
          </DialogDescription>
        </DialogHeader>
        <section aria-labelledby={`${id}-sync`} className="flex flex-col gap-2">
          <h3 id={`${id}-sync`} className="font-medium">
            Faster sync
          </h3>
          <p>
            Orders now reach your dashboard within a minute of checkout instead
            of five. Stock levels follow the same schedule, so a product that
            sells out stops showing as available almost at once.
          </p>
        </section>
        <section
          aria-labelledby={`${id}-refunds`}
          className="flex flex-col gap-2"
        >
          <h3 id={`${id}-refunds`} className="font-medium">
            Partial refunds
          </h3>
          <p>
            Refund one line of an order without cancelling the rest. The
            customer gets one email listing what was refunded and what still
            ships.
          </p>
          <ul className="flex list-disc flex-col gap-1 ps-5">
            <li>Shipping is refunded only when every line is.</li>
            <li>Discounts are split across lines by price.</li>
            <li>Refunds to a gift card stay on that card.</li>
          </ul>
        </section>
        <section
          aria-labelledby={`${id}-removed`}
          className="flex flex-col gap-2"
        >
          <h3 id={`${id}-removed`} className="font-medium">
            Removed
          </h3>
          <p>
            The legacy CSV export is gone. Exports now come from Reports, where
            you can pick the columns and the date range before downloading.
            Saved exports from the old screen keep working until December 1.
          </p>
        </section>
        <DialogFooter>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { ReadingDialog };
