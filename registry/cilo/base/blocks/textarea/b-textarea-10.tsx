"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const STORAGE_KEY = "b-textarea-10:draft";

type Draft = { text: string; savedAt: string };

// Storage can be missing or refuse access (private windows, blocked site data);
// then the field simply works without keeping a copy.
function readDraft(): Draft | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const draft: unknown = raw ? JSON.parse(raw) : null;
    if (!draft || typeof draft !== "object") return null;
    const { text, savedAt } = draft as Record<string, unknown>;
    if (typeof text !== "string" || !text || typeof savedAt !== "string")
      return null;

    return { text, savedAt };
  } catch {
    return null;
  }
}

function writeDraft(text: string) {
  try {
    if (text) {
      const draft: Draft = { text, savedAt: new Date().toISOString() };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Nothing to tell: the draft just isn't kept past this page.
  }
}

// The draft as this mount found it: read once, so the copies typing writes never move it.
function createFoundDraft() {
  let found: Draft | null | undefined;

  return () => {
    if (found === undefined) found = readDraft();

    return found;
  };
}

// Nothing to subscribe to: the server has no storage, so the browser reads the draft on hydrating.
function subscribeNever() {
  return () => {};
}

// The unsent reply is kept in this browser as it is typed; a draft found on
// load comes back with a line saying so and a way to throw it away.
function RestoredDraftTextarea() {
  const id = React.useId();
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const [readFound] = React.useState(createFoundDraft);
  const found = React.useSyncExternalStore(
    subscribeNever,
    readFound,
    () => null,
  );
  const [typed, setTyped] = React.useState<string | null>(null);
  const [settled, setSettled] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const text = typed ?? found?.text ?? "";
  const restoredAt =
    found && !settled
      ? new Date(found.savedAt).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      : null;

  function discard() {
    setTyped("");
    setSettled(true);
    writeDraft("");
    setStatus("Draft discarded.");
    ref.current?.focus();
  }

  return (
    <form
      className="grid w-full grid-cols-1 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        setTyped("");
        setSettled(true);
        writeDraft("");
        setStatus("Reply sent.");
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>Reply to Dana</FieldLabel>
        {restoredAt ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted px-3 py-2 text-sm">
            <span className="text-muted-foreground">
              Draft restored from {restoredAt}.
            </span>
            <Button type="button" variant="ghost" size="sm" onClick={discard}>
              Discard draft
            </Button>
          </div>
        ) : null}
        <Textarea
          ref={ref}
          id={id}
          value={text}
          placeholder="Write a reply…"
          aria-describedby={`${id}-description`}
          className="max-h-48"
          onChange={(event) => {
            setTyped(event.target.value);
            setStatus("");
            writeDraft(event.target.value);
          }}
        />
        <FieldDescription id={`${id}-description`}>
          Unsent text is kept in this browser until you send or discard it.
        </FieldDescription>
      </Field>
      <div className="flex items-center justify-end gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        <Button type="submit">Send reply</Button>
      </div>
    </form>
  );
}

export { RestoredDraftTextarea };
