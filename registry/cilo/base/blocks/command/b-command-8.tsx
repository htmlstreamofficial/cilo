"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

type Page = "root" | "theme";

const THEMES = ["Light", "Dark", "System"];

// A row ending in … opens a nested page, query reset; a Back row filtering never
// hides, or Backspace on empty, returns. A choice applies and shows on its parent row.
function ScopedCommand() {
  const [page, setPage] = React.useState<Page>("root");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [search, setSearch] = React.useState("");
  const [theme, setTheme] = React.useState("System");

  function open(next: Page) {
    setPage(next);
    setSearch("");
    inputRef.current?.focus();
  }

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !search && page !== "root") {
                event.preventDefault();
                setPage("root");
              }
            }}
          >
            <CommandInput
              ref={inputRef}
              placeholder={
                page === "root" ? "Search commands…" : "Choose a theme…"
              }
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              {page === "root" && (
                <CommandGroup heading="Commands">
                  <CommandItem onSelect={() => open("theme")}>
                    <IconPlaceholder
                      lucide="PaletteIcon"
                      hugeicons="ColorsIcon"
                      phosphor="PaletteIcon"
                      tabler="IconPalette"
                      remixicon="RiPaletteLine"
                    />
                    <span>Change theme…</span>
                    <span className="text-muted-foreground">{theme}</span>
                  </CommandItem>
                  <CommandItem>
                    <IconPlaceholder
                      lucide="SettingsIcon"
                      hugeicons="Settings01Icon"
                      phosphor="GearIcon"
                      tabler="IconSettings"
                      remixicon="RiSettings3Line"
                    />
                    <span>Open settings</span>
                  </CommandItem>
                </CommandGroup>
              )}
              {page === "theme" && (
                <>
                  <CommandGroup forceMount>
                    <CommandItem forceMount onSelect={() => open("root")}>
                      <IconPlaceholder
                        lucide="ArrowLeftIcon"
                        hugeicons="ArrowLeft01Icon"
                        phosphor="ArrowLeftIcon"
                        tabler="IconArrowLeft"
                        remixicon="RiArrowLeftLine"
                      />
                      <span>Back to commands</span>
                    </CommandItem>
                  </CommandGroup>
                  <CommandGroup heading="Theme">
                    {THEMES.map((option) => (
                      <CommandItem
                        key={option}
                        data-checked={theme === option}
                        aria-checked={theme === option}
                        onSelect={() => {
                          setTheme(option);
                          open("root");
                        }}
                      >
                        {option}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <p role="status" className="text-sm text-muted-foreground">
        Theme: {theme}
      </p>
    </div>
  );
}

export { ScopedCommand };
