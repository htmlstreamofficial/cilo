"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const NOTIFICATIONS = [
  {
    id: "review",
    text: "Mia Chen moved “Checkout redesign” to Review",
    when: "2 hours ago",
    read: false,
  },
  {
    id: "mention",
    text: "Leo Park mentioned you in “Q4 budget”",
    when: "Yesterday",
    read: false,
  },
  {
    id: "build",
    text: "Supplier portal build finished",
    when: "Sep 29",
    read: true,
  },
  {
    id: "joined",
    text: "Ana Ruiz joined the Ops workspace",
    when: "Sep 27",
    read: true,
  },
];

// The trigger and the list share one unread state. Each row's button toggles
// in place, so focus stays put; the popup takes focus, and opening marks nothing read.
function NotificationsPopover() {
  const popupRef = React.useRef<HTMLDivElement>(null);
  const [read, setRead] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.read])),
  );
  const unread = NOTIFICATIONS.filter((n) => !read[n.id]).length;

  return (
    <Popover>
      <PopoverTrigger
        aria-label={
          unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
        }
        render={<Button variant="outline" size="icon" className="relative" />}
      >
        <IconPlaceholder
          lucide="BellIcon"
          hugeicons="NotificationIcon"
          phosphor="BellIcon"
          tabler="IconBell"
          remixicon="RiNotificationLine"
        />
        {unread > 0 && (
          <Badge aria-hidden="true" className="absolute -top-1.5 -right-1.5">
            {unread}
          </Badge>
        )}
      </PopoverTrigger>
      <PopoverContent
        ref={popupRef}
        align="end"
        className="w-80"
        initialFocus={popupRef}
      >
        <PopoverHeader>
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription role="status">
            {unread > 0 ? `${unread} unread` : "All caught up"}
          </PopoverDescription>
        </PopoverHeader>
        <ul className="flex flex-col divide-y">
          {NOTIFICATIONS.map((n) => {
            const isRead = read[n.id];
            return (
              <li key={n.id} className="flex items-start gap-2 py-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1.5 size-1.5 shrink-0 rounded-full",
                    !isRead && "bg-primary",
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-col text-sm">
                  <span className={cn(!isRead && "font-medium")}>
                    {!isRead && <span className="sr-only">Unread: </span>}
                    {n.text}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {n.when}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`${isRead ? "Mark as unread" : "Mark as read"}: ${n.text}`}
                  onClick={() => setRead({ ...read, [n.id]: !isRead })}
                >
                  {isRead ? (
                    <IconPlaceholder
                      lucide="CircleDotIcon"
                      hugeicons="RecordIcon"
                      phosphor="RecordIcon"
                      tabler="IconCircleDot"
                      remixicon="RiRecordCircleLine"
                    />
                  ) : (
                    <IconPlaceholder
                      lucide="CheckIcon"
                      hugeicons="Tick02Icon"
                      phosphor="CheckIcon"
                      tabler="IconCheck"
                      remixicon="RiCheckLine"
                    />
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

export { NotificationsPopover };
