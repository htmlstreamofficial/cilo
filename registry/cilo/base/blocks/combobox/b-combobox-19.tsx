"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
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

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

// The pick in the dialog is a draft: Confirm applies it, Cancel or Escape drops it.
// The popup portals above the dialog, so it isn't clipped by the dialog's box.
function DialogCombobox() {
  const [applied, setApplied] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col items-start gap-2">
      <Dialog onOpenChange={(open) => open && setDraft(applied)}>
        <DialogTrigger render={<Button variant="outline" />}>
          Open Dialog
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Select Framework</DialogTitle>
            <DialogDescription>
              Choose your preferred framework from the list below.
            </DialogDescription>
          </DialogHeader>
          <Combobox items={FRAMEWORKS} value={draft} onValueChange={setDraft}>
            <ComboboxInput
              aria-label="Framework"
              placeholder="Select a framework"
            />
            <ComboboxContent>
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button />} onClick={() => setApplied(draft)}>
              Confirm
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="text-sm text-muted-foreground">
        Framework: {applied ?? "Not set"}
      </p>
    </div>
  );
}

export { DialogCombobox };
