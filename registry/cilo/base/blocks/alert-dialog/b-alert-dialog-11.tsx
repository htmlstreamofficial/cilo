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
} from "@/components/ui/alert-dialog";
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
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Closing the edit dialog with changes asks first; Keep editing and Escape go
// back to the form as typed, Discard closes both, and a clean form just closes.
function UnsavedChangesAlertDialog() {
  const [saved, setSaved] = React.useState("Maya Lin");
  const [name, setName] = React.useState(saved);
  const [open, setOpen] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const keepEditing = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const dirty = name !== saved;

  function save(event: React.FormEvent) {
    event.preventDefault();
    setSaved(name);
    setStatus("Profile saved.");
    setOpen(false);
  }

  function discard() {
    setConfirming(false);
    setName(saved);
    setOpen(false);
  }

  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <Dialog
        open={open}
        onOpenChange={(next, details) => {
          if (!next && dirty) {
            details.cancel();
            setConfirming(true);
            return;
          }
          setOpen(next);
          if (next) setStatus("");
        }}
      >
        <DialogTrigger render={<Button variant="outline" />}>
          Edit profile
        </DialogTrigger>
        <DialogContent>
          <form onSubmit={save} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                This is how your name appears to your team.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor={id}>Display name</FieldLabel>
              <Input
                id={id}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" type="button" />}>
                Cancel
              </DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
          <AlertDialog open={confirming} onOpenChange={setConfirming}>
            <AlertDialogContent initialFocus={keepEditing}>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Discard changes to your profile?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Your edit to Display name hasn&apos;t been saved.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel ref={keepEditing}>
                  Keep editing
                </AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={discard}>
                  Discard
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { UnsavedChangesAlertDialog };
