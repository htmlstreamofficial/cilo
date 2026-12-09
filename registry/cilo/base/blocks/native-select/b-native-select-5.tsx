"use client";

import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

// The two sizes, matching the Select trigger heights.
function NativeSelectSizes() {
  return (
    <div className="flex flex-col gap-4">
      <NativeSelect size="sm" aria-label="Fruit, small">
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      </NativeSelect>
      <NativeSelect size="default" aria-label="Fruit, default">
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}

export { NativeSelectSizes };
