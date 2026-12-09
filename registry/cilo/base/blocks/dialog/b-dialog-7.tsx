"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const DAYS = [
  { date: "Sat, Sep 20", note: "Weekend sale", value: "$4,812" },
  { date: "Fri, Sep 12", note: "Newsletter went out", value: "$3,970" },
  { date: "Sun, Sep 21", note: "Weekend sale", value: "$3,655" },
];

// The label is the trigger, stretched over the whole tile; the dialog is for
// reading, so it opens with focus on its start rather than on Close below.
function MetricDrilldownDialog() {
  const id = React.useId();
  const popupRef = React.useRef<HTMLDivElement>(null);

  return (
    <Dialog>
      <Card className="relative w-full max-w-xs">
        <CardHeader>
          <CardDescription>
            <DialogTrigger
              render={
                <button
                  type="button"
                  className="rounded-sm text-left outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring/50"
                />
              }
            >
              Revenue · 30 days
            </DialogTrigger>
          </CardDescription>
          <CardTitle>$48,210</CardTitle>
          <p className="text-sm text-muted-foreground">
            +12% on the month before
          </p>
        </CardHeader>
      </Card>
      <DialogContent ref={popupRef} initialFocus={popupRef}>
        <DialogHeader>
          <DialogTitle>Revenue · 30 days</DialogTitle>
          <DialogDescription>Aug 26 – Sep 25</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-1">
          <p className="text-3xl font-semibold tabular-nums">$48,210</p>
          <p className="text-sm text-muted-foreground">
            +12% on the month before · best day $4,812
          </p>
        </div>
        <section aria-labelledby={`${id}-days`} className="flex flex-col gap-2">
          <h3 id={`${id}-days`} className="text-sm font-medium">
            Biggest days
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {DAYS.map((day) => (
              <li key={day.date} className="grid grid-cols-[1fr_auto] gap-x-3">
                <span>{day.date}</span>
                <span className="text-right tabular-nums">{day.value}</span>
                <span className="text-muted-foreground">{day.note}</span>
              </li>
            ))}
          </ul>
        </section>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { MetricDrilldownDialog };
