"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

type Option = { value: string; label: string; create?: true };

const COLLECTIONS: Option[] = [
  { value: "Best sellers", label: "Best sellers" },
  { value: "New arrivals", label: "New arrivals" },
  { value: "Back in stock", label: "Back in stock" },
  { value: "Clearance", label: "Clearance" },
  { value: "Gift guide", label: "Gift guide" },
];

function sameName(a: string, b: string) {
  return a.toLocaleLowerCase() === b.toLocaleLowerCase();
}

// Typed text never becomes a value by itself: only the explicit Create row,
// offered while no option has that exact name, adds it to the list and picks it.
function CreatableCombobox() {
  const id = React.useId();
  const [options, setOptions] = React.useState(COLLECTIONS);
  const [value, setValue] = React.useState<Option | null>(null);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("");
  const name = query.trim();
  const canCreate =
    name !== "" && !options.some((o) => sameName(o.label, name));
  const items: Option[] = canCreate
    ? [
        ...options,
        { value: `create:${name}`, label: `Create “${name}”`, create: true },
      ]
    : options;

  function pick(picked: Option | null) {
    if (picked?.create) {
      const label = picked.value.slice("create:".length);
      const created = { value: label, label };
      setOptions([...options, created]);
      setValue(created);
      setStatus(`Created “${created.label}”.`);
      return;
    }
    setValue(picked);
    setStatus("");
  }

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={id}>Collection</FieldLabel>
      <Combobox
        items={items}
        value={value}
        onValueChange={pick}
        onInputValueChange={setQuery}
        isItemEqualToValue={(a, b) => a.value === b.value}
        filter={(item, q) =>
          item.create === true ||
          item.label.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase())
        }
      >
        <ComboboxInput id={id} placeholder="Pick or create a collection" />
        <ComboboxContent>
          <ComboboxEmpty>No collections found.</ComboboxEmpty>
          <ComboboxList>
            {(item: Option) => (
              <ComboboxItem key={item.value} value={item}>
                {item.create && (
                  <IconPlaceholder
                    lucide="PlusIcon"
                    tabler="IconPlus"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    remixicon="RiAddLine"
                  />
                )}
                <span className="min-w-0 truncate">{item.label}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p
        role="status"
        className="text-sm wrap-break-word text-muted-foreground"
      >
        {status}
      </p>
    </Field>
  );
}

export { CreatableCombobox };
