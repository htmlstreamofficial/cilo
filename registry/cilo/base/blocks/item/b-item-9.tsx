"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";

function ItemLink() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item render={<a href="#" />}>
        <ItemContent>
          <ItemTitle>Visit our documentation</ItemTitle>
          <ItemDescription>
            Learn how to get started with our components.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <IconPlaceholder
            lucide="ChevronRightIcon"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            tabler="IconChevronRight"
            remixicon="RiArrowRightSLine"
            className="size-4"
          />
        </ItemActions>
      </Item>
      <Item
        variant="outline"
        render={<a href="#" target="_blank" rel="noopener noreferrer" />}
      >
        <ItemContent>
          <ItemTitle>External resource</ItemTitle>
          <ItemDescription>
            Opens in a new tab with security attributes.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <IconPlaceholder
            lucide="ExternalLinkIcon"
            hugeicons="LinkSquare02Icon"
            phosphor="ArrowSquareOutIcon"
            tabler="IconExternalLink"
            remixicon="RiExternalLinkLine"
            className="size-4"
          />
        </ItemActions>
      </Item>
    </div>
  );
}

export { ItemLink };
