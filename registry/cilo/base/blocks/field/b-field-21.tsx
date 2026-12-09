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

type Profile = { name: string; team: string };

const FIELDS = [
  { key: "name", label: "Display name", help: "Shown on your comments." },
  { key: "team", label: "Team", help: "The team your requests go to." },
] as const;

function changedKeys(a: Profile, b: Profile) {
  return FIELDS.filter(({ key }) => a[key] !== b[key]).map(({ key }) => key);
}

// Each save sends a snapshot and stays editable while it runs; its answer marks only
// that snapshot saved, so edits made meanwhile stay unsaved. The first save fails here.
function SaveWithNewerEdits() {
  const id = React.useId();
  const [saved, setSaved] = React.useState<Profile>({
    name: "Ana Ruiz",
    team: "Payments",
  });
  const [draft, setDraft] = React.useState<Profile>(saved);
  const [pending, setPending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const draftRef = React.useRef(draft);
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function edit(key: keyof Profile, value: string) {
    const next = { ...draft, [key]: value };
    draftRef.current = next;
    setDraft(next);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    if (changedKeys(draft, saved).length === 0) {
      setStatus("Nothing to save.");
      return;
    }

    const snapshot = draft;
    attempts.current += 1;
    setPending(true);
    setStatus("Saving…");
    timer.current = setTimeout(() => {
      setPending(false);
      if (attempts.current === 1) {
        setFailed(true);
        setStatus("Couldn't save. Your changes are kept.");
        return;
      }

      const newer = changedKeys(draftRef.current, snapshot).length;
      setFailed(false);
      setSaved(snapshot);
      setStatus(
        newer
          ? `Saved · ${newer} newer ${newer === 1 ? "change" : "changes"} not saved`
          : "Saved",
      );
    }, 1200);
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
              {draft[key] === saved[key] ? help : "Not saved yet."}
            </FieldDescription>
          </Field>
        ))}
        <Field orientation="horizontal">
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : failed ? "Retry save" : "Save"}
          </Button>
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </Field>
      </FieldGroup>
    </form>
  );
}

export { SaveWithNewerEdits };
