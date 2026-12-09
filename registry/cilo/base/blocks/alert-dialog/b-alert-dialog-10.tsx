"use client";

import * as React from "react";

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
import { Spinner } from "@/components/ui/spinner";

type Phase = "ready" | "deleting" | "failed";

// The dialog stays with the decision until the delete resolves: nothing can be
// confirmed twice or dismissed mid-way, and a known failure keeps it open.
function PendingFailureAlertDialog() {
  const [open, setOpen] = React.useState(false);
  const [phase, setPhase] = React.useState<Phase>("ready");
  const [deleted, setDeleted] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const attempts = React.useRef(0);
  const confirmed = React.useRef(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const heading = React.useRef<HTMLHeadingElement>(null);
  const busy = phase === "deleting";

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function remove() {
    attempts.current += 1;
    const attempt = attempts.current;
    setPhase("deleting");
    timer.current = setTimeout(() => {
      // The demo's first delete is refused, as a server would during an export.
      if (attempt === 1) {
        setPhase("failed");
        return;
      }

      confirmed.current = true;
      setOpen(false);
    }, 1200);
  }

  // The row that opened the dialog is gone, so focus goes to the list heading.
  function finish(isOpen: boolean) {
    if (isOpen || !confirmed.current) return;
    confirmed.current = false;
    setDeleted(true);
    setStatus("Workspace Atlas deleted.");
    heading.current?.focus();
  }

  return (
    <section className="flex w-full max-w-sm flex-col gap-2">
      <h3
        ref={heading}
        tabIndex={-1}
        className="text-sm font-medium outline-none"
      >
        Workspaces
      </h3>
      {deleted ? (
        <p className="text-sm text-muted-foreground">No workspaces left.</p>
      ) : (
        <div className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
          <span>Atlas · 14 projects</span>
          <AlertDialog
            open={open}
            onOpenChange={(next, details) => {
              if (!next && busy) {
                details.cancel();
                return;
              }
              setOpen(next);
              if (next) setPhase("ready");
            }}
            onOpenChangeComplete={finish}
          >
            <AlertDialogTrigger
              render={<Button variant="ghost" size="sm" />}
              aria-label="Delete Atlas"
            >
              Delete
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete workspace Atlas?</AlertDialogTitle>
                <AlertDialogDescription>
                  Its 14 projects and their files are deleted for everyone. This
                  can&apos;t be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              {busy && (
                <p className="text-sm text-muted-foreground">
                  Deleting Atlas. This closes when the delete finishes.
                </p>
              )}
              {phase === "failed" && (
                <p role="alert" className="text-sm text-destructive">
                  Couldn&apos;t delete Atlas: an export is still running.
                  Nothing was deleted.
                </p>
              )}
              <AlertDialogFooter>
                <AlertDialogCancel disabled={busy}>
                  Keep workspace
                </AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  disabled={busy}
                  onClick={remove}
                >
                  {busy ? (
                    <>
                      <Spinner data-icon="inline-start" />
                      Deleting…
                    </>
                  ) : phase === "failed" ? (
                    "Try again"
                  ) : (
                    "Delete workspace"
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
      <p role="status" className="text-xs text-muted-foreground">
        {status}
      </p>
    </section>
  );
}

export { PendingFailureAlertDialog };
