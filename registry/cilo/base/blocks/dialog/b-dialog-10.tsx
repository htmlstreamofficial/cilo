"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const TOPICS = [
  { id: "summary", label: "Weekly summary" },
  { id: "mentions", label: "Mentions" },
  { id: "receipts", label: "Billing receipts" },
];

// Checkboxes edit a draft copied from the applied values on every open, so
// Cancel, Escape, ✕ and an outside press all drop it; only Apply commits.
function ApplyPreferencesDialog() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [applied, setApplied] = React.useState(["summary", "mentions"]);
  const [draft, setDraft] = React.useState(applied);

  const changeOpen = (next: boolean) => {
    if (next) setDraft(applied);
    setOpen(next);
  };

  const toggle = (topic: string, checked: boolean) =>
    setDraft((current) =>
      checked ? [...current, topic] : current.filter((t) => t !== topic),
    );

  const apply = (event: React.FormEvent) => {
    event.preventDefault();
    setApplied(TOPICS.map((t) => t.id).filter((t) => draft.includes(t)));
    setOpen(false);
  };

  const summary = TOPICS.filter((t) => applied.includes(t.id))
    .map((t) => t.label)
    .join(", ");

  return (
    <div className="flex flex-col items-start gap-2">
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          Email notifications
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <form onSubmit={apply} className="contents">
            <DialogHeader>
              <DialogTitle>Email notifications</DialogTitle>
              <DialogDescription>
                Changes apply when you press Apply preferences.
              </DialogDescription>
            </DialogHeader>
            <FieldSet>
              <FieldLegend variant="label">Email me about</FieldLegend>
              <FieldGroup className="gap-3">
                {TOPICS.map((topic) => (
                  <Field key={topic.id} orientation="horizontal">
                    <Checkbox
                      id={`${id}-${topic.id}`}
                      checked={draft.includes(topic.id)}
                      onCheckedChange={(checked) => toggle(topic.id, checked)}
                    />
                    <FieldLabel
                      htmlFor={`${id}-${topic.id}`}
                      className="font-normal"
                    >
                      {topic.label}
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
            </FieldSet>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit">Apply preferences</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        Applied: {summary || "none"}
      </p>
    </div>
  );
}

export { ApplyPreferencesDialog };
