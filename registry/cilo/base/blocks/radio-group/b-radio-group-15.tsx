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

const PLANS = [
  {
    value: "starter",
    name: "Starter",
    description: "One project and up to 3 seats, for trying things out.",
  },
  {
    value: "team",
    name: "Team",
    description: "Shared projects, up to 20 seats and email support.",
  },
  {
    value: "business",
    name: "Business",
    description: "Unlimited seats, single sign-on and an audit log.",
  },
  {
    value: "enterprise",
    name: "Enterprise",
    description: "A dedicated region, custom contracts and a named contact.",
  },
];

// Each plan has a details link of its own, so only the radio and its label pick
// the plan; reading the comparison never does. Arrows follow the reading order.
function PlanDetailsLinkRadioGroup() {
  const id = React.useId();
  const [plan, setPlan] = React.useState("team");

  return (
    <FieldSet className="w-full max-w-xl">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Plan
      </FieldLegend>
      <RadioGroup
        value={plan}
        onValueChange={(value) => setPlan(value as string)}
        aria-labelledby={`${id}-legend`}
        className="grid gap-2 sm:grid-cols-2"
      >
        {PLANS.map((p) => (
          <Field key={p.value} orientation="horizontal">
            <RadioGroupItem
              value={p.value}
              id={`${id}-${p.value}`}
              aria-describedby={`${id}-${p.value}-description`}
            />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-${p.value}`}>{p.name}</FieldLabel>
              <FieldDescription id={`${id}-${p.value}-description`}>
                {p.description}
              </FieldDescription>
              <a
                href={`#compare-${p.value}`}
                className="w-fit text-sm underline underline-offset-4"
              >
                Compare features <span className="sr-only">of {p.name}</span>
              </a>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

export { PlanDetailsLinkRadioGroup };
