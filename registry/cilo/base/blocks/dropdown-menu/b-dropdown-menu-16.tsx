"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

// Rename hands focus to the row's own input, and `finalFocus` stays off so the
// closing menu never takes it back; Enter or blur saves, Escape cancels.
function RenameDropdownMenu() {
  const [name, setName] = React.useState("Quarterly report");
  const [renaming, setRenaming] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const settled = React.useRef(false);

  // Once Enter or Escape has decided, the blur that follows must not save
  // again; only a keyboard finish returns focus to the trigger.
  function finish(next: string | null, refocus = false) {
    if (settled.current) return;
    settled.current = true;
    const value = next?.trim();
    if (value) setName(value);
    setRenaming(false);
    if (refocus) requestAnimationFrame(() => trigger.current?.focus());
  }

  return (
    <div className="flex w-72 items-center gap-2">
      {renaming ? (
        <Input
          autoFocus
          aria-label={`Rename ${name}`}
          defaultValue={name}
          onFocus={(event) => event.currentTarget.select()}
          onBlur={(event) => finish(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") finish(event.currentTarget.value, true);
            if (event.key === "Escape") finish(null, true);
          }}
        />
      ) : (
        <span className="flex-1 truncate text-sm">{name}</span>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={trigger}
          render={<Button variant="ghost" size="icon-sm" />}
        >
          <IconPlaceholder
            lucide="MoreHorizontalIcon"
            hugeicons="MoreHorizontalCircle01Icon"
            phosphor="DotsThreeIcon"
            tabler="IconDots"
            remixicon="RiMoreLine"
          />
          <span className="sr-only">Actions for {name}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" finalFocus={!renaming}>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={() => {
                settled.current = false;
                setRenaming(true);
              }}
            >
              Rename
            </DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export { RenameDropdownMenu };
