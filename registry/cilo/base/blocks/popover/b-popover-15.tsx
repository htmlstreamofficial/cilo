"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";

const EVENTS = [
  { when: "Oct 12, 09:40", text: "Out for delivery in Berlin" },
  { when: "Oct 11, 18:05", text: "Arrived at the Berlin depot" },
  { when: "Oct 10, 14:22", text: "Picked up in Leipzig" },
];

type Load = "idle" | "loading" | "failed" | "loaded";

// A stand-in request: the first attempt fails, so the demo shows Retry.
const DELAY = 600;

// The title is there at once; the status loads into it, a failure offers Retry in
// place, and a loaded result is kept for the next opening instead of loading again.
function LoadingRetryPopover() {
  const [open, setOpen] = React.useState(false);
  const [load, setLoad] = React.useState<Load>("idle");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const regionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function request() {
    attempts.current += 1;
    const fails = attempts.current === 1;
    setLoad("loading");
    timer.current = setTimeout(
      () => setLoad(fails ? "failed" : "loaded"),
      DELAY,
    );
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next && load === "idle") request();
      }}
    >
      <PopoverTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="TruckIcon"
          hugeicons="DeliveryTruck01Icon"
          phosphor="TruckIcon"
          tabler="IconTruck"
          remixicon="RiTruckLine"
          data-icon="inline-start"
        />
        Track shipment
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80">
        <div className="flex items-start gap-2">
          <PopoverHeader className="flex-1">
            <PopoverTitle>Order #1042 · DHL</PopoverTitle>
            <PopoverDescription>
              Tracking number 0034 0434 1612
            </PopoverDescription>
          </PopoverHeader>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
          </Button>
        </div>
        <div
          ref={regionRef}
          tabIndex={-1}
          aria-busy={load === "loading"}
          className="flex flex-col gap-3 outline-none"
        >
          <p
            role="status"
            className={cn(
              "text-sm",
              load === "failed" ? "text-destructive" : "font-medium",
            )}
          >
            {load === "failed"
              ? "Couldn't load the status."
              : load === "loaded"
                ? "Out for delivery, expected today"
                : "Loading the status…"}
          </p>
          {load === "loading" && (
            <div aria-hidden="true" className="flex flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          )}
          {load === "failed" && (
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => {
                request();
                regionRef.current?.focus();
              }}
            >
              Retry
            </Button>
          )}
          {load === "loaded" && (
            <ol className="flex flex-col gap-2 text-sm">
              {EVENTS.map((event) => (
                <li key={event.when} className="flex flex-col">
                  <span>{event.text}</span>
                  <span className="text-xs text-muted-foreground">
                    {event.when}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { LoadingRetryPopover };
