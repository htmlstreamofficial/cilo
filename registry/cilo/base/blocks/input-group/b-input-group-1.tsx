"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

function InputGroupDemo() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <IconPlaceholder
          lucide="SearchIcon"
          hugeicons="SearchIcon"
          phosphor="MagnifyingGlassIcon"
          tabler="IconSearch"
          remixicon="RiSearchLine"
        />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
    </InputGroup>
  );
}

export { InputGroupDemo };
