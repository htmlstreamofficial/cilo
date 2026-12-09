"use client";

import * as React from "react";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

// The error reads the chosen set: it shows, with `aria-invalid` on the chips
// input, only while nothing is picked, and goes once a framework is.
function MultipleInvalidCombobox() {
  const anchor = useComboboxAnchor();
  const id = React.useId();
  const [picked, setPicked] = React.useState<string[]>([]);
  const invalid = picked.length === 0;

  return (
    <Field data-invalid={invalid || undefined} className="w-72">
      <FieldLabel htmlFor={id}>Frameworks</FieldLabel>
      <Combobox
        multiple
        autoHighlight
        items={FRAMEWORKS}
        value={picked}
        onValueChange={setPicked}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: string[]) => (
              <React.Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput id={id} aria-invalid={invalid} />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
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
      <FieldDescription>Please select at least one framework.</FieldDescription>
      {invalid && (
        <FieldError errors={[{ message: "This field is required." }]} />
      )}
    </Field>
  );
}

export { MultipleInvalidCombobox };
