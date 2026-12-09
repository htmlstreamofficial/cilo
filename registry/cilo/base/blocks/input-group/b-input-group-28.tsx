"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

const SAVE_MS = 1200;

type Status = "idle" | "saving" | "saved" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  saving: "Saving…",
  saved: "Saved.",
  failed: "Couldn't save. Your text is kept; try again.",
};

// Save appears once the text differs from the saved name; Escape restores the
// saved name. The demo's first save fails so Retry can be seen.
function InlineSaveInputGroup() {
  const [saved, setSaved] = React.useState("Acme Ceramics");
  const [draft, setDraft] = React.useState("Acme Ceramics");
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState("");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const hintId = React.useId();
  const saving = status === "saving";
  const dirty = draft !== saved;

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // Saves the text as it is now; edits made while saving stay unsaved.
  function save() {
    if (saving || !dirty || !draft.trim()) return;

    const captured = draft;
    // Save disables itself while it goes; keep focus in the field it belongs to.
    if (document.activeElement === buttonRef.current) inputRef.current?.focus();
    setStatus("saving");
    setMessage(MESSAGES.saving);
    timer.current = setTimeout(() => {
      if (attempts.current++ === 0) {
        setStatus("failed");
        setMessage(MESSAGES.failed);
        return;
      }

      setSaved(captured);
      setStatus("saved");
      setMessage(MESSAGES.saved);
    }, SAVE_MS);
  }

  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>Workspace name</FieldLabel>
        <InputGroup>
          <InputGroupInput
            ref={inputRef}
            id={id}
            value={draft}
            aria-describedby={hintId}
            onChange={(event) => {
              setDraft(event.target.value);
              if (saving) return;

              setStatus("idle");
              setMessage("");
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || saving || !dirty) return;

              // The edit takes the key; a Dialog or Popover around it stays open.
              event.preventDefault();
              event.stopPropagation();
              setDraft(saved);
              setStatus("idle");
              setMessage("Restored the saved name.");
            }}
          />
          {(dirty || saving) && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                ref={buttonRef}
                type="submit"
                variant="secondary"
                disabled={saving}
              >
                {saving && <Spinner aria-hidden="true" />}
                {saving ? "Saving" : status === "failed" ? "Retry" : "Save"}
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <FieldDescription id={hintId}>
          Enter saves, Escape restores the saved name.
        </FieldDescription>
        <p
          role="status"
          className={cn(
            "text-sm text-muted-foreground",
            status === "failed" && "text-destructive",
          )}
        >
          {message}
        </p>
      </Field>
    </form>
  );
}

export { InlineSaveInputGroup };
