"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type Announcement = {
  id: string;
  title: string;
  body: string;
};

const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "exports",
    title: "Scheduled exports",
    body: "Send a report to your inbox every Monday.",
  },
  {
    id: "billing",
    title: "New billing page",
    body: "Invoices now live under Settings.",
  },
  {
    id: "shortcuts",
    title: "Keyboard shortcuts",
    body: "Press ? anywhere to see them all.",
  },
];

// Slides are tracked by ID: dismissing the current one returns to its nearest survivor
// after embla re-reads the slides, and focus moves to that survivor's Dismiss.
function DismissibleAnnouncementsCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [items, setItems] = React.useState(ANNOUNCEMENTS);
  const [selected, setSelected] = React.useState(0);
  const [focusId, setFocusId] = React.useState<string | null>(null);
  const keepId = React.useRef<string | null>(null);
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    const restore = () => {
      const index = api
        .slideNodes()
        .findIndex((node) => node.dataset.id === keepId.current);
      if (index !== -1) api.scrollTo(index, true);
      update();
    };
    update();
    api.on("select", update).on("reInit", restore);

    return () => {
      api.off("select", update).off("reInit", restore);
    };
  }, [api]);

  React.useEffect(() => {
    if (!focusId) return;
    const target =
      focusId === "empty"
        ? root.current?.querySelector<HTMLElement>("[data-empty]")
        : root.current?.querySelector<HTMLElement>(
            `[data-id="${focusId}"] button`,
          );
    if (target && !target.closest("[inert]")) {
      target.focus();
      setFocusId(null);
    }
  }, [focusId, items, selected]);

  const dismiss = (id: string) => {
    const index = items.findIndex((item) => item.id === id);
    const rest = items.filter((item) => item.id !== id);
    const survivor = rest[Math.min(index, rest.length - 1)];
    keepId.current = survivor?.id ?? null;
    setFocusId(survivor?.id ?? "empty");
    setItems(rest);
  };

  if (items.length === 0) {
    return (
      <div ref={root} className="mx-auto w-full max-w-xs">
        <p
          data-empty
          tabIndex={-1}
          aria-live="polite"
          className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground outline-none"
        >
          You&apos;re all caught up. No announcements right now.
        </p>
      </div>
    );
  }

  return (
    <div ref={root} className="mx-auto flex w-full max-w-xs flex-col gap-2">
      <Carousel
        aria-label="Announcements"
        setApi={setApi}
        className="mx-auto w-full max-w-48 sm:max-w-xs"
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem
              key={item.id}
              data-id={item.id}
              aria-label={`${index + 1} of ${items.length}`}
              inert={index !== selected}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.body}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={`Dismiss ${item.title}`}
                    onClick={() => dismiss(item.id)}
                  >
                    Dismiss
                  </Button>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p
        aria-live="polite"
        className="text-center text-sm text-muted-foreground tabular-nums"
      >
        {Math.min(selected, items.length - 1) + 1} of {items.length}{" "}
        announcements
      </p>
    </div>
  );
}

export { DismissibleAnnouncementsCarousel };
