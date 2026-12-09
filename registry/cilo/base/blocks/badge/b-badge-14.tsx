"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const INBOXES = [
  { name: "Support", unread: 3, label: "Support inbox, 3 unread" },
  { name: "Sales", unread: 42, label: "Sales inbox, 42 unread" },
  { name: "Billing", unread: 1284, label: "Billing inbox, 1,284 unread" },
  { name: "Archive", unread: 0, label: "Archive inbox" },
];

const CAP = 99;

// The button carries the exact count in its name; the visible badge is hidden
// from screen readers, caps at 99+ and grows outward without covering the icon.
function CappedAttachedCountBadge() {
  return (
    <ul className="flex gap-6 pt-3">
      {INBOXES.map((inbox) => (
        <li key={inbox.name} className="relative">
          <Button variant="outline" size="icon" aria-label={inbox.label}>
            <IconPlaceholder
              lucide="InboxIcon"
              hugeicons="InboxIcon"
              phosphor="TrayIcon"
              tabler="IconInbox"
              remixicon="RiInboxLine"
            />
          </Button>
          {inbox.unread > 0 && (
            <Badge
              variant="destructive"
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 start-5"
            >
              <span className="tabular-nums">
                {inbox.unread > CAP ? `${CAP}+` : inbox.unread}
              </span>
            </Badge>
          )}
        </li>
      ))}
    </ul>
  );
}

export { CappedAttachedCountBadge };
