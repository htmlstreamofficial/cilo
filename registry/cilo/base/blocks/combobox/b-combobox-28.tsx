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
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

type Warehouse = { id: string; name: string; archivedOn?: string };

const WAREHOUSES: Warehouse[] = [
  { id: "leeds", name: "Leeds North", archivedOn: "Oct 2" },
  { id: "manchester", name: "Manchester Central" },
  { id: "bristol", name: "Bristol Docks" },
  { id: "glasgow", name: "Glasgow East" },
];

// The saved warehouse was archived: it stays the value and says so, its row
// can't be picked again, and only the person's own pick replaces it.
function UnavailableValueCombobox() {
  const id = React.useId();
  const [value, setValue] = React.useState<Warehouse | null>(WAREHOUSES[0]!);

  return (
    <Field className="w-72">
      <FieldLabel htmlFor={id}>Ship from</FieldLabel>
      <Combobox<Warehouse>
        items={WAREHOUSES}
        value={value}
        onValueChange={setValue}
        itemToStringLabel={(warehouse) => warehouse.name}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        <ComboboxInput id={id} placeholder="Select a warehouse" />
        <ComboboxContent>
          <ComboboxEmpty>No warehouses found.</ComboboxEmpty>
          <ComboboxList>
            {(warehouse: Warehouse) => (
              <ComboboxItem
                key={warehouse.id}
                value={warehouse}
                disabled={warehouse.archivedOn !== undefined}
              >
                <span className="flex-1">{warehouse.name}</span>
                {warehouse.archivedOn && (
                  <span className="text-xs text-muted-foreground">
                    Archived
                  </span>
                )}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>
        {value?.archivedOn
          ? `${value.name} was archived on ${value.archivedOn}. Orders keep it until you pick another warehouse.`
          : "Where new orders ship from."}
      </FieldDescription>
    </Field>
  );
}

export { UnavailableValueCombobox };
