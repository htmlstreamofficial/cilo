"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";

// Two actions don't fit AlertAction's corner, so they follow the text: beside it
// while there is room, under it when there isn't, and the alert grows instead.
function StackingActionsAlert() {
  return (
    <Alert className="max-w-xl border-warning/30 bg-warning/10 text-warning *:[svg]:text-warning">
      <IconPlaceholder
        lucide="AlertTriangleIcon"
        hugeicons="Alert02Icon"
        phosphor="WarningIcon"
        tabler="IconAlertTriangle"
        remixicon="RiAlertLine"
      />
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 basis-64 flex-col gap-0.5">
          <AlertTitle>Card ending 4242 expires this month</AlertTitle>
          <AlertDescription className="text-warning/80">
            Renewal on Oct 30 will fail without a new card.
          </AlertDescription>
        </div>
        <div className="flex gap-2">
          <Button size="sm">Update card</Button>
          <a
            href="#invoices"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            View invoices
          </a>
        </div>
      </div>
    </Alert>
  );
}

export { StackingActionsAlert };
