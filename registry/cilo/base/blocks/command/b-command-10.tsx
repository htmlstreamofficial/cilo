"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";

// ⌥⇧ + letter by physical key: no browser or cmdk binding takes it, so each
// hint is backed by a handler scoped to this list.
const KEYS: Record<string, string> = {
  KeyN: "New note",
  KeyF: "Favorite note",
  KeyD: "Delete note",
};

function ShortcutCommand() {
  const [lastRun, setLastRun] = React.useState<string | null>(null);

  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command
            onKeyDown={(event) => {
              const command = KEYS[event.code];
              if (!command || !event.altKey || !event.shiftKey) return;
              event.preventDefault();
              setLastRun(command);
            }}
          >
            <CommandInput placeholder="Search note commands…" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Notes">
                <CommandItem onSelect={() => setLastRun("New note")}>
                  <IconPlaceholder
                    lucide="PlusIcon"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    tabler="IconPlus"
                    remixicon="RiAddLine"
                  />
                  <span>New note</span>
                  <CommandShortcut>⌥⇧N</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => setLastRun("Favorite note")}>
                  <IconPlaceholder
                    lucide="StarIcon"
                    hugeicons="StarIcon"
                    phosphor="StarIcon"
                    tabler="IconStar"
                    remixicon="RiStarLine"
                  />
                  <span>Favorite note</span>
                  <CommandShortcut>⌥⇧F</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => setLastRun("Delete note")}>
                  <IconPlaceholder
                    lucide="Trash2Icon"
                    hugeicons="Delete02Icon"
                    phosphor="TrashIcon"
                    tabler="IconTrash"
                    remixicon="RiDeleteBinLine"
                  />
                  <span>Delete note</span>
                  <CommandShortcut>⌥⇧D</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <p role="status" className="text-sm text-muted-foreground">
        {lastRun ? `Ran ${lastRun}.` : "Focus the list and press a shortcut."}
      </p>
    </div>
  );
}

export { ShortcutCommand };
