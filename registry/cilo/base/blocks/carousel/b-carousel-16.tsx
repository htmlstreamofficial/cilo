"use client";

import * as React from "react";
import Fade from "embla-carousel-fade";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const SLIDES = [1, 2, 3, 4];
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);

  return () => media.removeEventListener("change", onChange);
}

// Slides move by default; under reduced motion embla's fade plugin cross-fades them in
// place. Embla re-initializes on the switch and keeps the current slide.
function ReducedMotionFadeCarousel() {
  const reduced = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const plugins = React.useMemo(() => (reduced ? [Fade()] : []), [reduced]);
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
    <div className="mx-auto flex w-full max-w-xs flex-col gap-2">
      <Carousel
        aria-label="Highlights"
        plugins={plugins}
        setApi={setApi}
        className="mx-auto w-full max-w-48 sm:max-w-xs"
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
      <p
        aria-live="polite"
        className="text-center text-sm text-muted-foreground tabular-nums"
      >
        Slide {selected + 1} of {SLIDES.length}
      </p>
      <p className="text-center text-xs text-muted-foreground">
        {reduced ? "Cross-fade: reduced motion is on" : "Slide transition"}
      </p>
    </div>
  );
}

export { ReducedMotionFadeCarousel };
