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
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// On save, focus goes to the row made or changed rather than back to "New code",
// whose button reopens the dialog as an edit; a taken name keeps it open instead.
function FinalFocusDialog() {
  const id = React.useId();
  const [codes, setCodes] = React.useState(["SAVE20", "WELCOME10"]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState("");
  const saved = React.useRef<string | null>(null);

  const rowId = (code: string) => `${id}-${code}`;

  const start = (code: string | null) => {
    setEditing(code);
    setDraft(code ?? "");
    setError("");
    saved.current = null;
    setOpen(true);
  };

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const code = draft.trim().toUpperCase();
    if (!code) return;
    if (code !== editing && codes.includes(code)) {
      setError(`${code} already exists.`);
      return;
    }
    setCodes((current) =>
      editing
        ? current.map((c) => (c === editing ? code : c))
        : [...current, code],
    );
    saved.current = code;
    setOpen(false);
  };

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <ul className="flex flex-col divide-y rounded-lg border">
        {codes.map((code) => (
          <li key={code} className="flex items-center px-3 py-1.5">
            <span className="flex-1 font-mono text-sm">{code}</span>
            <Button
              id={rowId(code)}
              variant="ghost"
              size="sm"
              aria-label={`Edit ${code}`}
              onClick={() => start(code)}
            >
              Edit
            </Button>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        className="self-start"
        onClick={() => start(null)}
      >
        New code
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="sm:max-w-sm"
          finalFocus={() =>
            saved.current ? document.getElementById(rowId(saved.current)) : true
          }
        >
          <form onSubmit={save} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit code" : "New code"}</DialogTitle>
              <DialogDescription>
                {editing
                  ? `Rename ${editing}; orders that used it keep the old name.`
                  : "Customers type this at checkout."}
              </DialogDescription>
            </DialogHeader>
            <Field data-invalid={!!error}>
              <FieldLabel htmlFor={`${id}-code`}>Code</FieldLabel>
              <Input
                id={`${id}-code`}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setError("");
                }}
                required
                autoComplete="off"
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              <FieldError id={`${id}-error`}>{error}</FieldError>
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit">{editing ? "Save" : "Create"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { FinalFocusDialog };
