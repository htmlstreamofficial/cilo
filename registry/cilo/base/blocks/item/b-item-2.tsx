"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

function ItemVariant() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item>
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            tabler="IconInbox"
            remixicon="RiInboxLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default Variant</ItemTitle>
          <ItemDescription>
            Transparent background with no border.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            tabler="IconInbox"
            remixicon="RiInboxLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Outline Variant</ItemTitle>
          <ItemDescription>
            Outlined style with a visible border.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            tabler="IconInbox"
            remixicon="RiInboxLine"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Muted Variant</ItemTitle>
          <ItemDescription>
            Muted background for secondary content.
          </ItemDescription>
        </ItemContent>
      </Item>
    </div>
  );
}

export { ItemVariant };
