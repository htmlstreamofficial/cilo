"use client";

import * as React from "react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const SOURCE = `import { formatCurrency } from "./format";

export function orderTotal(items: { price: number; quantity: number }[]) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return formatCurrency(total, { currency: "EUR", minimumFractionDigits: 2 });
}

export function orderSummary(items: { price: number; quantity: number }[]) {
  return \`\${items.length} items, \${orderTotal(items)} in total, VAT included\`;
}`;

const OUTPUT = [
  "✓ compiled 48 modules in 412 ms",
  "✓ orderTotal sums price × quantity",
  "✓ orderTotal formats euros with two decimals",
  "✓ orderSummary counts the items",
  "✓ orderSummary includes the total",
  "! format.ts: unused import of round",
  "! order.ts: line 4 is longer than 80 characters",
  "✓ 18 tests passed",
  "✓ 0 failed, 2 warnings",
  "Watching for changes…",
];

// Each panel owns its scroll: long lines scroll sideways inside Source and the
// log scrolls down inside Output, so neither widens the group.
function ResizablePanelsThatScroll() {
  const sourceId = React.useId();
  const outputId = React.useId();

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-64 max-w-2xl rounded-lg border"
    >
      <ResizablePanel defaultSize="60%" minSize="30%">
        <div className="flex h-full flex-col">
          <h3
            id={sourceId}
            className="border-b px-3 py-2 text-sm font-semibold"
          >
            Source
          </h3>
          {/* Focusable so the keyboard can scroll it; named by its heading. */}
          <div
            role="region"
            aria-labelledby={sourceId}
            tabIndex={0}
            className="min-h-0 flex-1 overflow-auto p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <pre className="font-mono text-xs leading-relaxed">{SOURCE}</pre>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Source width" />
      <ResizablePanel defaultSize="40%" minSize="25%">
        <div className="flex h-full flex-col">
          <h3
            id={outputId}
            className="border-b px-3 py-2 text-sm font-semibold"
          >
            Output
          </h3>
          <div
            role="region"
            aria-labelledby={outputId}
            tabIndex={0}
            className="min-h-0 flex-1 overflow-auto p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <ul className="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
              {OUTPUT.map((line) => (
                <li key={line} className="whitespace-nowrap">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export { ResizablePanelsThatScroll };
