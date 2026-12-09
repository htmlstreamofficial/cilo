"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Settings = { company: string; email: string };

const FIELDS = [
  { key: "company", label: "Company name", help: "Printed on invoices." },
  { key: "email", label: "Billing email", help: "Invoices are sent here." },
] as const;

function changed(a: Settings, b: Settings) {
  return FIELDS.filter(({ key }) => a[key] !== b[key]).length;
}

// Each edited field names its saved value. Revert puts the saved values back and
// offers Undo, which brings the draft back; focus moves between the two.
function RevertToSaved() {
  const id = React.useId();
  const [saved, setSaved] = React.useState<Settings>({
    company: "Acme Inc",
    email: "ap@acme.co",
  });
  const [draft, setDraft] = React.useState<Settings>({
    company: "Acme Holdings",
    email: "billing@acme.co",
  });
  const [undo, setUndo] = React.useState<Settings | null>(null);
  const [status, setStatus] = React.useState("");
  const revertRef = React.useRef<HTMLButtonElement>(null);
  const undoRef = React.useRef<HTMLButtonElement>(null);
  const handoff = React.useRef<"revert" | "undo" | null>(null);
  const dirty = changed(draft, saved);

  // Revert turns itself off and Undo goes once used, so each hands focus to the other.
  React.useLayoutEffect(() => {
    if (!handoff.current) return;
    (handoff.current === "undo" ? undoRef : revertRef).current?.focus();
    handoff.current = null;
  });

  function edit(key: keyof Settings, value: string) {
    setDraft({ ...draft, [key]: value });
    setUndo(null);
    setStatus("");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaved(draft);
    setUndo(null);
    setStatus(dirty ? "Saved." : "Nothing to save.");
  }

  function revert() {
    setUndo(draft);
    setDraft(saved);
    setStatus(`Reverted ${dirty} ${dirty === 1 ? "field" : "fields"}.`);
    handoff.current = "undo";
  }

  function restoreDraft() {
    if (!undo) return;
    setDraft(undo);
    setUndo(null);
    setStatus("Your edits are back.");
    handoff.current = "revert";
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <FieldGroup>
        {FIELDS.map(({ key, label, help }) => (
          <Field key={key}>
            <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
            <Input
              id={`${id}-${key}`}
              value={draft[key]}
              aria-describedby={`${id}-${key}-desc`}
              onChange={(event) => edit(key, event.target.value)}
            />
            <FieldDescription id={`${id}-${key}-desc`}>
              {draft[key] === saved[key]
                ? help
                : `Edited · saved value: ${saved[key]}`}
            </FieldDescription>
          </Field>
        ))}
        <Field orientation="horizontal" className="flex-wrap">
          <Button type="submit">Save</Button>
          <Button
            ref={revertRef}
            type="button"
            variant="outline"
            disabled={!dirty}
            onClick={revert}
          >
            Revert to saved
          </Button>
          {undo && (
            <Button
              ref={undoRef}
              type="button"
              variant="ghost"
              onClick={restoreDraft}
            >
              Undo
            </Button>
          )}
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </Field>
      </FieldGroup>
    </form>
  );
}

export { RevertToSaved };
