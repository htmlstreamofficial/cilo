"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NOTICES = [
  { id: "n1", title: "Dana mentioned you", detail: "Millbrook punch list" },
  { id: "n2", title: "Change order approved", detail: "CO-14 · $2,310" },
  { id: "n3", title: "Inspection moved", detail: "Framing · Thu 9:00" },
];

// Dismissing a notice moves focus to the one after it (or before it, at the end);
// the last one leaves an empty state that keeps the title, the close and a next step.
function NotificationsSheet() {
  const [notices, setNotices] = React.useState(NOTICES);
  const [unread, setUnread] = React.useState(
    () => new Set(NOTICES.map((notice) => notice.id)),
  );
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());
  const emptyHeading = React.useRef<HTMLHeadingElement>(null);
  const focusEmpty = React.useRef(false);

  React.useEffect(() => {
    if (notices.length === 0 && focusEmpty.current) {
      focusEmpty.current = false;
      emptyHeading.current?.focus();
    }
  }, [notices]);

  function dismiss(id: string) {
    const index = notices.findIndex((notice) => notice.id === id);
    const next = notices[index + 1] ?? notices[index - 1];

    // Focus the surviving notice before this one's button goes away.
    if (next) buttons.current.get(next.id)?.focus();
    else focusEmpty.current = true;
    setNotices((current) => current.filter((notice) => notice.id !== id));
    setUnread((current) => {
      const rest = new Set(current);
      rest.delete(id);
      return rest;
    });
  }

  const unreadCount = notices.filter((notice) => unread.has(notice.id)).length;

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Notifications · {unreadCount}
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>{unreadCount} unread</SheetDescription>
        </SheetHeader>
        {notices.length > 0 ? (
          <div className="flex flex-col gap-3 px-4">
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              disabled={unreadCount === 0}
              onClick={() => setUnread(new Set())}
            >
              Mark all read
            </Button>
            <ul className="flex flex-col gap-2 text-sm">
              {notices.map((notice) => (
                <li
                  key={notice.id}
                  className="flex items-start gap-2 border-b pb-2"
                >
                  <div className="flex flex-1 flex-col gap-0.5">
                    <p className={cn(unread.has(notice.id) && "font-medium")}>
                      {notice.title}
                      {unread.has(notice.id) && (
                        <span className="sr-only"> (unread)</span>
                      )}
                    </p>
                    <p className="text-muted-foreground">{notice.detail}</p>
                  </div>
                  <Button
                    ref={(node) => {
                      if (node) buttons.current.set(notice.id, node);
                    }}
                    variant="ghost"
                    size="sm"
                    aria-label={`Dismiss ${notice.title}`}
                    onClick={() => dismiss(notice.id)}
                  >
                    Dismiss
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-2 px-4 text-sm">
            <h3
              ref={emptyHeading}
              tabIndex={-1}
              className="font-medium outline-none"
            >
              You&apos;re all caught up
            </h3>
            <p className="text-muted-foreground">
              New mentions and approvals land here.
            </p>
            <a
              href="#notification-settings"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Notification settings
            </a>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export { NotificationsSheet };
