"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const SUGGESTIONS = [
  { label: "Standard · $4.99", rate: "Standard — 3–5 business days — $4.99" },
  { label: "Express · $12.99", rate: "Express — 1–2 business days — $12.99" },
  {
    label: "Free over $50",
    rate: "Free shipping — orders over $50 — 5–7 business days",
  },
];

// Each suggestion creates its rate in one press; the pressed button goes with the
// empty state, so focus continues on the list. A custom rate opens the host's own form.
function StarterSuggestionsEmpty({
  onAddCustom,
}: {
  onAddCustom?: () => void;
}) {
  const [rate, setRate] = React.useState<string | null>(null);
  const created = React.useRef(false);

  if (rate) {
    return (
      <ul
        ref={(node) => {
          if (!node || !created.current) return;
          created.current = false;
          node.focus();
        }}
        tabIndex={-1}
        aria-label="Shipping rates, 1 rate"
        className="flex w-full max-w-sm flex-col divide-y rounded-lg border text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <li className="px-3 py-2">{rate}</li>
      </ul>
    );
  }

  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="TruckIcon"
            hugeicons="DeliveryTruck01Icon"
            phosphor="TruckIcon"
            tabler="IconTruck"
            remixicon="RiTruckLine"
          />
        </EmptyMedia>
        <EmptyTitle>No shipping rates yet</EmptyTitle>
        <EmptyDescription>
          Customers can&apos;t check out until a rate exists. Start from a
          common one or add your own.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div
          role="group"
          aria-label="Suggested rates"
          className="flex flex-wrap justify-center gap-2"
        >
          {SUGGESTIONS.map((suggestion) => (
            <Button
              key={suggestion.label}
              variant="outline"
              size="sm"
              onClick={() => {
                created.current = true;
                setRate(suggestion.rate);
              }}
            >
              <IconPlaceholder
                lucide="PlusIcon"
                hugeicons="PlusSignIcon"
                phosphor="PlusIcon"
                tabler="IconPlus"
                remixicon="RiAddLine"
                data-icon="inline-start"
              />
              <span className="sr-only">Add</span> {suggestion.label}
            </Button>
          ))}
        </div>
        <Button variant="link" size="sm" onClick={onAddCustom}>
          Add custom rate
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export { StarterSuggestionsEmpty };
