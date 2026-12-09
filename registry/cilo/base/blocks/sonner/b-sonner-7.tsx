"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const EXPORT_ID = "export-september-invoices";
const FILE_NAME = "invoices-2026-09.csv";

// The toast closes or swaps its action under the focused button; land on the page control.
function focusFromToast(target: HTMLElement | null) {
  const active = document.activeElement;
  if (
    !active ||
    active === document.body ||
    active.closest("[data-sonner-toaster]")
  ) {
    target?.focus();
  }
}

// Stand-in for the real export request: the first attempt times out, a retry succeeds.
function requestExport(attempt: number) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(
      () =>
        attempt === 1
          ? reject(
              new Error(
                "The server took too long to answer. Nothing was saved.",
              ),
            )
          : resolve(),
      1500,
    ),
  );
}

// One toast id carries the whole operation: loading, then success or a failure with Retry.
function SonnerRetryInPlace() {
  const [pending, setPending] = React.useState(false);
  const [exported, setExported] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const busy = React.useRef(false);
  const attempts = React.useRef(0);

  async function run() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    attempts.current += 1;
    toast.loading("Exporting September invoices…", {
      id: EXPORT_ID,
      description: undefined,
      action: undefined,
    });
    try {
      await requestExport(attempts.current);
      setExported(true);
      toast.success("September invoices exported", {
        id: EXPORT_ID,
        description: `${FILE_NAME} is in Exports.`,
      });
    } catch (error) {
      toast.error("September invoices weren't exported", {
        id: EXPORT_ID,
        description: error instanceof Error ? error.message : undefined,
        action: {
          label: "Retry",
          onClick: (event) => {
            // Keep the toast so the retry updates it instead of raising a second one.
            event.preventDefault();
            focusFromToast(trigger.current);
            void run();
          },
        },
      });
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        ref={trigger}
        variant="outline"
        disabled={pending}
        onClick={() => void run()}
      >
        Export Invoices
      </Button>
      <p className="text-sm text-muted-foreground">
        {exported ? `Last export: ${FILE_NAME}` : "No export yet."}
      </p>
    </div>
  );
}

export { SonnerRetryInPlace };
