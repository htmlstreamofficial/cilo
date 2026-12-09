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
} from "@/components/ui/command";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Context = { selected: number; canEdit: boolean };

// Each command says when it can run; a reason keeps it discoverable but inert.
const COMMANDS: {
  label: string;
  icon: React.ReactNode;
  unavailable: (context: Context) => string | null;
}[] = [
  {
    label: "Move to folder…",
    icon: (
      <IconPlaceholder
        lucide="FolderInputIcon"
        hugeicons="FolderTransferIcon"
        phosphor="FolderSimpleIcon"
        tabler="IconFolderShare"
        remixicon="RiFolderTransferLine"
      />
    ),
    unavailable: () => null,
  },
  {
    label: "Download as zip",
    icon: (
      <IconPlaceholder
        lucide="DownloadIcon"
        hugeicons="Download01Icon"
        phosphor="DownloadSimpleIcon"
        tabler="IconDownload"
        remixicon="RiDownloadLine"
      />
    ),
    unavailable: () => null,
  },
  {
    label: "Rename…",
    icon: (
      <IconPlaceholder
        lucide="PencilIcon"
        hugeicons="EditIcon"
        phosphor="PencilIcon"
        tabler="IconPencil"
        remixicon="RiPencilLine"
      />
    ),
    unavailable: ({ selected }) =>
      selected === 1 ? null : "Select one file to rename",
  },
  {
    label: "Restore earlier version",
    icon: (
      <IconPlaceholder
        lucide="HistoryIcon"
        hugeicons="WorkHistoryIcon"
        phosphor="ClockCounterClockwiseIcon"
        tabler="IconHistory"
        remixicon="RiHistoryLine"
      />
    ),
    unavailable: ({ canEdit }) => (canEdit ? null : "Needs editor access"),
  },
];

// Unavailable commands stay listed with their reason and never run; changing the
// selection re-checks every row, so the highlight can't keep a stale command.
function UnavailableReasonsCommand() {
  const [selected, setSelected] = React.useState(2);
  const [ran, setRan] = React.useState("");
  const context = { selected, canEdit: false };

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <ToggleGroup
        aria-label="Selection"
        size="sm"
        value={[String(selected)]}
        onValueChange={(value) => {
          if (value[0]) setSelected(Number(value[0]));
        }}
      >
        {[1, 2].map((count) => (
          <ToggleGroupItem key={count} value={String(count)}>
            {count === 1 ? "1 file selected" : `${count} files selected`}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Card className="p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput
              placeholder={
                selected === 1
                  ? "Commands for 1 selected file…"
                  : `Commands for ${selected} selected files…`
              }
            />
            <CommandList>
              <CommandEmpty>No command found.</CommandEmpty>
              <CommandGroup heading="Files">
                {COMMANDS.map((command) => {
                  const reason = command.unavailable(context);

                  return (
                    <CommandItem
                      key={command.label}
                      value={command.label}
                      disabled={reason !== null}
                      onSelect={() => setRan(command.label)}
                    >
                      {command.icon}
                      <div className="flex flex-col gap-0.5">
                        <span>{command.label}</span>
                        {reason && (
                          <span className="text-xs text-muted-foreground">
                            {reason}
                          </span>
                        )}
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <p role="status" className="text-sm text-muted-foreground">
        {ran && `Ran ${ran}`}
      </p>
    </div>
  );
}

export { UnavailableReasonsCommand };
