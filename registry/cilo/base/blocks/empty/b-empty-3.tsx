"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

function EmptyBackground() {
  return (
    <Empty className="h-full bg-muted/30">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="BellIcon"
            hugeicons="NotificationIcon"
            phosphor="BellIcon"
            tabler="IconBell"
            remixicon="RiNotificationLine"
          />
        </EmptyMedia>
        <EmptyTitle>No Notifications</EmptyTitle>
        <EmptyDescription className="max-w-xs text-pretty">
          You&apos;re all caught up. New notifications will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">
          <IconPlaceholder
            lucide="RefreshCcwIcon"
            hugeicons="RefreshIcon"
            phosphor="ArrowCounterClockwiseIcon"
            tabler="IconRefresh"
            remixicon="RiRefreshLine"
            data-icon="inline-start"
          />
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export { EmptyBackground };
