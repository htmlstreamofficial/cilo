"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const SLIDES = [1, 2, 3, 4, 5];

// Each dot is a button named by its slide, the current one marked with aria-current;
// focus stays on the dot and the polite readout announces the change once.
function DotIndicatorCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update).on("reInit", update);

    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-2">
      <Carousel
        aria-label="Highlights"
        setApi={setApi}
        className="w-full max-w-48 sm:max-w-xs"
      >
        <CarouselContent>
          {SLIDES.map((slide, index) => (
            <CarouselItem
              key={slide}
              aria-label={`${slide} of ${SLIDES.length}`}
              inert={index !== selected}
            >
              <div className="flex aspect-video items-center justify-center rounded-lg border bg-muted text-4xl font-semibold">
                {slide}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div role="group" aria-label="Choose slide" className="flex gap-1">
        {SLIDES.map((slide, index) => (
          <Button
            key={slide}
            variant="ghost"
            size="icon-xs"
            aria-label={`Go to slide ${slide} of ${SLIDES.length}`}
            aria-current={index === selected || undefined}
            onClick={() => api?.scrollTo(index)}
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all motion-reduce:transition-none",
                index === selected
                  ? "w-4 bg-foreground"
                  : "w-2 bg-muted-foreground/40",
              )}
            />
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Slide {selected + 1} of {SLIDES.length}
      </p>
    </div>
  );
}

export { DotIndicatorCarousel };
