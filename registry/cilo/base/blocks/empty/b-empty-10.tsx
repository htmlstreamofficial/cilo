"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

type Invoice = { id: string; customer: string; total: string };

const INVOICES: Invoice[] = [
  { id: "INV-1042", customer: "Northwind", total: "$1,280.00" },
  { id: "INV-1043", customer: "Halden & Co", total: "$640.00" },
];

// Demo service: the first retry fails again, the second one answers.
function demoLoad(attempt: number) {
  return new Promise<Invoice[]>((resolve, reject) =>
    setTimeout(
      () => (attempt === 1 ? reject(new Error("timeout")) : resolve(INVOICES)),
      600,
    ),
  );
}

type Status = "failed" | "retrying" | "empty" | "ready";

// A failed load never claims the list is empty: Retry is disabled while it runs,
// and only an answer from the service can show invoices or "No invoices yet".
function CouldntLoadEmpty({
  load = demoLoad,
  onCreate,
}: {
  load?: (attempt: number) => Promise<Invoice[]>;
  onCreate?: () => void;
}) {
  const [status, setStatus] = React.useState<Status>("failed");
  const [invoices, setInvoices] = React.useState<Invoice[]>([]);
  const [lastTry, setLastTry] = React.useState("14:02");
  const [announce, setAnnounce] = React.useState("");
  const [failedAgain, setFailedAgain] = React.useState(false);
  const attempt = React.useRef(0);
  const settled = React.useRef(false);

  async function retry() {
    if (status === "retrying") return;
    attempt.current += 1;
    const current = attempt.current;
    setStatus("retrying");
    setAnnounce("Retrying");
    try {
      const result = await load(current);
      if (current !== attempt.current) return;
      settled.current = true;
      setInvoices(result);
      setStatus(result.length ? "ready" : "empty");
      setAnnounce(
        result.length
          ? `${result.length} ${result.length === 1 ? "invoice" : "invoices"} loaded`
          : "Loaded, nothing to show",
      );
    } catch {
      if (current !== attempt.current) return;
      setLastTry(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
      setFailedAgain(true);
      setStatus("failed");
      setAnnounce("Still couldn't load invoices");
    }
  }

  const focusOnArrival = (node: HTMLElement | null) => {
    if (!node || !settled.current) return;
    settled.current = false;
    node.focus();
  };

  return (
    <div className="flex w-full max-w-sm flex-col">
      <p role="status" className="sr-only">
        {announce}
      </p>
      {status === "ready" ? (
        <ul
          ref={focusOnArrival}
          tabIndex={-1}
          aria-label={`Invoices, ${invoices.length}`}
          className="flex flex-col divide-y rounded-lg border text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {invoices.map((invoice) => (
            <li key={invoice.id} className="flex gap-3 px-3 py-2">
              <span>{invoice.id}</span>
              <span className="flex-1 text-muted-foreground">
                {invoice.customer}
              </span>
              <span className="tabular-nums">{invoice.total}</span>
            </li>
          ))}
        </ul>
      ) : status === "empty" ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>No invoices yet</EmptyTitle>
            <EmptyDescription>
              The billing service answered: there are no invoices to show.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button ref={focusOnArrival} onClick={onCreate}>
              Create invoice
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="CircleAlertIcon"
                tabler="IconAlertCircle"
                hugeicons="AlertCircleIcon"
                phosphor="WarningCircleIcon"
                remixicon="RiErrorWarningLine"
              />
            </EmptyMedia>
            <EmptyTitle>Couldn&apos;t load invoices</EmptyTitle>
            <EmptyDescription>
              {!failedAgain
                ? "The billing service didn't answer, so we can't tell whether there are any."
                : "The billing service still isn't answering. Nothing was changed."}{" "}
              Last try {lastTry}.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={retry} disabled={status === "retrying"}>
              {status === "retrying" ? "Retrying…" : "Retry"}
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}

export { CouldntLoadEmpty };
