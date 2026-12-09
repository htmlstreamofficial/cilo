"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function AlertDestructive() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <IconPlaceholder
        lucide="AlertCircleIcon"
        hugeicons="AlertCircleIcon"
        phosphor="WarningCircleIcon"
        tabler="IconAlertCircle"
        remixicon="RiErrorWarningLine"
      />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your payment could not be processed. Please check your payment method
        and try again.
      </AlertDescription>
    </Alert>
  );
}

export { AlertDestructive };
