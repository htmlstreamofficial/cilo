"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

function ItemDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>
            A simple item with title and description.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" render={<a href="#" />}>
        <ItemMedia>
          <IconPlaceholder
            lucide="BadgeCheckIcon"
            hugeicons="CheckmarkBadgeIcon"
            phosphor="CheckCircleIcon"
            tabler="IconRosetteDiscountCheck"
            remixicon="RiCheckboxCircleLine"
            className="size-5"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified.</ItemTitle>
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
    </div>
  );
}

export { ItemDemo };
