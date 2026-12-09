"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const COLLECTIONS = [
  { name: "Autumn", items: 24 },
  { name: "Outerwear", items: 18 },
  { name: "Knitwear", items: 31 },
  { name: "Shoes", items: 42 },
  { name: "Bags", items: 15 },
  { name: "Accessories", items: 57 },
  { name: "Linen", items: 12 },
  { name: "Sale", items: 66 },
];

type Edges = { back: boolean; forward: boolean };

// How far the strip can still move toward each end; scrollLeft runs negative in RTL.
function edgesOf(viewport: HTMLElement): Edges {
  const max = viewport.scrollWidth - viewport.clientWidth;
  const moved = Math.abs(viewport.scrollLeft);

  return { back: moved > 1, forward: max - moved > 1 };
}

// The buttons add a route beside wheel, touch, keys and the scrollbar: each press moves
// most of a view, so the last card stays in sight. They follow the strip's real edges.
function ScrollControlsStrip() {
  const headingId = React.useId();
  const listRef = React.useRef<HTMLUListElement>(null);
  const [edges, setEdges] = React.useState<Edges>({
    back: false,
    forward: false,
  });

  const viewport = React.useCallback(
    () =>
      listRef.current?.closest<HTMLElement>(
        '[data-slot="scroll-area-viewport"]',
      ) ?? null,
    [],
  );

  React.useEffect(() => {
    const scroller = viewport();
    if (!scroller) return;
    const update = () => setEdges(edgesOf(scroller));
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(scroller);
    if (listRef.current) observer?.observe(listRef.current);

    return () => {
      scroller.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [viewport]);

  const move = (direction: 1 | -1) => {
    const scroller = viewport();
    if (!scroller) return;
    const rtl = getComputedStyle(scroller).direction === "rtl";
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scroller.scrollBy({
      left: direction * (rtl ? -1 : 1) * scroller.clientWidth * 0.8,
      behavior: still ? "auto" : "smooth",
    });
  };

  const overflows = edges.back || edges.forward;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full max-w-md flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 id={headingId} className="text-sm font-medium">
          Collections
        </h3>
        {overflows && (
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Scroll collections back"
              disabled={!edges.back}
              onClick={() => move(-1)}
            >
              <IconPlaceholder
                lucide="ChevronLeftIcon"
                hugeicons="ArrowLeft01Icon"
                phosphor="CaretLeftIcon"
                tabler="IconChevronLeft"
                remixicon="RiArrowLeftSLine"
                className="rtl:rotate-180"
              />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Scroll collections forward"
              disabled={!edges.forward}
              onClick={() => move(1)}
            >
              <IconPlaceholder
                lucide="ChevronRightIcon"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                tabler="IconChevronRight"
                remixicon="RiArrowRightSLine"
                className="rtl:rotate-180"
              />
            </Button>
          </div>
        )}
      </div>
      <ScrollArea className="w-full rounded-md border">
        <ul ref={listRef} className="flex w-max gap-3 p-4">
          {COLLECTIONS.map((collection) => (
            <li
              key={collection.name}
              className="flex w-32 flex-col gap-1 rounded-md bg-muted p-3 text-sm"
            >
              <span className="font-medium">{collection.name}</span>
              <span className="text-muted-foreground">
                {collection.items} {collection.items === 1 ? "item" : "items"}
              </span>
            </li>
          ))}
        </ul>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}

export { ScrollControlsStrip };
