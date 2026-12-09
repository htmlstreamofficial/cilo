"use client";

import * as React from "react";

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
const UNAVAILABLE: Record<string, string> = {
  "Nuxt.js": "Vue is off for this team",
  Remix: "Now React Router",
};

// A disabled item stays visible but is skipped by the keyboard and can't be
// picked; its reason is part of the option, so it is read out with the name.
function DisabledItemsCombobox() {
  const id = React.useId();

  return (
    <Field className="w-72">
      <FieldLabel htmlFor={id}>Framework</FieldLabel>
      <Combobox items={FRAMEWORKS}>
        <ComboboxInput id={id} placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem
                key={item}
                value={item}
                disabled={item in UNAVAILABLE}
              >
                {item}
                {item in UNAVAILABLE && (
                  <span className="ms-auto text-xs text-muted-foreground">
                    {UNAVAILABLE[item]}
                  </span>
                )}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

export { DisabledItemsCombobox };
