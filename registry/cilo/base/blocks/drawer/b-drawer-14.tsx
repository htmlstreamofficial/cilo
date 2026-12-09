"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Address = { street: string; city: string };

// Only Save commits the draft; with unsaved changes every way out (Escape, an
// outside press, a swipe, the close button) waits for an explicit Discard.
function UnsavedChangesDrawer() {
  const [open, setOpen] = React.useState(false);
  const [saved, setSaved] = React.useState<Address>({
    street: "221B Baker Street",
    city: "London",
  });
  const [draft, setDraft] = React.useState(saved);
  const [confirming, setConfirming] = React.useState(false);
  const keepEditing = React.useRef<HTMLButtonElement>(null);
  const street = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const dirty = draft.street !== saved.street || draft.city !== saved.city;

  React.useEffect(() => {
    if (confirming) {
      keepEditing.current?.focus();
    }
  }, [confirming]);

  function close() {
    setConfirming(false);
    setOpen(false);
  }

  function handleOpenChange(next: boolean, details: { cancel: () => void }) {
    if (next) {
      setDraft(saved);
      setOpen(true);
      return;
    }

    if (dirty) {
      details.cancel();
      setConfirming(true);
      return;
    }

    close();
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(draft);
    close();
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <p className="text-sm text-muted-foreground">
        {saved.street}, {saved.city}
      </p>
      <Drawer
        open={open}
        onOpenChange={handleOpenChange}
        swipeDirection="right"
      >
        <DrawerTrigger render={<Button variant="outline" />}>
          Edit address
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="flex-row items-start">
            <div className="flex flex-1 flex-col gap-1">
              <DrawerTitle>Edit address</DrawerTitle>
              <DrawerDescription>
                Changes apply when you save.
              </DrawerDescription>
            </div>
            <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
              <IconPlaceholder
                lucide="XIcon"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                tabler="IconX"
                remixicon="RiCloseLine"
              />
              <span className="sr-only">Close</span>
            </DrawerClose>
          </DrawerHeader>
          <form
            id={`${id}-form`}
            onSubmit={save}
            className="flex-1 overflow-y-auto p-4"
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${id}-street`}>Street</FieldLabel>
                <Input
                  ref={street}
                  id={`${id}-street`}
                  value={draft.street}
                  onChange={(event) =>
                    setDraft({ ...draft, street: event.target.value })
                  }
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-city`}>City</FieldLabel>
                <Input
                  id={`${id}-city`}
                  value={draft.city}
                  onChange={(event) =>
                    setDraft({ ...draft, city: event.target.value })
                  }
                />
              </Field>
            </FieldGroup>
          </form>
          <DrawerFooter>
            {confirming ? (
              <div
                role="group"
                aria-labelledby={`${id}-confirm`}
                className="flex flex-col gap-2 rounded-lg bg-muted p-3"
              >
                <p id={`${id}-confirm`} className="text-sm">
                  Discard unsaved changes?
                </p>
                <div className="flex flex-wrap justify-end gap-2">
                  <Button
                    ref={keepEditing}
                    variant="outline"
                    onClick={() => {
                      setConfirming(false);
                      street.current?.focus();
                    }}
                  >
                    Keep editing
                  </Button>
                  <Button variant="destructive" onClick={close}>
                    Discard
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <Button type="submit" form={`${id}-form`}>
                  Save
                </Button>
                <DrawerClose render={<Button variant="outline" />}>
                  Cancel
                </DrawerClose>
              </>
            )}
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

export { UnsavedChangesDrawer };
