"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const SIDES = ["up", "right", "down", "left"] as const;

const PARAGRAPHS = [
  "By continuing, you agree to our Terms of Service and Privacy Policy.",
  "We collect usage data to improve the product, personalize your experience and troubleshoot issues. You can export or delete your data at any time from the account settings page.",
  "Third-party integrations may have their own policies; review them before connecting external services.",
  "API requests are rate-limited to 1,000 calls per hour on the free plan. Exceeding the limit returns a 429 response with a Retry-After header.",
  "Webhook deliveries are retried up to three times with exponential backoff if your endpoint returns a non-2xx status.",
  "Refunds are issued to the original payment method; card refunds may take an additional billing cycle to appear on your statement.",
  "Last updated 12 March 2026.",
];

const ANSWERS = {
  accepted: "You accepted the terms.",
  declined: "You declined the terms.",
} as const;

// Long text on every edge: the body owns the scroll, so the title and the
// footer actions stay pinned; only Accept or Decline records an answer.
function ScrollableDrawer() {
  const [answer, setAnswer] = React.useState<keyof typeof ANSWERS | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side}>
            <DrawerTrigger render={<Button variant="outline" />}>
              {side.charAt(0).toUpperCase() + side.slice(1)}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Terms of service</DrawerTitle>
                <DrawerDescription>
                  Please read before continuing.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
                {[...PARAGRAPHS, ...PARAGRAPHS, ...PARAGRAPHS].map(
                  (text, index) => (
                    <p key={index}>{text}</p>
                  ),
                )}
              </div>
              <DrawerFooter>
                <DrawerClose
                  render={<Button />}
                  onClick={() => setAnswer("accepted")}
                >
                  Accept
                </DrawerClose>
                <DrawerClose
                  render={<Button variant="outline" />}
                  onClick={() => setAnswer("declined")}
                >
                  Decline
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {answer ? ANSWERS[answer] : "The terms are not answered yet."}
      </p>
    </div>
  );
}

export { ScrollableDrawer };
