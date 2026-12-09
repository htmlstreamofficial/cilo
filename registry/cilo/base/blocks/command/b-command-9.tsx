"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const THEMES = ["Light", "Dark", "System"];

// `data-checked` shows the item's built-in check on the applied value; the
// highlight only says where Enter would act.
function CheckedCommand() {
  const [theme, setTheme] = React.useState("System");

  return (
    <Card className="max-w-sm p-0">
      <CardContent className="p-0">
        <Command>
          <CommandInput placeholder="Search themes…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Theme">
              {THEMES.map((option) => (
                <CommandItem
                  key={option}
                  data-checked={theme === option}
                  aria-checked={theme === option}
                  onSelect={() => setTheme(option)}
                >
                  {option}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CardContent>
    </Card>
  );
}

export { CheckedCommand };
