"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

// The alert is the reason the controls below are off: each one is disabled
// and names the alert as its description.
function AlertDisabledReason() {
  const reasonId = React.useId();

  return (
    <div className="flex flex-col gap-4">
      <Alert id={reasonId}>
        <IconPlaceholder
          lucide="LockIcon"
          hugeicons="LockIcon"
          phosphor="LockIcon"
          tabler="IconLock"
          remixicon="RiLockLine"
        />
        <AlertTitle>You can&apos;t change this schedule</AlertTitle>
        <AlertDescription>
          Only admins and members can pause or delete scheduled runs. Ask an
          admin to change your role.
        </AlertDescription>
      </Alert>
      <div className="flex gap-2">
        <Button variant="outline" disabled aria-describedby={reasonId}>
          Pause runs
        </Button>
        <Button variant="destructive" disabled aria-describedby={reasonId}>
          Delete schedule
        </Button>
      </div>
    </div>
  );
}

export { AlertDisabledReason };
