"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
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
import { Field, FieldLabel } from "@/components/ui/field";

const LABELS = [
  "Bug",
  "Design",
  "Backend",
  "Frontend",
  "Docs",
  "Security",
  "Performance",
];

// Clearing the search and clearing the answer are separate controls: the ✕ in
// the field empties only the typed text, Clear all empties the chosen labels.
function ClearAllCombobox() {
  const anchor = useComboboxAnchor();
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [labels, setLabels] = React.useState(LABELS.slice(0, 4));
  const [query, setQuery] = React.useState("");

  function clearQuery() {
    setQuery("");
    inputRef.current?.focus();
  }

  function clearAll() {
    setLabels([]);
    inputRef.current?.focus();
  }

  return (
    <Field className="w-80">
      <FieldLabel htmlFor={id}>Labels</FieldLabel>
      <Combobox
        multiple
        autoHighlight
        items={LABELS}
        value={labels}
        onValueChange={setLabels}
        inputValue={query}
        onInputValueChange={setQuery}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values: string[]) => (
              <React.Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id={id}
                  ref={inputRef}
                  placeholder={values.length === 0 ? "Add labels" : undefined}
                />
                {query !== "" && (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Clear search"
                    onClick={clearQuery}
                  >
                    <IconPlaceholder
                      lucide="XIcon"
                      tabler="IconX"
                      hugeicons="Cancel01Icon"
                      phosphor="XIcon"
                      remixicon="RiCloseLine"
                    />
                  </Button>
                )}
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No labels found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {labels.length} selected
        </p>
        <Button
          variant="outline"
          size="sm"
          disabled={labels.length === 0}
          onClick={clearAll}
        >
          Clear all
        </Button>
      </div>
    </Field>
  );
}

export { ClearAllCombobox };
