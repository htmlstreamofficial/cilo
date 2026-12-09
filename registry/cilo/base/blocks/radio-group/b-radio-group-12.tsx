"use client";

import * as React from "react";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const SAVED = "same-day";

const OPTIONS = [
  {
    value: SAVED,
    label: "Courier same-day",
    reason: "No longer offered for this postcode.",
    offered: false,
  },
  { value: "standard", label: "Standard, 2–3 days", offered: true },
  { value: "pickup", label: "Pickup point", offered: true },
];

// The saved answer stays shown and selected though it is no longer offered: nothing is
// picked for the person, they may move off it, and once they do it cannot come back.
function RetiredSavedAnswerRadioGroup() {
  const id = React.useId();
  const [delivery, setDelivery] = React.useState(SAVED);
  const keptSaved = delivery === SAVED;

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Delivery for order 5521
      </FieldLegend>
      <RadioGroup
        value={delivery}
        onValueChange={(value) => setDelivery(value as string)}
        aria-labelledby={`${id}-legend`}
        aria-describedby={`${id}-note`}
      >
        {OPTIONS.map((option) => (
          <Field
            key={option.value}
            orientation="horizontal"
            data-disabled={!option.offered || undefined}
          >
            <RadioGroupItem
              value={option.value}
              id={`${id}-${option.value}`}
              disabled={!option.offered}
              aria-describedby={
                option.reason ? `${id}-${option.value}-reason` : undefined
              }
            />
            <FieldContent>
              <FieldLabel
                htmlFor={`${id}-${option.value}`}
                className="font-normal"
              >
                {option.label}
              </FieldLabel>
              {option.reason && (
                <FieldDescription id={`${id}-${option.value}-reason`}>
                  {option.reason}
                </FieldDescription>
              )}
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
      <FieldDescription id={`${id}-note`}>
        {keptSaved
          ? "Your order keeps same-day until you pick another option. Once changed, it cannot be chosen again."
          : "Same-day is no longer offered here, so it cannot be chosen again."}
      </FieldDescription>
    </FieldSet>
  );
}

export { RetiredSavedAnswerRadioGroup };
