"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Textarea } from "@/components/ui/textarea";

// Folding from the trigger keeps the draft and says so; Save and Cancel fold
// from inside, so they hand focus back to the trigger before the field hides.
function NoteDraftCollapsible() {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [notes, setNotes] = React.useState<string[]>([
    "Gate code changed to 4417.",
  ]);
  const trigger = React.useRef<HTMLButtonElement>(null);

  function finish(save: boolean) {
    if (save && draft.trim()) setNotes((current) => [...current, draft.trim()]);
    setDraft("");
    trigger.current?.focus();
    setOpen(false);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <ul className="flex flex-col gap-1 text-sm">
        {notes.map((note, i) => (
          <li key={i} className="rounded-md border px-3 py-2">
            {note}
          </li>
        ))}
      </ul>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger
          ref={trigger}
          render={<Button variant="ghost" className="w-full justify-start" />}
        >
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
            data-icon="inline-start"
          />
          Add note
          {!open && draft.trim() && (
            <span className="text-muted-foreground">· Draft</span>
          )}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="flex flex-col gap-2 pt-2">
            <Textarea
              aria-label="Note"
              placeholder="Write a note for the crew"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => finish(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={() => finish(true)}>
                Save
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export { NoteDraftCollapsible };
