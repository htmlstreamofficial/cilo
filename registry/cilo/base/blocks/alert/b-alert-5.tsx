"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// shadcn's Custom Colors example on the warning token the block declares, so
// the tint follows the theme and dark mode instead of fixed amber classes.
function AlertColors() {
  return (
    <Alert className="max-w-md border-warning/30 bg-warning/10 text-warning *:[svg]:text-warning">
      <IconPlaceholder
        lucide="AlertTriangleIcon"
        hugeicons="Alert02Icon"
        phosphor="WarningIcon"
        tabler="IconAlertTriangle"
        remixicon="RiAlertLine"
      />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription className="text-warning/80">
        Renew now to avoid service interruption or upgrade to a paid plan to
        continue using the service.
      </AlertDescription>
    </Alert>
  );
}

export { AlertColors };
