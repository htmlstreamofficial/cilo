"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

// The draft lives outside the popup, so closing keeps it and the trigger says so;
// only Save note or Discard draft clear it.
function KeptDraftPopover() {
  const id = React.useId();
  const textRef = React.useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [notes, setNotes] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState("");
  const hasDraft = draft.trim().length > 0;

  function save() {
    setNotes([...notes, draft.trim()]);
    setDraft("");
    setStatus("Note saved.");
    setOpen(false);
  }

  function discard() {
    setDraft("");
    setStatus("Draft discarded.");
    textRef.current?.focus();
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>
          <IconPlaceholder
            lucide="PencilIcon"
            hugeicons="EditIcon"
            phosphor="PencilIcon"
            tabler="IconPencil"
            remixicon="RiPencilLine"
            data-icon="inline-start"
          />
          {hasDraft ? "Edit draft note" : "Add note"}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80" initialFocus={textRef}>
          <PopoverHeader>
            <PopoverTitle>Note on order #1042</PopoverTitle>
            <PopoverDescription>Only your team sees notes.</PopoverDescription>
          </PopoverHeader>
          <Field>
            <FieldLabel htmlFor={`${id}-note`}>Note</FieldLabel>
            <Textarea
              ref={textRef}
              id={`${id}-note`}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setStatus("");
              }}
              aria-describedby={`${id}-hint`}
            />
            <FieldDescription id={`${id}-hint`}>
              Closing keeps the draft for later.
            </FieldDescription>
          </Field>
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              disabled={!hasDraft}
              onClick={discard}
            >
              Discard draft
            </Button>
            <Button size="sm" disabled={!hasDraft} onClick={save}>
              Save note
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
      {notes.length > 0 && (
        <ul className="flex w-full flex-col divide-y text-sm">
          {notes.map((note, index) => (
            <li key={index} className="py-2">
              {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { KeptDraftPopover };
