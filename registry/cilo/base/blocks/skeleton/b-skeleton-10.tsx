"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type Invoice = { id: string; customer: string; amount: string };

// A stand-in for the request; this account has sent no invoices yet.
function loadInvoices(done: (invoices: Invoice[]) => void) {
  return setTimeout(() => done([]), 1200);
}

// The heading and its action are known before the data, so only the body waits;
// a confirmed empty answer explains the absence instead of leaving the shapes.
function KnownHeaderEmptyResult() {
  const [invoices, setInvoices] = React.useState<Invoice[] | null>(null);
  const headingId = React.useId();

  React.useEffect(() => {
    const timer = loadInvoices(setInvoices);

    return () => clearTimeout(timer);
  }, []);

  const loading = invoices === null;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="font-semibold">
          Invoices
        </h2>
        <Button size="sm">New invoice</Button>
      </div>
      <div aria-busy={loading} className="flex flex-col gap-3">
        <p role="status" className="sr-only">
          {loading ? "Loading invoices" : "Invoices loaded"}
        </p>
        {loading && (
          <div aria-hidden="true" className="flex flex-col gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {invoices?.length === 0 && (
          <div className="flex flex-col items-center gap-1 py-6 text-center">
            <p className="text-sm font-medium">No invoices yet</p>
            <p className="text-sm text-muted-foreground">
              Invoices you send will show up here.
            </p>
          </div>
        )}
        {invoices && invoices.length > 0 && (
          <ul className="flex flex-col divide-y text-sm">
            {invoices.map((invoice) => (
              <li key={invoice.id} className="flex justify-between py-2">
                <span>{invoice.customer}</span>
                <span className="tabular-nums">{invoice.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export { KnownHeaderEmptyResult };
