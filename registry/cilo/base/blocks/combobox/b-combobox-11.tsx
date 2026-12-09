"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const ITEMS = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);

// The popup caps its height and scrolls; filtering keeps a long list usable.
function LargeListCombobox() {
  return (
    <Combobox items={ITEMS}>
      <ComboboxInput placeholder="Search from 100 items" />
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
  );
}

export { LargeListCombobox };
