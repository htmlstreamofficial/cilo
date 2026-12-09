"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const WIDE = "(min-width: 1024px)";

function useWide() {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

function PanelBody() {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      <li>#1616 is 32 min late for the van.</li>
      <li>Ramen bowl runs out Sep 17, five days before the reorder lands.</li>
      <li>Two returns are waiting at the bench.</li>
    </ul>
  );
}

// One panel, placed by the room it has: beside the page as a column when the
// window is wide, over it as a Sheet when it is not. The same button opens both.
function DockingSheet() {
  const wide = useWide();
  const [open, setOpen] = React.useState(false);
  const headingId = React.useId();
  const heading = React.useRef<HTMLHeadingElement>(null);
  const wasWide = React.useRef(wide);

  React.useEffect(() => {
    if (wide && !wasWide.current && open) heading.current?.focus();
    wasWide.current = wide;
  }, [wide, open]);

  return (
    <div className="flex min-h-80 w-full rounded-lg border">
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center">
          <h2 className="font-medium">Orders</h2>
          <Button
            variant="outline"
            size="sm"
            className="ms-auto"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Insights
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {wide
            ? "The window is wide: the panel docks beside the page."
            : "The window is narrow: the panel slides over the page."}
        </p>
      </div>
      {wide ? (
        open && (
          <aside aria-labelledby={headingId} className="w-72 border-s p-4">
            <h2
              ref={heading}
              id={headingId}
              tabIndex={-1}
              className="mb-3 text-sm font-medium outline-none"
            >
              Insights
            </h2>
            <PanelBody />
          </aside>
        )
      ) : (
        <Sheet open={open} onOpenChange={setOpen}>
          {/* Widening unmounts this Sheet for the column: skip the return to the
              button, and the effect above moves focus to the column's heading. */}
          <SheetContent finalFocus={() => !window.matchMedia(WIDE).matches}>
            <SheetHeader>
              <SheetTitle>Insights</SheetTitle>
              <SheetDescription>What needs you today.</SheetDescription>
            </SheetHeader>
            <div className="px-4">
              <PanelBody />
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

export { DockingSheet };
