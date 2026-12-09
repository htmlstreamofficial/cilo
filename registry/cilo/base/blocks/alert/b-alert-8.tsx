"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const MAX = 200_000;
const STEP = 8_000;
const PARTS = [
  { label: "messages", tokens: 110_000 },
  { label: "attached files", tokens: 40_000 },
  { label: "system prompt", tokens: 12_000 },
];

function k(tokens: number) {
  return `${Math.round(tokens / 1000)}k`;
}

// Past the threshold the alert names the consequence: which part the next turn
// folds into a summary. It warns at 85% and turns destructive at 90%.
function ConsequenceAlert() {
  const [extra, setExtra] = React.useState(0);
  const parts = PARTS.map((part, index) =>
    index === 0 ? { ...part, tokens: part.tokens + extra } : part,
  );
  const used = parts.reduce((sum, part) => sum + part.tokens, 0);
  const percent = Math.round((used / MAX) * 100);
  const largest = parts.reduce((a, b) => (b.tokens > a.tokens ? b : a));
  const full = percent >= 90;
  const level = full ? "nearly full" : percent >= 85 ? "filling up" : null;

  // The alert comes after the controls, so its arrival never moves them; the
  // status line changes only when a threshold is crossed, so it speaks once each.
  return (
    <div className="flex w-full max-w-md flex-col gap-3 text-sm">
      <p className="text-muted-foreground tabular-nums">
        {k(used)} of 200k used · {percent}%
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={used + STEP > MAX}
          onClick={() => setExtra((value) => value + STEP)}
        >
          Add a turn
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={extra === 0}
          onClick={() => setExtra(0)}
        >
          Reset
        </Button>
      </div>
      {level && (
        <Alert
          role="presentation"
          variant={full ? "destructive" : "default"}
          className={cn(
            !full &&
              "border-warning/30 bg-warning/10 text-warning *:[svg]:text-warning",
          )}
        >
          <IconPlaceholder
            lucide="TriangleAlertIcon"
            hugeicons="Alert02Icon"
            phosphor="WarningIcon"
            tabler="IconAlertTriangle"
            remixicon="RiAlertLine"
          />
          <AlertTitle>
            Context window {level} at {percent}%
          </AlertTitle>
          <AlertDescription className={cn(!full && "text-warning/80")}>
            The next turn folds {largest.label} ({k(largest.tokens)}) into a
            summary.
          </AlertDescription>
        </Alert>
      )}
      <span role="status" className="sr-only">
        {level &&
          `Context window ${level}. The next turn folds ${largest.label} into a summary.`}
      </span>
    </div>
  );
}

export { ConsequenceAlert };
