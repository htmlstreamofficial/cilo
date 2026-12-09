"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Click the name to edit it in place: Enter or leaving the field keeps the new
// name, Escape keeps the old one; the keys return focus to the name, a blur not.
function InputInlineRename() {
  const [name, setName] = React.useState("Quarterly report");
  const [editing, setEditing] = React.useState(false);
  const nameRef = React.useRef<HTMLButtonElement>(null);
  const returnFocus = React.useRef(false);
  const settled = React.useRef(false);

  React.useEffect(() => {
    if (!editing && returnFocus.current) {
      returnFocus.current = false;
      nameRef.current?.focus();
    }
  }, [editing]);

  function finish(next: string | undefined, restoreFocus: boolean) {
    // Escape unmounts the input, and a browser may still send it a blur.
    if (settled.current) return;
    settled.current = true;
    const trimmed = next?.trim();
    if (trimmed) setName(trimmed);
    returnFocus.current = restoreFocus;
    setEditing(false);
  }

  if (editing) {
    return (
      <Input
        autoFocus
        defaultValue={name}
        aria-label={`Rename ${name}`}
        onFocus={(event) => event.currentTarget.select()}
        onBlur={(event) => finish(event.currentTarget.value, false)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== "Escape") return;
          // Enter or Escape while an input method composes belongs to it.
          if (event.nativeEvent.isComposing) return;
          // Focus moves to the name next; the key must not press it again.
          event.preventDefault();
          // Escape ends the edit only; a Dialog or Popover around it stays open.
          if (event.key === "Escape") event.stopPropagation();
          finish(
            event.key === "Enter" ? event.currentTarget.value : undefined,
            true,
          );
        }}
        className="w-full max-w-xs"
      />
    );
  }

  return (
    <Button
      ref={nameRef}
      variant="ghost"
      aria-label={`${name}, rename`}
      onClick={() => {
        settled.current = false;
        setEditing(true);
      }}
    >
      {name}
      <IconPlaceholder
        lucide="PencilIcon"
        hugeicons="EditIcon"
        phosphor="PencilIcon"
        tabler="IconPencil"
        remixicon="RiPencilLine"
        data-icon="inline-end"
        className="text-muted-foreground"
      />
    </Button>
  );
}

export { InputInlineRename };
