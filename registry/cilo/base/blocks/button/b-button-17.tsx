"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// 134 -> "2:14".
function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// A call still running while the page shows another record: a link back to
// the caller's order, named by where it goes; the ticking clock is visual only.
function OnTheLineButton({ href = "#order-hs-4412" }: { href?: string }) {
  const [seconds, setSeconds] = React.useState(134);

  React.useEffect(() => {
    const tick = setInterval(() => setSeconds((n) => n + 1), 1000);

    return () => clearInterval(tick);
  }, []);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={href}
            aria-label="Dana on the line, back to her order"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          />
        }
      >
        <IconPlaceholder
          lucide="PhoneIcon"
          hugeicons="CallIcon"
          phosphor="PhoneIcon"
          tabler="IconPhone"
          remixicon="RiPhoneLine"
          data-icon="inline-start"
        />
        Dana on the line
        <span aria-hidden="true" className="text-muted-foreground tabular-nums">
          {clock(seconds)}
        </span>
      </TooltipTrigger>
      <TooltipContent>Back to Dana&apos;s order</TooltipContent>
    </Tooltip>
  );
}

export { OnTheLineButton };
