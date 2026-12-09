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
import { Spinner } from "@/components/ui/spinner";

const COMMANDS = [
  { id: "orders", label: "Sync orders" },
  { id: "inventory", label: "Sync inventory" },
  { id: "customers", label: "Sync customers" },
];

type PendingRunCommandProps = {
  run?: (id: string) => Promise<string>;
};

// Each run reports its result or throws; customers fails once, so Retry shows.
function useDemoRun() {
  const failedOnce = React.useRef(false);

  return React.useCallback(
    (id: string) =>
      new Promise<string>((resolve, reject) =>
        setTimeout(() => {
          if (id === "customers" && !failedOnce.current) {
            failedOnce.current = true;
            reject(new Error("store offline"));
          } else resolve(`Synced ${id}.`);
        }, 1200),
      ),
    [],
  );
}

// A running command shows a spinner on its own row and ignores repeat picks; a
// failure stays on the row with the query kept, and choosing it again retries.
function PendingRunCommand({ run }: PendingRunCommandProps) {
  const demoRun = useDemoRun();
  const runCommand = run ?? demoRun;
  const [pending, setPending] = React.useState<string[]>([]);
  const [failed, setFailed] = React.useState<Record<string, string>>({});
  const [outcome, setOutcome] = React.useState("");

  // A ref, not state: two quick Enters in one render must still start one run.
  const inFlight = React.useRef(new Set<string>());

  function start(id: string, label: string) {
    if (inFlight.current.has(id)) return;
    inFlight.current.add(id);
    setPending((ids) => [...ids, id]);
    setFailed((all) => {
      const next = { ...all };
      delete next[id];
      return next;
    });
    const settle = () => {
      inFlight.current.delete(id);
      setPending((ids) => ids.filter((x) => x !== id));
    };
    runCommand(id).then(
      (result) => {
        settle();
        setOutcome(result);
      },
      (error: unknown) => {
        const reason = error instanceof Error ? error.message : "unknown error";
        settle();
        setFailed((all) => ({ ...all, [id]: reason }));
        setOutcome(`${label} failed: ${reason}.`);
      },
    );
  }

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput placeholder="Type a command…" />
            <CommandList>
              <CommandEmpty>No command found.</CommandEmpty>
              <CommandGroup heading="Commands">
                {COMMANDS.map(({ id, label }) => {
                  const running = pending.includes(id);
                  const error = failed[id];

                  return (
                    <CommandItem
                      key={id}
                      value={label}
                      aria-busy={running}
                      onSelect={() => start(id, label)}
                    >
                      {running ? (
                        <Spinner aria-hidden="true" />
                      ) : (
                        <IconPlaceholder
                          lucide="RefreshCwIcon"
                          hugeicons="RefreshIcon"
                          phosphor="ArrowsClockwiseIcon"
                          tabler="IconRefresh"
                          remixicon="RiRefreshLine"
                        />
                      )}
                      <div className="flex flex-col gap-0.5">
                        <span>{label}</span>
                        {running && (
                          <span className="text-xs text-muted-foreground">
                            Running…
                          </span>
                        )}
                        {error && !running && (
                          <span className="text-xs text-destructive">
                            Failed: {error}. Choose it to try again.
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
        {outcome}
      </p>
    </div>
  );
}

export { PendingRunCommand };
