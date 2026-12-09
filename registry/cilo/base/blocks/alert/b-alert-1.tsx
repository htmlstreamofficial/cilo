"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function AlertDemo() {
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <IconPlaceholder
          lucide="CheckCircle2Icon"
          hugeicons="CheckmarkCircle02Icon"
          phosphor="CheckCircleIcon"
          tabler="IconCircleCheck"
          remixicon="RiCheckboxCircleLine"
        />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          Your payment of $29.99 has been processed. A receipt has been sent to
          your email address.
        </AlertDescription>
      </Alert>
      <Alert>
        <IconPlaceholder
          lucide="InfoIcon"
          hugeicons="InformationCircleIcon"
          phosphor="InfoIcon"
          tabler="IconInfoCircle"
          remixicon="RiInformationLine"
        />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>
          We&apos;ve added dark mode support. You can enable it in your account
          settings.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export { AlertDemo };
