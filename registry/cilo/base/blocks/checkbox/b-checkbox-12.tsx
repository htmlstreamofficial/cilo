"use client";

import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";

const NEEDS = ["Vegetarian", "Gluten-free", "Nut allergy"];
const NONE = "None of these";

function list(names: string[]) {
  return names.join(", ");
}

// "None of these" is an answer, unlike a blank question: it clears the other
// needs, any need clears it, and the status line names what was cleared.
function NoneOfTheseCheckboxGroup({
  onValueChange,
}: {
  onValueChange?: (value: string[]) => void;
}) {
  const id = React.useId();
  const [value, setValue] = React.useState<string[]>([]);
  const [cleared, setCleared] = React.useState<string[]>([]);

  function toggle(option: string, checked: boolean) {
    let next: string[];
    if (!checked) next = value.filter((v) => v !== option);
    else if (option === NONE) next = [NONE];
    else next = NEEDS.filter((n) => n === option || value.includes(n));
    setCleared(checked ? value.filter((v) => !next.includes(v)) : []);
    setValue(next);
    onValueChange?.(next);
  }

  const answer =
    value.length === 0
      ? "Not answered yet."
      : value[0] === NONE
        ? "Answered: no dietary needs."
        : `Answered: ${list(value)}.`;

  function option(name: string, index: number) {
    return (
      <Field key={name} orientation="horizontal">
        <Checkbox
          id={`${id}-${index}`}
          checked={value.includes(name)}
          onCheckedChange={(checked) => toggle(name, checked === true)}
        />
        <FieldLabel htmlFor={`${id}-${index}`} className="font-normal">
          {name}
        </FieldLabel>
      </Field>
    );
  }

  return (
    <FieldSet className="w-full max-w-xs" aria-describedby={`${id}-status`}>
      <FieldLegend variant="label">Dietary needs</FieldLegend>
      <FieldDescription>Choose all that apply, or {NONE}.</FieldDescription>
      <FieldGroup className="gap-3">
        {NEEDS.map(option)}
        <FieldSeparator />
        {option(NONE, NEEDS.length)}
      </FieldGroup>
      <FieldDescription id={`${id}-status`} aria-live="polite">
        {answer}
        {cleared.length > 0 && ` Cleared ${list(cleared)}.`}
      </FieldDescription>
    </FieldSet>
  );
}

export { NoneOfTheseCheckboxGroup };
