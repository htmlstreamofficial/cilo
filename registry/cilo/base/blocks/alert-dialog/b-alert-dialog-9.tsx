"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const NAMED = ["Maya Chen", "Dana Reyes", "Priya Shah"];
const COUNT = 42;

// A send is final: the dialog shows who gets it and the message itself, focus
// starts on the title; once sent, the trigger says so and stays off.
function SendPreviewAlertDialog() {
  const title = React.useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger
          render={<Button variant="outline" disabled={sent} />}
        >
          {sent ? (
            <>
              <IconPlaceholder
                lucide="CheckIcon"
                tabler="IconCheck"
                hugeicons="Tick02Icon"
                phosphor="CheckIcon"
                remixicon="RiCheckLine"
                data-icon="inline-start"
              />
              Sent to {COUNT}
            </>
          ) : (
            <>Offer 15% off to {COUNT}</>
          )}
        </AlertDialogTrigger>
        <AlertDialogContent initialFocus={title}>
          <AlertDialogHeader>
            <AlertDialogTitle ref={title} tabIndex={-1}>
              Offer 15% off to {COUNT} repeat customers
            </AlertDialogTitle>
            <AlertDialogDescription>
              {NAMED.join(", ")} and {COUNT - NAMED.length} more who have not
              ordered since June.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="rounded-md border p-3 text-sm">
            <p className="text-muted-foreground">What they get</p>
            <p className="mt-1">
              It has been a while since your last order, so here is 15% off the
              next one.
            </p>
            <p className="mt-2 text-muted-foreground">
              Code <code className="font-mono text-foreground">COMEBACK15</code>
              , good to October 31
            </p>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Not now</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setSent(true);
                setOpen(false);
              }}
            >
              Send to {COUNT}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p aria-live="polite" className="text-muted-foreground">
        {sent ? `15% off sent to ${COUNT} customers, code COMEBACK15.` : null}
      </p>
    </div>
  );
}

export { SendPreviewAlertDialog };
