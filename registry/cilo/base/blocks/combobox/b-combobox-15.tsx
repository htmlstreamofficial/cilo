"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

// `name` on the root submits the picked option, not whatever was typed, and
// `required` is met only by a pick.
function FormCombobox() {
  const id = React.useId();
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get("framework")));
  }

  return (
    <form className="flex w-64 flex-col gap-4" onSubmit={handleSubmit}>
      <Field>
        <FieldLabel htmlFor={id}>Framework</FieldLabel>
        <Combobox items={FRAMEWORKS} name="framework" required>
          <ComboboxInput id={id} placeholder="Select a framework" />
          <ComboboxContent>
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Button type="submit" className="self-start">
        Submit
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {submitted && `Submitted: ${submitted}`}
      </p>
    </form>
  );
}

export { FormCombobox };
