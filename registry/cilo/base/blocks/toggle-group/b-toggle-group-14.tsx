"use client";

import * as React from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const TONES = [
  {
    value: "plain",
    label: "Just the facts",
    hint: "For a customer who wants a time and nothing else",
    draft: "Hi Maya, your delivery is booked for Thursday between 9 and 11 am.",
  },
  {
    value: "warm",
    label: "Reassure",
    hint: "For a customer who has been waiting and rang to check",
    draft:
      "Hi Maya, thanks for bearing with us. Your delivery is booked for Thursday between 9 and 11 am, and we'll text when the driver is close.",
  },
];

// Each item's tooltip says who the tone suits; it is a pointer-only hint
// (Base UI tooltips add no description), the item's label stands on its own.
function ToggleGroupTone() {
  const [tone, setTone] = React.useState("plain");
  const draft = TONES.find((option) => option.value === tone)?.draft;

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ToggleGroup
        variant="outline"
        size="sm"
        value={[tone]}
        onValueChange={(value) => value[0] && setTone(value[0])}
        aria-label="Tone"
      >
        {TONES.map((option) => (
          <Tooltip key={option.value}>
            <TooltipTrigger render={<ToggleGroupItem value={option.value} />}>
              {option.label}
            </TooltipTrigger>
            <TooltipContent side="bottom">{option.hint}</TooltipContent>
          </Tooltip>
        ))}
      </ToggleGroup>
      <p className="rounded-lg border p-3 text-sm">{draft}</p>
    </div>
  );
}

export { ToggleGroupTone };
