"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

// Payroll exists but is hidden from this person, so the copy says so instead of
// "No payroll". A sent request disables its button and never promises access.
function AccessRestrictedEmpty({
  onRequest,
  payslipsHref = "#payslips",
}: {
  onRequest?: () => void;
  payslipsHref?: string;
}) {
  const [requested, setRequested] = React.useState(false);
  // Set when the press dropped its focus to the page: the receipt takes it and reads
  // itself, so it is no live region then.
  const [landed, setLanded] = React.useState(false);
  const receipt = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    if (landed) receipt.current?.focus({ preventScroll: true });
  }, [landed]);

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="LockIcon"
            hugeicons="LockIcon"
            phosphor="LockIcon"
            tabler="IconLock"
            remixicon="RiLockLine"
          />
        </EmptyMedia>
        <EmptyTitle>You can&apos;t view payroll here</EmptyTitle>
        <EmptyDescription>
          Payroll in Acme Ltd is visible to admins and finance only.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            disabled={requested}
            onClick={(event) => {
              const active = document.activeElement;
              setLanded(
                !active ||
                  active === document.body ||
                  active === event.currentTarget,
              );
              setRequested(true);
              onRequest?.();
            }}
          >
            {requested ? "Request sent" : "Request access"}
          </Button>
          <a
            href={payslipsHref}
            className={buttonVariants({ variant: "outline" })}
          >
            Open my payslips
          </a>
        </div>
        <EmptyDescription role={landed ? undefined : "status"}>
          <span ref={receipt} tabIndex={-1} className="outline-none">
            {requested &&
              "Request sent to the workspace admin. You'll get access if they approve it."}
          </span>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  );
}

export { AccessRestrictedEmpty };
