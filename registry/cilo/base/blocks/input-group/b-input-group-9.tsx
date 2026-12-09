"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

function InputGroupKbd() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <IconPlaceholder
          lucide="SearchIcon"
          hugeicons="SearchIcon"
          phosphor="MagnifyingGlassIcon"
          tabler="IconSearch"
          remixicon="RiSearchLine"
          className="text-muted-foreground"
        />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  );
}

export { InputGroupKbd };
