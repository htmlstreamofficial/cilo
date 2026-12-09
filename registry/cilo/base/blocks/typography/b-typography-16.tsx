"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

const COMMAND = "npx shadcn@latest add @cilo/b-typography-16";

// The $ is a prompt, drawn apart so it is neither selected nor copied. Only a
// confirmed write shows the check (two seconds); a refused one selects the command.
function TypographyCommandWithCopy() {
  const [copied, setCopied] = React.useState(false);
  const [status, setStatus] = React.useState({ text: "", count: 0 });
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const commandRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function announce(text: string) {
    setStatus((current) => ({ text, count: current.count + 1 }));
  }

  // A refused write selects the command instead, so it can still be copied by hand.
  function selectCommand() {
    const selection = window.getSelection();
    if (!commandRef.current || !selection) return;
    selection.selectAllChildren(commandRef.current);
    announce(
      "Couldn't copy. The command is selected so you can copy it yourself.",
    );
  }

  function copy() {
    if (!navigator.clipboard) return selectCommand();
    navigator.clipboard.writeText(COMMAND).then(() => {
      setCopied(true);
      announce("Command copied");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }, selectCommand);
  }

  return (
    <div className="flex w-full max-w-lg items-center gap-3 rounded-lg border bg-muted/50 py-1 ps-4 pe-1">
      <span
        aria-hidden="true"
        className="font-mono text-sm text-muted-foreground select-none"
      >
        $
      </span>
      <code
        ref={commandRef}
        tabIndex={0}
        aria-label="Shell command"
        className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-sm whitespace-nowrap"
      >
        {COMMAND}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Copy command"
        onClick={copy}
      >
        {copied ? (
          <IconPlaceholder
            lucide="CheckIcon"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            tabler="IconCheck"
            remixicon="RiCheckLine"
          />
        ) : (
          <IconPlaceholder
            lucide="CopyIcon"
            hugeicons="CopyIcon"
            phosphor="CopyIcon"
            tabler="IconCopy"
            remixicon="RiFileCopyLine"
          />
        )}
      </Button>
      {/* A new span per message, so a second copy is announced again. */}
      <span role="status" className="sr-only">
        <span key={status.count}>{status.text}</span>
      </span>
    </div>
  );
}

export { TypographyCommandWithCopy };
