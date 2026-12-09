"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

type AlertsPanel = {
  title: string;
  watching: string;
  lastAlert: string;
  fixedOn: string;
};

const PANEL: AlertsPanel = {
  title: "Ticketing alerts",
  watching: "Watching 6 tills",
  lastAlert: "a card reader offline at the bar",
  fixedOn: "12 October",
};

// A standing all-clear asks for nothing: it names the last alert and the day
// it was fixed, so the quiet has a date on it.
function NoOpenAlerts() {
  const id = React.useId();

  return (
    <Card
      size="sm"
      role="region"
      aria-labelledby={`${id}-title`}
      className="w-full max-w-sm"
    >
      <CardHeader className="border-b">
        <CardTitle id={`${id}-title`}>{PANEL.title}</CardTitle>
        <CardAction>
          <span className="text-xs text-muted-foreground">
            {PANEL.watching}
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="ShieldCheckIcon"
                hugeicons="ShieldCheckIcon"
                phosphor="ShieldCheckIcon"
                tabler="IconShieldCheck"
                remixicon="RiShieldCheckLine"
                className="text-success"
              />
            </EmptyMedia>
            <EmptyTitle>Nothing needs looking at</EmptyTitle>
            <EmptyDescription>
              The last alert, {PANEL.lastAlert}, was fixed on {PANEL.fixedOn}.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardContent>
    </Card>
  );
}

export { NoOpenAlerts };
