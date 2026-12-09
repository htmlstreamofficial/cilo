"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function minimumError(minimum: string) {
  const value = Number(minimum);
  if (!minimum || Number.isNaN(value) || value < 20) {
    return "A minimum order under $20 costs more to ship than it earns.";
  }

  return null;
}

// Submitting opens the folded section holding an error and focuses the field that failed;
// from then on the error follows the input. "Saved" names the submitted values.
function FoldedErrorField() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [minimum, setMinimum] = React.useState("5");
  const [tried, setTried] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const minimumRef = React.useRef<HTMLInputElement>(null);
  const error = tried ? minimumError(minimum) : null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (minimumError(minimum)) {
      setTried(true);
      setSaved(false);
      setOpen(true);
      requestAnimationFrame(() => minimumRef.current?.focus());
      return;
    }
    setTried(false);
    setSaved(true);
  };

  return (
    <form
      onSubmit={submit}
      onChange={() => setSaved(false)}
      noValidate
      className="w-full max-w-sm"
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={`${id}-name`}>Offer name</FieldLabel>
          <Input id={`${id}-name`} defaultValue="Autumn market" />
        </Field>
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                className="-ms-2 min-w-0 max-w-full"
              />
            }
          >
            <IconPlaceholder
              lucide="ChevronRightIcon"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              tabler="IconChevronRight"
              remixicon="RiArrowRightSLine"
              data-icon="inline-start"
              className="transition-transform in-aria-expanded:rotate-90"
            />
            Restrictions
            <span className="min-w-0 truncate text-muted-foreground">
              · {minimum ? `minimum $${minimum}` : "no minimum"}
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="pt-3">
              <Field data-invalid={error ? true : undefined}>
                <FieldLabel htmlFor={`${id}-minimum`}>
                  Minimum order ($)
                </FieldLabel>
                <Input
                  id={`${id}-minimum`}
                  ref={minimumRef}
                  inputMode="decimal"
                  value={minimum}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`${id}-minimum-help`}
                  onChange={(e) => setMinimum(e.target.value)}
                />
                {error ? (
                  <FieldError id={`${id}-minimum-help`}>{error}</FieldError>
                ) : (
                  <FieldDescription id={`${id}-minimum-help`}>
                    Leave at $20 or more.
                  </FieldDescription>
                )}
              </Field>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <Field orientation="horizontal">
          <Button type="submit">Save offer</Button>
          <p role="status" className="text-sm text-muted-foreground">
            {saved && "Saved"}
          </p>
        </Field>
      </FieldGroup>
    </form>
  );
}

export { FoldedErrorField };
