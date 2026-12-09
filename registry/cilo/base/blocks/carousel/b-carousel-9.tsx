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
  {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=450&fit=crop&q=80",
    alt: "Rolling green hills under scattered clouds",
  },
];

// Thumbnails over the carousel API, the selected one marked with aria-current; a polite
// readout announces each change, and slides out of view are inert.
function ThumbnailGalleryCarousel() {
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
    <div className="mx-auto flex w-full max-w-136 flex-col gap-3 px-12">
      <Carousel aria-label="Gallery" setApi={setApi}>
        <CarouselContent>
          {PHOTOS.map((photo, index) => (
            <CarouselItem
              key={photo.src}
              aria-label={`${index + 1} of ${PHOTOS.length}`}
              inert={index !== selected}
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
        className="text-center text-sm text-muted-foreground tabular-nums"
      >
        Photo {selected + 1} of {PHOTOS.length}
      </p>
      <div
        role="group"
        aria-label="Choose photo"
        className="mx-auto grid w-full max-w-sm grid-cols-5 gap-2"
      >
        {PHOTOS.map((photo, index) => (
          <Button
            key={photo.src}
            variant="ghost"
            aria-label={photo.alt}
            aria-current={index === selected || undefined}
            onClick={() => api?.scrollTo(index)}
            className="h-auto w-full p-0"
          >
            <img
              src={photo.src}
              alt=""
              className={cn(
                "aspect-square w-full rounded-md object-cover",
                index === selected
                  ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                  : "opacity-60 hover:opacity-100",
              )}
            />
          </Button>
        ))}
      </div>
    </div>
  );
}

export { ThumbnailGalleryCarousel };
