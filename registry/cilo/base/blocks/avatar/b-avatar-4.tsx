"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

function AvatarBadgeIconExample() {
  return (
    <Avatar className="grayscale">
      <AvatarImage src="https://github.com/pranathip.png" alt="@pranathip" />
      <AvatarFallback>PP</AvatarFallback>
      <AvatarBadge>
        <IconPlaceholder
          lucide="PlusIcon"
          hugeicons="PlusSignIcon"
          phosphor="PlusIcon"
          tabler="IconPlus"
          remixicon="RiAddLine"
        />
      </AvatarBadge>
    </Avatar>
  );
}

export { AvatarBadgeIconExample };
