"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const DAYS = [
  { day: "Mon, Sep 21", revenue: "$6,034" },
  { day: "Tue, Sep 22", revenue: "$5,471" },
  { day: "Wed, Sep 23", revenue: "$7,218" },
  { day: "Thu, Sep 24", revenue: "$4,980" },
  { day: "Fri, Sep 25", revenue: "$8,413" },
];

// The expand button waits for the pointer, but focus, an open dialog and touch screens
// show it too; CardAction keeps its space, so a long title wraps before reaching it.
function HoverExpandCard() {
  return (
    <Card className="group/tile w-full max-w-xs">
      <CardHeader>
        <CardTitle>Revenue this week</CardTitle>
        <CardDescription>Against $29,480 last week</CardDescription>
        <CardAction>
          <div className="opacity-0 transition-opacity group-hover/tile:opacity-100 focus-within:opacity-100 has-data-popup-open:opacity-100 pointer-coarse:opacity-100">
            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Expand revenue"
                  />
                }
              >
                <IconPlaceholder
                  lucide="Maximize2Icon"
                  hugeicons="ArrowExpand01Icon"
                  phosphor="ArrowsOutSimpleIcon"
                  tabler="IconArrowsDiagonal"
                  remixicon="RiExpandDiagonalLine"
                />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Revenue this week</DialogTitle>
                  <DialogDescription>
                    $32,116 from Monday to Friday, by day.
                  </DialogDescription>
                </DialogHeader>
                <dl className="grid grid-cols-2 gap-y-2 text-sm">
                  {DAYS.map((d) => (
                    <div key={d.day} className="contents">
                      <dt className="text-muted-foreground">{d.day}</dt>
                      <dd className="text-right tabular-nums">{d.revenue}</dd>
                    </div>
                  ))}
                </dl>
              </DialogContent>
            </Dialog>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">$32,116</p>
      </CardContent>
    </Card>
  );
}

export { HoverExpandCard };
