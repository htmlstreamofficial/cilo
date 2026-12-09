"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

const TEXT = "npx shadcn@latest add button";

// The button states the real result of the write: Copied once it succeeds,
// Couldn't copy when it fails, in a polite live region, then back to Copy.
function CopyButton() {
  const [result, setResult] = React.useState<"copied" | "failed" | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(TEXT);
    } catch {
      next = "failed";
    }
    setResult(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(null), 1500);
  }

  return (
    <Button variant="outline" onClick={copy}>
      {result === "copied" ? (
        <IconPlaceholder
          lucide="CheckIcon"
          tabler="IconCheck"
          hugeicons="Tick02Icon"
          phosphor="CheckIcon"
          remixicon="RiCheckLine"
          data-icon="inline-start"
        />
      ) : result === "failed" ? (
        <IconPlaceholder
          lucide="CircleAlertIcon"
          tabler="IconAlertCircle"
          hugeicons="AlertCircleIcon"
          phosphor="WarningCircleIcon"
          remixicon="RiErrorWarningLine"
          data-icon="inline-start"
        />
      ) : (
        <IconPlaceholder
          lucide="CopyIcon"
          tabler="IconCopy"
          hugeicons="Copy01Icon"
          phosphor="CopyIcon"
          remixicon="RiFileCopyLine"
          data-icon="inline-start"
        />
      )}
      <span aria-live="polite">
        {result === "copied"
          ? "Copied"
          : result === "failed"
            ? "Couldn't copy"
            : "Copy"}
      </span>
    </Button>
  );
}

export { CopyButton };
