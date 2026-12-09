"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

const TASKS = [
  { title: "Pour level 2 deck", done: 3, total: 5, failed: false },
  { title: "Order rebar", done: 4, total: 4, failed: false },
  { title: "Inspect formwork", done: 1, total: 3, failed: true },
];

// Each row counts its own units with max, and the readout and announcement
// say "n of m"; a failed row says so in both instead of only in color.
function ProgressTaskRows() {
  const [retried, setRetried] = React.useState<string[]>([]);
  const resumed = React.useRef<HTMLParagraphElement>(null);

  // Retry leaves with its row, so focus moves to the line that replaces it.
  React.useEffect(() => {
    if (retried.length) resumed.current?.focus();
  }, [retried]);

  return (
    <ul className="flex w-full max-w-sm flex-col gap-4">
      {TASKS.map((task) => {
        const failed = task.failed && !retried.includes(task.title);
        const again = task.failed && !failed;
        return (
          <li key={task.title} className="flex flex-col gap-2">
            <Progress
              value={task.done}
              max={task.total}
              getAriaValueText={(_, value) =>
                `${failed ? "Failed at " : ""}${value} of ${task.total}`
              }
            >
              <ProgressLabel>{task.title}</ProgressLabel>
              <ProgressValue>
                {(_, value) =>
                  `${failed ? "Failed · " : ""}${value}/${task.total}`
                }
              </ProgressValue>
            </Progress>
            {failed && (
              <Button
                variant="outline"
                size="sm"
                className="self-start"
                aria-label={`Retry ${task.title}`}
                onClick={() => setRetried((list) => [...list, task.title])}
              >
                Retry
              </Button>
            )}
            {task.failed && (
              <p
                ref={again ? resumed : undefined}
                tabIndex={-1}
                role="status"
                className={cn(
                  again
                    ? "text-xs text-muted-foreground outline-none"
                    : "sr-only",
                )}
              >
                {again &&
                  `Retrying from ${task.done} of ${task.total}; the finished part is kept.`}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export { ProgressTaskRows };
