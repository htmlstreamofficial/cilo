"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Option = { value: string; label: string; name: string; hint?: string };

// The trigger reads its text from `items`, so each label folds the hint in
// ("At launch, Oct 7"); in the list the name leads and the hint trails, muted.
const STARTS: Option[] = [
  { value: "now", label: "Now, Sep 25", name: "Now", hint: "Sep 25" },
  {
    value: "launch",
    label: "At launch, Oct 7",
    name: "At launch",
    hint: "Oct 7",
  },
];
const ENDS: Option[] = [
  { value: "never", label: "Never", name: "Never" },
  {
    value: "month",
    label: "End of month, Sep 30",
    name: "End of month",
    hint: "Sep 30",
  },
  {
    value: "quarter",
    label: "End of quarter, Dec 31",
    name: "End of quarter",
    hint: "Dec 31",
  },
];

function OptionText({ option }: { option: Option }) {
  return (
    <>
      {option.name}
      {option.hint && (
        <span className="text-muted-foreground tabular-nums">
          {" "}
          · {option.hint}
        </span>
      )}
    </>
  );
}

// End of month stays listed but disabled while the start falls after it; a
// start that moves past a chosen end resets the end to Never and says so.
function SelectWithHints() {
  const id = React.useId();
  const [start, setStart] = React.useState("now");
  const [end, setEnd] = React.useState("month");
  const [reset, setReset] = React.useState(false);
  const monthUnavailable = start === "launch";

  function changeStart(value: string | null) {
    if (!value) return;
    setStart(value);
    const moved = value === "launch" && end === "month";
    if (moved) setEnd("never");
    setReset(moved);
  }

  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor={`${id}-start`}>Starts</FieldLabel>
        <Select items={STARTS} value={start} onValueChange={changeStart}>
          <SelectTrigger id={`${id}-start`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {STARTS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <OptionText option={option} />
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-end`}>Ends</FieldLabel>
        <Select
          items={ENDS}
          value={end}
          onValueChange={(value) => {
            if (!value) return;
            setEnd(value);
            setReset(false);
          }}
        >
          <SelectTrigger
            id={`${id}-end`}
            aria-describedby={monthUnavailable ? `${id}-end-note` : undefined}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {ENDS.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.value === "month" && monthUnavailable}
                >
                  <OptionText option={option} />
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {monthUnavailable && (
          <FieldDescription id={`${id}-end-note`}>
            {`End of month comes before launch${reset ? ", so the end moved to Never" : ""}.`}
          </FieldDescription>
        )}
      </Field>
    </FieldGroup>
  );
}

export { SelectWithHints };
