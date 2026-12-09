"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

// Open balances as of a fixed date, in cents, with their age in days.
const BALANCES = [
  { cents: 1240, days: 12 },
  { cents: 2875, days: 45 },
  { cents: 3610, days: 64 },
  { cents: 4490, days: 38 },
  { cents: 4999, days: 91 },
  { cents: 5200, days: 40 },
  { cents: 5830, days: 33 },
  { cents: 6125, days: 72 },
  { cents: 6740, days: 18 },
  { cents: 7120, days: 55 },
  { cents: 8800, days: 47 },
  { cents: 9450, days: 120 },
  { cents: 12000, days: 36 },
  { cents: 3300, days: 22 },
  { cents: 1875, days: 150 },
  { cents: 15600, days: 95 },
];

type Rule = { limit: number; age: number };

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
function dollars(n: number) {
  return `$${n}`;
}
function days(n: number) {
  return `${n} days`;
}

// A balance goes when it is under the limit and older than the age, both at once.
function writtenOff({ limit, age }: Rule) {
  const hit = BALANCES.filter((b) => b.cents < limit * 100 && b.days > age);

  return { count: hit.length, cents: hit.reduce((sum, b) => sum + b.cents, 0) };
}

function preview(next: Rule, now: Rule, inForce: string) {
  const after = writtenOff(next);
  const before = writtenOff(now);
  const diff = after.count - before.count;
  const balances = after.count === 1 ? "1 balance" : `${after.count} balances`;
  const compared =
    diff === 0
      ? `the same as with ${inForce}`
      : `${Math.abs(diff)} ${diff > 0 ? "more" : "fewer"} than with ${inForce}`;

  return `${balances} (${usd.format(after.cents / 100)}) would be written off now, ${compared}.`;
}

type Token = {
  title: string;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  format: (n: number) => string;
  error: string;
  describe: (n: number) => string;
  onSave: (n: number) => void;
};

// Mounts with the popup, so every opening starts from the value in force.
function Editor({
  token,
  inputRef,
  close,
}: {
  token: Token;
  inputRef: React.RefObject<HTMLInputElement | null>;
  close: () => void;
}) {
  const id = React.useId();
  const [draft, setDraft] = React.useState(String(token.value));
  const [error, setError] = React.useState(false);

  const n = Number(draft);
  const valid = /^\d+$/.test(draft.trim()) && n >= token.min && n <= token.max;

  React.useEffect(() => {
    inputRef.current?.select();
  }, [inputRef]);

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!valid) {
      setError(true);
      return;
    }
    if (n !== token.value) token.onSave(n);
    close();
  }

  return (
    <form noValidate onSubmit={save} className="flex flex-col gap-4">
      <Field data-invalid={error || undefined}>
        <FieldLabel htmlFor={`${id}-input`}>{token.label}</FieldLabel>
        <Input
          ref={inputRef}
          id={`${id}-input`}
          inputMode="numeric"
          autoComplete="off"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setError(false);
          }}
          aria-invalid={error || undefined}
          aria-describedby={
            error ? `${id}-error` : valid ? `${id}-preview` : undefined
          }
        />
        {valid && !error && (
          <FieldDescription id={`${id}-preview`}>
            {token.describe(n)}
          </FieldDescription>
        )}
        {error && <FieldError id={`${id}-error`}>{token.error}</FieldError>}
      </Field>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={close}>
          Cancel
        </Button>
        <Button type="submit" size="sm">
          Save
        </Button>
      </div>
    </form>
  );
}

// The value's own text leads the trigger's name; the hint after it says which value.
function ValuePopover({ token }: { token: Token }) {
  const [open, setOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="link" className="h-auto p-0" />}>
        {token.format(token.value)}{" "}
        <span className="sr-only">{token.hint}</span>
      </PopoverTrigger>
      <PopoverContent align="start" initialFocus={inputRef}>
        <PopoverHeader>
          <PopoverTitle>{token.title}</PopoverTitle>
          <PopoverDescription>
            In force: {token.format(token.value)}
          </PopoverDescription>
        </PopoverHeader>
        <Editor
          token={token}
          inputRef={inputRef}
          close={() => setOpen(false)}
        />
      </PopoverContent>
    </Popover>
  );
}

// A write-off rule read as a sentence: each value opens its own editor, which
// previews against today's balances what the new value would write off.
function InlineValuePopover() {
  const [rule, setRule] = React.useState<Rule>({ limit: 50, age: 30 });

  return (
    <p className="max-w-sm text-sm">
      Write off balances under{" "}
      <ValuePopover
        token={{
          title: "Write-off limit",
          label: "Amount ($)",
          hint: "write-off limit",
          value: rule.limit,
          min: 1,
          max: 500,
          format: dollars,
          error: "Enter a whole amount from $1 to $500.",
          describe: (limit) =>
            preview({ ...rule, limit }, rule, dollars(rule.limit)),
          onSave: (limit) => setRule((current) => ({ ...current, limit })),
        }}
      />{" "}
      that are older than{" "}
      <ValuePopover
        token={{
          title: "Minimum age",
          label: "Age (days)",
          hint: "minimum age",
          value: rule.age,
          min: 7,
          max: 180,
          format: days,
          error: "Enter a whole number of days from 7 to 180.",
          describe: (age) => preview({ ...rule, age }, rule, days(rule.age)),
          onSave: (age) => setRule((current) => ({ ...current, age })),
        }}
      />
      .
    </p>
  );
}

export { InlineValuePopover };
