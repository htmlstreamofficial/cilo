"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

function ButtonGroupInput() {
  return (
    <ButtonGroup>
      <Input placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <IconPlaceholder
          lucide="SearchIcon"
          hugeicons="SearchIcon"
          phosphor="MagnifyingGlassIcon"
          tabler="IconSearch"
          remixicon="RiSearchLine"
        />
      </Button>
    </ButtonGroup>
  );
}

export { ButtonGroupInput };
