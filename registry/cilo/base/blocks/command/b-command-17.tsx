"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

// The palette only starts Archive: it closes and hands the project to an Alert
// Dialog, where the decision is made; either answer returns focus to the opener.
function ConfirmHandoffPalette() {
  const [palette, setPalette] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [outcome, setOutcome] = React.useState("");
  const opener = React.useRef<HTMLButtonElement>(null);

  function run(result: string) {
    setPalette(false);
    setOutcome(result);
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        ref={opener}
        variant="outline"
        className="w-fit"
        onClick={() => setPalette(true)}
      >
        Project Atlas commands
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {outcome}
      </p>
      <CommandDialog
        open={palette}
        onOpenChange={setPalette}
        title="Project Atlas commands"
        description="Search for a command to run on project Atlas"
      >
        <Command>
          <CommandInput placeholder="Search project commands…" />
          <CommandList>
            <CommandEmpty>No command found.</CommandEmpty>
            <CommandGroup heading="Project Atlas">
              <CommandItem onSelect={() => run("Duplicated project Atlas.")}>
                <IconPlaceholder
                  lucide="CopyIcon"
                  hugeicons="CopyIcon"
                  phosphor="CopyIcon"
                  tabler="IconCopy"
                  remixicon="RiFileCopyLine"
                />
                Duplicate project
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setPalette(false);
                  setConfirming(true);
                }}
              >
                <IconPlaceholder
                  lucide="ArchiveIcon"
                  hugeicons="Archive02Icon"
                  phosphor="ArchiveIcon"
                  tabler="IconArchive"
                  remixicon="RiArchiveLine"
                />
                Archive project Atlas…
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent size="sm" finalFocus={opener}>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive project Atlas?</AlertDialogTitle>
            <AlertDialogDescription>
              Its 14 boards become read-only. You can restore it from Archived
              projects.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setConfirming(false);
                setOutcome("Archived project Atlas.");
              }}
            >
              Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { ConfirmHandoffPalette };
