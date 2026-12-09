"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

// The peek fits the route summary; the full stop shows every step.
const PEEK = "12rem";
const FULL = 1;
const SNAP_POINTS = [PEEK, FULL];

const steps = [
  "Head north on 4th Street toward Mission Street",
  "Turn right onto Market Street",
  "Continue on Market Street for 1.8 km",
  "Turn left onto The Embarcadero",
  "Arrive at the Ferry Building on the right",
];

// Dragging moves between the stops, and a header button does the same for
// anyone who can't drag; expanding only changes the room, never the task.
function SnapDrawerWithExpandControl() {
  const [snapPoint, setSnapPoint] = React.useState<number | string | null>(
    PEEK,
  );
  const expanded = snapPoint === FULL;
  const id = React.useId();

  return (
    <Drawer
      snapPoints={SNAP_POINTS}
      snapPoint={snapPoint}
      onSnapPointChange={setSnapPoint}
      onOpenChangeComplete={(open) => {
        if (!open) {
          setSnapPoint(PEEK);
        }
      }}
      showSwipeHandle
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        Show route
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex-row items-start">
          <div className="flex flex-1 flex-col gap-1 text-start">
            <DrawerTitle>12 min · 3.4 km</DrawerTitle>
            <DrawerDescription>
              Via Market Street, arriving at 5:42 PM.
            </DrawerDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            aria-expanded={expanded}
            aria-controls={`${id}-steps`}
            onClick={() => setSnapPoint(expanded ? PEEK : FULL)}
          >
            {expanded ? "Show less" : "Show steps"}
          </Button>
          <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
            <span className="sr-only">Close route</span>
          </DrawerClose>
        </DrawerHeader>
        <ol
          id={`${id}-steps`}
          className="flex flex-1 list-decimal flex-col gap-3 overflow-y-auto ps-9 pe-4 pb-4"
        >
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </DrawerContent>
    </Drawer>
  );
}

export { SnapDrawerWithExpandControl };
