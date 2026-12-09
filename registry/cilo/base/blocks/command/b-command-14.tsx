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

// Each command opens its own flow or is harmless to repeat: a Recent row is one Enter
// away from running again, so an instant one-off like a refund never belongs here.
const COMMANDS = [
  {
    id: "create-invoice",
    label: "Create invoice",
    icon: (
      <IconPlaceholder
        lucide="FileTextIcon"
        hugeicons="File01Icon"
        phosphor="FileTextIcon"
        tabler="IconFileText"
        remixicon="RiFileTextLine"
      />
    ),
  },
  {
    id: "add-product",
    label: "Add product",
    icon: (
      <IconPlaceholder
        lucide="PlusIcon"
        hugeicons="PlusSignIcon"
        phosphor="PlusIcon"
        tabler="IconPlus"
        remixicon="RiAddLine"
      />
    ),
  },
  {
    id: "export-customers",
    label: "Export customers",
    icon: (
      <IconPlaceholder
        lucide="DownloadIcon"
        hugeicons="Download01Icon"
        phosphor="DownloadSimpleIcon"
        tabler="IconDownload"
        remixicon="RiDownloadLine"
      />
    ),
  },
  {
    id: "sync-inventory",
    label: "Sync inventory",
    icon: (
      <IconPlaceholder
        lucide="RefreshCwIcon"
        hugeicons="RefreshIcon"
        phosphor="ArrowsClockwiseIcon"
        tabler="IconRefresh"
        remixicon="RiRefreshLine"
      />
    ),
  },
  {
    id: "print-packing-slips",
    label: "Print packing slips",
    icon: (
      <IconPlaceholder
        lucide="PrinterIcon"
        hugeicons="PrinterIcon"
        phosphor="PrinterIcon"
        tabler="IconPrinter"
        remixicon="RiPrinterLine"
      />
    ),
  },
  {
    id: "invite-teammate",
    label: "Invite a teammate",
    icon: (
      <IconPlaceholder
        lucide="UserPlusIcon"
        hugeicons="UserAdd01Icon"
        phosphor="UserPlusIcon"
        tabler="IconUserPlus"
        remixicon="RiUserAddLine"
      />
    ),
  },
];

function byId(id: string) {
  return COMMANDS.find((command) => command.id === id)!;
}

// At rest Recent lists the last three commands run, newest first, and Commands
// the rest; once a letter is typed one group holds every command, ranked by cmdk.
function RecentCommandsCommand() {
  const [query, setQuery] = React.useState("");
  // A real palette keeps Recent per user, on the server or in storage.
  const [recent, setRecent] = React.useState([
    "export-customers",
    "create-invoice",
  ]);
  const [ran, setRan] = React.useState("");

  function run(id: string) {
    setRecent((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 3));
    setQuery("");
    setRan(byId(id).label);
  }

  const item = (command: (typeof COMMANDS)[number]) => (
    <CommandItem key={command.id} onSelect={() => run(command.id)}>
      {command.icon}
      {command.label}
    </CommandItem>
  );

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput
              placeholder="Type a command…"
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              <CommandEmpty>No command found.</CommandEmpty>
              {query ? (
                <CommandGroup heading="Commands">
                  {COMMANDS.map(item)}
                </CommandGroup>
              ) : (
                <>
                  <CommandGroup heading="Recent">
                    {recent.map((id) => item(byId(id)))}
                  </CommandGroup>
                  <CommandGroup heading="Commands">
                    {COMMANDS.filter(({ id }) => !recent.includes(id)).map(
                      item,
                    )}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <p role="status" className="text-sm text-muted-foreground">
        {ran && `Ran ${ran}.`}
      </p>
    </div>
  );
}

export { RecentCommandsCommand };
