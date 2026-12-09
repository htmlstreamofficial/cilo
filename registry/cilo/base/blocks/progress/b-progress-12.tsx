"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

type State = "copying" | "finishing" | "done";

// Stand-in for the migration job: it copies, then rebuilds the index, and
// reports done only when that finishes; the last copy step starts the rebuild.
function useMigration() {
  const [copied, setCopied] = React.useState(40);
  const [state, setState] = React.useState<State>("copying");

  React.useEffect(() => {
    if (state === "done") return;
    if (state === "finishing") {
      const timer = setTimeout(() => setState("done"), 2000);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      const next = copied + 10;
      setCopied(next);
      if (next === 100) setState("finishing");
    }, 300);
    return () => clearTimeout(timer);
  }, [state, copied]);

  return { copied, state };
}

const READOUT: Record<State, string> = {
  copying: "",
  finishing: "Copied · finishing",
  done: "Done",
};

// A full bar finishes the copy, not the migration: the words say what is
// still running until the job confirms it is complete.
function FinishingProgress() {
  const { copied, state } = useMigration();

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Progress
        value={copied}
        getAriaValueText={(formatted) =>
          state === "finishing"
            ? "Copy complete, still finishing"
            : state === "done"
              ? "Migration complete"
              : `${formatted} copied`
        }
      >
        <ProgressLabel>Migrating workspace</ProgressLabel>
        <ProgressValue>
          {(formatted) => READOUT[state] || formatted}
        </ProgressValue>
      </Progress>
      <p role="status" className="text-xs text-muted-foreground">
        {state === "done"
          ? "Migration complete · 4,210 pages"
          : state === "finishing"
            ? "Rebuilding the search index… the copy is 100% done"
            : "Copying pages"}
      </p>
      {state === "done" && (
        <a
          href="#workspace"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "self-start",
          )}
        >
          Open workspace
        </a>
      )}
    </div>
  );
}

export { FinishingProgress };
