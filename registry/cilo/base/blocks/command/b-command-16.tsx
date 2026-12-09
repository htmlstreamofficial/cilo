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
  CommandSeparator,
} from "@/components/ui/command";

// Two pages share a name, so each destination carries where it lives.
const DESTINATIONS = [
  { section: "Billing", page: "Settings" },
  { section: "Team", page: "Settings" },
  { section: "Billing", page: "Invoices" },
];

const ACTIONS = [
  {
    label: "Export invoices",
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
    label: "Refresh usage figures",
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
];

// "Go to" rows move you and say where; actions start with a verb and change
// something. After a destination, focus lands on that page's heading.
function DestinationsActionsCommand() {
  const [location, setLocation] = React.useState("Billing › Invoices");
  const [ran, setRan] = React.useState("");
  const heading = React.useRef<HTMLHeadingElement>(null);
  const moved = React.useRef(false);

  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus();
  }, [location]);

  function go(next: string) {
    moved.current = true;
    setRan("");
    setLocation(next);
  }

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput placeholder="Go to a page or run an action…" />
            <CommandList>
              <CommandEmpty>No page or action found.</CommandEmpty>
              <CommandGroup heading="Go to">
                {DESTINATIONS.map(({ section, page }) => (
                  <CommandItem
                    key={`${section}-${page}`}
                    value={`${section} ${page}`}
                    onSelect={() => go(`${section} › ${page}`)}
                  >
                    <IconPlaceholder
                      lucide="ArrowRightIcon"
                      hugeicons="ArrowRight01Icon"
                      phosphor="ArrowRightIcon"
                      tabler="IconArrowRight"
                      remixicon="RiArrowRightLine"
                    />
                    <span>{page}</span>
                    <span className="text-muted-foreground">in {section}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Actions">
                {ACTIONS.map((action) => (
                  <CommandItem
                    key={action.label}
                    value={action.label}
                    onSelect={() => setRan(action.label)}
                  >
                    {action.icon}
                    {action.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <h2
        ref={heading}
        tabIndex={-1}
        className="text-sm font-medium outline-none"
      >
        {location}
      </h2>
      <p role="status" className="text-sm text-muted-foreground">
        {ran && `Ran ${ran} on ${location}.`}
      </p>
    </div>
  );
}

export { DestinationsActionsCommand };
