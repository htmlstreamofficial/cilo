"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SAVED = {
  name: "Ana Ruiz",
  email: "ana@north.studio",
  street: "48 Harbour Lane",
  city: "Leith",
  note: "Leave parcels with the front desk.",
};

type Field = keyof typeof SAVED;

const SECTIONS: {
  value: string;
  label: string;
  fields: { key: Field; label: string }[];
}[] = [
  {
    value: "profile",
    label: "Profile",
    fields: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
    ],
  },
  {
    value: "shipping",
    label: "Shipping",
    fields: [
      { key: "street", label: "Street" },
      { key: "city", label: "City" },
    ],
  },
  {
    value: "notes",
    label: "Notes",
    fields: [{ key: "note", label: "Delivery note" }],
  },
];

// The draft lives above the panels, so switching tabs never drops what was typed;
// a tab with unsaved edits shows a dot and adds "edited" to its name.
function DraftsAcrossTabs() {
  const [saved, setSaved] = React.useState(SAVED);
  const [draft, setDraft] = React.useState(SAVED);
  const [status, setStatus] = React.useState("");
  const id = React.useId();

  const edited = SECTIONS.filter((section) =>
    section.fields.some((field) => draft[field.key] !== saved[field.key]),
  );
  const dirty = edited.length > 0;

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!dirty) return;
    setSaved(draft);
    setStatus(`Saved changes on ${edited.map((s) => s.label).join(", ")}.`);
  };

  const discard = () => {
    setDraft(saved);
    setStatus("Discarded unsaved changes.");
  };

  return (
    <form onSubmit={save} className="flex w-full max-w-md flex-col gap-4">
      <Tabs defaultValue="profile">
        <TabsList>
          {SECTIONS.map((section) => (
            <TabsTrigger key={section.value} value={section.value}>
              {section.label}
              {edited.includes(section) && (
                <>
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-foreground"
                  />
                  <span className="sr-only">, edited</span>
                </>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        {SECTIONS.map((section) => (
          <TabsContent key={section.value} value={section.value}>
            <div className="flex flex-col gap-3">
              {section.fields.map((field) => (
                <div key={field.key} className="flex flex-col gap-2">
                  <Label htmlFor={`${id}-${field.key}`}>{field.label}</Label>
                  <Input
                    id={`${id}-${field.key}`}
                    value={draft[field.key]}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        [field.key]: event.target.value,
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" disabled={!dirty}>
          Save changes
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!dirty}
          onClick={discard}
        >
          Discard
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {dirty
            ? `${edited.length} ${edited.length === 1 ? "tab" : "tabs"} edited`
            : status}
        </p>
      </div>
    </form>
  );
}

export { DraftsAcrossTabs };
