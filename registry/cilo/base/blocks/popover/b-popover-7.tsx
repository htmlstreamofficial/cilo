"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const CHARGES = [
  { label: "Subtotal", value: "$48.00" },
  { label: "Shipping", value: "$5.00" },
];
const TOTAL = "$53.00";

// Cancel takes focus first. The refund lands only after the popup finishes
// closing, then the outcome replaces the trigger and takes focus.
function PopoverConfirm() {
  const [open, setOpen] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const approved = React.useRef(false);
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  const resultRef = React.useRef<HTMLParagraphElement>(null);

  React.useEffect(() => {
    if (done) resultRef.current?.focus();
  }, [done]);

  if (done) {
    return (
      <p
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="text-sm outline-none"
      >
        {TOTAL} refunded for order #1042.
      </p>
    );
  }

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen && approved.current) setDone(true);
      }}
    >
      <PopoverTrigger render={<Button variant="outline" />}>
        Refund order
      </PopoverTrigger>
      <PopoverContent align="start" initialFocus={cancelRef}>
        <PopoverHeader>
          <PopoverTitle>Refund order #1042</PopoverTitle>
          <PopoverDescription>
            The customer gets {TOTAL} back. This cannot be undone.
          </PopoverDescription>
        </PopoverHeader>
        <dl className="grid grid-cols-2 gap-y-1 text-sm">
          {CHARGES.map((charge) => (
            <React.Fragment key={charge.label}>
              <dt className="text-muted-foreground">{charge.label}</dt>
              <dd className="text-end tabular-nums">{charge.value}</dd>
            </React.Fragment>
          ))}
          <dt className="font-medium">Total</dt>
          <dd className="text-end font-medium tabular-nums">{TOTAL}</dd>
        </dl>
        {/* Equal halves while both labels fit; a long label wraps to full rows. */}
        <div className="flex flex-wrap gap-2">
          <Button
            ref={cancelRef}
            variant="outline"
            className="flex-1"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              approved.current = true;
              setOpen(false);
            }}
          >
            Confirm refund
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { PopoverConfirm };
