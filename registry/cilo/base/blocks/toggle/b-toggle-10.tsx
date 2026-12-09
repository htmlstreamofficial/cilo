"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";

const NOTES = [
  { id: "crane", title: "Crane inspection checklist" },
  { id: "rebar", title: "Order rebar for level 3" },
  { id: "supplier", title: "Call the concrete supplier" },
  { id: "permit", title: "Renew the street-use permit" },
];

type Note = (typeof NOTES)[number];

// Pressing Pin moves its note into Pinned, releasing returns it to its place;
// focus follows the toggle to the note's new row so it can be released again.
function TogglePinMovesItem() {
  const [pinned, setPinned] = React.useState<string[]>(["crane"]);
  const [moved, setMoved] = React.useState<{ id: string; text: string }>();
  const toggles = React.useRef(new Map<string, HTMLButtonElement>());

  React.useEffect(() => {
    if (moved) toggles.current.get(moved.id)?.focus();
  }, [moved]);

  function pin(note: Note, pressed: boolean) {
    setPinned((ids) =>
      pressed ? [...ids, note.id] : ids.filter((id) => id !== note.id),
    );
    setMoved({
      id: note.id,
      text: `${note.title} ${pressed ? "moved to Pinned" : "moved back to Notes"}`,
    });
  }

  function renderNote(note: Note) {
    const pressed = pinned.includes(note.id);

    return (
      <li
        key={note.id}
        className="flex items-center justify-between gap-2 rounded-lg border p-3"
      >
        <span>{note.title}</span>
        <Toggle
          ref={(node: HTMLButtonElement | null) => {
            if (node) toggles.current.set(note.id, node);
            else toggles.current.delete(note.id);
          }}
          variant="outline"
          size="sm"
          aria-label={`Pin ${note.title}`}
          pressed={pressed}
          onPressedChange={(next) => pin(note, next)}
        >
          <IconPlaceholder
            lucide="PinIcon"
            hugeicons="PinIcon"
            phosphor="PushPinIcon"
            tabler="IconPin"
            remixicon="RiPushpinLine"
            className="group-aria-pressed/toggle:fill-foreground"
          />
        </Toggle>
      </li>
    );
  }

  const pinnedNotes = NOTES.filter((note) => pinned.includes(note.id));
  const otherNotes = NOTES.filter((note) => !pinned.includes(note.id));

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <section aria-label="Pinned" className="flex flex-col gap-2">
        <h3 className="text-muted-foreground text-xs font-medium">Pinned</h3>
        {pinnedNotes.length > 0 ? (
          <ul className="flex flex-col gap-2">{pinnedNotes.map(renderNote)}</ul>
        ) : (
          <p className="text-muted-foreground">
            Pin a note to keep it at the top.
          </p>
        )}
      </section>
      <section aria-label="Notes" className="flex flex-col gap-2">
        <h3 className="text-muted-foreground text-xs font-medium">Notes</h3>
        {otherNotes.length > 0 ? (
          <ul className="flex flex-col gap-2">{otherNotes.map(renderNote)}</ul>
        ) : (
          <p className="text-muted-foreground">Every note is pinned.</p>
        )}
      </section>
      <p role="status" className="sr-only">
        {moved?.text}
      </p>
    </div>
  );
}

export { TogglePinMovesItem };
