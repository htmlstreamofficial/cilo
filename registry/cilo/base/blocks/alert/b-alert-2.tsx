"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function AlertBasic() {
  return (
    <Alert className="max-w-md">
      <IconPlaceholder
        lucide="CheckCircle2Icon"
        hugeicons="CheckmarkCircle02Icon"
        phosphor="CheckCircleIcon"
        tabler="IconCircleCheck"
        remixicon="RiCheckboxCircleLine"
      />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected
        immediately.
      </AlertDescription>
    </Alert>
  );
}

export { AlertBasic };
