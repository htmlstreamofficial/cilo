"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
const SIDES = [
  { side: "inline-start", label: "Inline start" },
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
  { side: "inline-end", label: "Inline end" },
] as const;

// `side` on ComboboxContent places the popup; the logical sides follow the text direction.
function SidesCombobox() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {SIDES.map(({ side, label }) => (
        <Combobox key={side} items={FRAMEWORKS}>
          <ComboboxInput
            aria-label={`Framework, popup ${label.toLowerCase()}`}
            placeholder={label}
            className="w-32"
          />
          <ComboboxContent side={side}>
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
      ))}
    </div>
  );
}

export { SidesCombobox };
