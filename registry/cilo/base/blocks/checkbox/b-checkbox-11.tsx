"use client";

import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const TOPICS = [
  "Design",
  "Engineering",
  "Research",
  "Sales",
  "Support",
  "Marketing",
];
const LIMIT = 3;

// The limit is stated before it is reached; at the limit only unchecked topics
// lock, so a checked one can always be cleared to make room for another.
function ChoiceLimitCheckboxGroup({
  onValueChange,
}: {
  onValueChange?: (topics: string[]) => void;
}) {
  const id = React.useId();
  const [topics, setTopics] = React.useState(["Design", "Engineering"]);
  const full = topics.length >= LIMIT;

  function toggle(topic: string, checked: boolean) {
    const next = TOPICS.filter((t) =>
      t === topic ? checked : topics.includes(t),
    );
    setTopics(next);
    onValueChange?.(next);
  }

  return (
    <FieldSet className="w-full max-w-xs" aria-describedby={`${id}-status`}>
      <FieldLegend variant="label">Topics for your digest</FieldLegend>
      <FieldDescription>Pick up to {LIMIT}.</FieldDescription>
      <FieldGroup className="gap-3">
        {TOPICS.map((topic, index) => {
          const locked = full && !topics.includes(topic);

          return (
            <Field key={topic} orientation="horizontal" data-disabled={locked}>
              <Checkbox
                id={`${id}-${index}`}
                disabled={locked}
                checked={topics.includes(topic)}
                onCheckedChange={(checked) => toggle(topic, checked === true)}
              />
              <FieldLabel htmlFor={`${id}-${index}`} className="font-normal">
                {topic}
              </FieldLabel>
            </Field>
          );
        })}
      </FieldGroup>
      <FieldDescription id={`${id}-status`} aria-live="polite">
        {topics.length} of {LIMIT} chosen.
        {full && " Uncheck one to pick another."}
      </FieldDescription>
    </FieldSet>
  );
}

export { ChoiceLimitCheckboxGroup };
