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

// Deleting offers the safer outcome beside it: Archive keeps the project one
// click away. Each response closes the dialog and the outcome is announced.
function AlertDialogWithAlternative() {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState<"active" | "archived" | "deleted">(
    "active",
  );

  function resolve(next: "archived" | "deleted") {
    setStatus(next);
    setOpen(false);
  }

  return (
    <div className="flex items-center gap-4">
      <p aria-live="polite" className="text-sm">
        Harlow site survey{" "}
        {status !== "active" && (
          <span className="text-muted-foreground">({status})</span>
        )}
      </p>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger
          render={<Button variant="outline" disabled={status === "deleted"} />}
        >
          Delete
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Harlow site survey?</AlertDialogTitle>
            <AlertDialogDescription>
              It leaves the sidebar, search and the start page. Runs it already
              made stay in Activity. Archive it instead to keep it one click
              away.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="outline"
              onClick={() => resolve("archived")}
            >
              Archive
            </AlertDialogAction>
            <AlertDialogAction
              variant="destructive"
              onClick={() => resolve("deleted")}
            >
              Delete project
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { AlertDialogWithAlternative };
