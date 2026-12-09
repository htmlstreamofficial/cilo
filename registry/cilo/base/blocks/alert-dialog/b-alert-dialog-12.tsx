"use client";

import * as React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type Route = "restore" | "leave" | null;

// Staying on a deleted document is impossible, so there is no Cancel and Escape
// is refused; each route says what happens to the edits not yet saved.
function BlockedContinuationAlertDialog() {
  const [open, setOpen] = React.useState(false);
  const [left, setLeft] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const route = React.useRef<Route>(null);
  const title = React.useRef<HTMLHeadingElement>(null);
  const editor = React.useRef<HTMLTextAreaElement>(null);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const id = React.useId();

  function choose(next: Route) {
    route.current = next;
    setOpen(false);
  }

  // Focus follows the chosen route once the dialog has closed.
  function finish(isOpen: boolean) {
    if (isOpen) return;
    if (route.current === "restore") {
      setStatus("Atlas notes restored.");
      editor.current?.focus();
    }
    if (route.current === "leave") {
      setLeft(true);
      setStatus("");
    }
    route.current = null;
  }

  React.useEffect(() => {
    if (left) heading.current?.focus();
  }, [left]);

  if (left) {
    return (
      <section className="flex w-full max-w-md flex-col gap-2 text-sm">
        <h3 ref={heading} tabIndex={-1} className="font-medium outline-none">
          Documents
        </h3>
        <p className="text-muted-foreground">
          Atlas notes was deleted by Ana Ruiz. Your unsaved edits were not kept.
        </p>
      </section>
    );
  }

  return (
    <section className="flex w-full max-w-md flex-col gap-3 text-sm">
      <Field>
        <FieldLabel htmlFor={id}>Atlas notes</FieldLabel>
        <Textarea
          ref={editor}
          id={id}
          defaultValue="Kickoff moved to Thursday. Ana owns the site survey."
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          Simulate deletion
        </Button>
        <p role="status" className="text-muted-foreground">
          {status}
        </p>
      </div>
      <AlertDialog
        open={open}
        onOpenChange={(next, details) => {
          if (!next && details.reason === "escape-key") {
            details.cancel();
            return;
          }
          setOpen(next);
        }}
        onOpenChangeComplete={finish}
      >
        <AlertDialogContent initialFocus={title}>
          <AlertDialogHeader>
            <AlertDialogTitle ref={title} tabIndex={-1}>
              Ana Ruiz deleted &quot;Atlas notes&quot;
            </AlertDialogTitle>
            <AlertDialogDescription>
              You can&apos;t keep editing a deleted document. Restore it to
              continue with your unsaved edits, or leave and lose them. This
              can&apos;t be closed without choosing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              variant="outline"
              onClick={() => choose("leave")}
            >
              Leave and lose edits
            </AlertDialogAction>
            <AlertDialogAction onClick={() => choose("restore")}>
              Restore document
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

export { BlockedContinuationAlertDialog };
