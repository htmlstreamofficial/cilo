"use client";

import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop&q=80",
    alt: "Snow-capped peaks above a sea of clouds at sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=450&fit=crop&q=80",
    alt: "Fog drifting over a forested valley at dawn",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=450&fit=crop&q=80",
    alt: "A lake reflecting pine trees and a pink sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop&q=80",
    alt: "Sunlight through tall trees on a forest path",
  },
];

// Embla's loop option: Next after the last photo wraps to the first and the readout
// announces it; photos out of view are inert, so only the current one is read.
function LoopingPhotoCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap() + 1);
    update();
    api.on("select", update).on("reInit", update);

    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <div className="mx-auto w-full max-w-136 px-12">
      <Carousel aria-label="Trail photos" opts={{ loop: true }} setApi={setApi}>
        <CarouselContent>
          {PHOTOS.map((photo, index) => (
            <CarouselItem
              key={photo.src}
              aria-label={`${index + 1} of ${PHOTOS.length}`}
              inert={current > 0 && index !== current - 1}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-video w-full rounded-lg object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p
        aria-live="polite"
        className="py-2 text-center text-sm text-muted-foreground tabular-nums"
      >
        {current > 0 && `Photo ${current} of ${PHOTOS.length}`}
      </p>
    </div>
  );
}

export { LoopingPhotoCarousel };
