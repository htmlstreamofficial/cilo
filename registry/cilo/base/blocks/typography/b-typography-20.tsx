"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

const FACTS = [
  { label: "Email", field: "email", value: "ines.moreau@example.com" },
  { label: "Phone", field: "phone", value: "+33 6 12 34 56 78" },
  { label: "Tracking", field: "tracking number", value: "6A12345678901" },
];

// Every button keeps its field's name; the check marks only the last copy and
// one status line names the field. A refused write selects the value instead.
function DescriptionListWithCopy() {
  const [copied, setCopied] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState({ text: "", count: 0 });
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const values = React.useRef<Record<string, HTMLElement | null>>({});

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function announce(text: string) {
    setStatus((current) => ({ text, count: current.count + 1 }));
  }

  function selectValue(field: string) {
    const node = values.current[field];
    const selection = window.getSelection();
    setCopied(null);
    if (!node || !selection) return;
    selection.selectAllChildren(node);

    announce(
      `Couldn't copy ${field}. It's selected so you can copy it yourself.`,
    );
  }

  function copy(field: string, value: string) {
    if (!navigator.clipboard) return selectValue(field);
    navigator.clipboard.writeText(value).then(
      () => {
        setCopied(field);
        announce(`${field[0]!.toUpperCase()}${field.slice(1)} copied`);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(null), 2000);
      },
      () => selectValue(field),
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col">
      <dl className="grid grid-cols-3 gap-x-4 gap-y-3 text-sm">
        {FACTS.map((fact) => (
          <div key={fact.field} className="contents">
            <dt className="text-muted-foreground">{fact.label}</dt>
            <dd className="col-span-2 flex min-w-0 items-center gap-2">
              <span
                ref={(node) => {
                  values.current[fact.field] = node;
                }}
                className="min-w-0 flex-1 break-words"
              >
                {fact.value}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={`Copy ${fact.field}`}
                onClick={() => copy(fact.field, fact.value)}
              >
                {copied === fact.field ? (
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
            </dd>
          </div>
        ))}
      </dl>
      {/* A new span per message, so copying the same field twice is announced again. */}
      <p role="status" className="sr-only">
        <span key={status.count}>{status.text}</span>
      </p>
    </div>
  );
}

export { DescriptionListWithCopy };
