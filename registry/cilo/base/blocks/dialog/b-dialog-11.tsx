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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type Phase = "editing" | "saving" | "failed";

// The dialog owns the save until it resolves: no second submit, no dismissal
// mid-way, and a failure keeps the typed name for another try.
function PendingSaveDialog() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("Autumn launch");
  const [draft, setDraft] = React.useState(name);
  const [phase, setPhase] = React.useState<Phase>("editing");
  const [status, setStatus] = React.useState("");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const saving = phase === "saving";

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (saving) return;
    const next = draft.trim();
    attempts.current += 1;
    const attempt = attempts.current;
    setPhase("saving");
    timer.current = setTimeout(() => {
      // The demo's first save is refused, as a server would on a dropped connection.
      if (attempt === 1) {
        setPhase("failed");
        return;
      }

      setName(next);
      setStatus(`Renamed to ${next}.`);
      setOpen(false);
    }, 1200);
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
        <p className="text-sm font-medium">{name}</p>
        <Dialog
          open={open}
          onOpenChange={(next, details) => {
            if (!next && saving) {
              details.cancel();
              return;
            }
            if (next) {
              setDraft(name);
              setPhase("editing");
            }
            setOpen(next);
          }}
        >
          <DialogTrigger
            render={<Button variant="outline" size="sm" />}
            aria-label={`Rename ${name}`}
          >
            Rename…
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <form onSubmit={save} className="contents">
              <DialogHeader>
                <DialogTitle>Rename project</DialogTitle>
                <DialogDescription>
                  Everyone with access sees the new name.
                </DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
                <Input
                  id={`${id}-name`}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  readOnly={saving}
                  required
                  autoComplete="off"
                />
              </Field>
              {phase === "failed" && (
                <p role="alert" className="text-sm text-destructive">
                  Couldn&apos;t save. Your name is kept, so you can try again.
                </p>
              )}
              <DialogFooter>
                <DialogClose
                  render={<Button variant="outline" />}
                  disabled={saving}
                >
                  Cancel
                </DialogClose>
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <Spinner data-icon="inline-start" />
                      Saving…
                    </>
                  ) : phase === "failed" ? (
                    "Save again"
                  ) : (
                    "Save"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { PendingSaveDialog };
