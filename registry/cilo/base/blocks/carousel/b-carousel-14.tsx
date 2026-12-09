"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type Status = "loading" | "ready" | "failed";

const PHOTOS = [
  {
    id: "peaks",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop&q=80",
    alt: "Snow-capped peaks above a sea of clouds at sunset",
  },
  {
    id: "valley",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=450&fit=crop&q=80",
    alt: "Fog drifting over a forested valley at dawn",
  },
  {
    id: "hills",
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=450&fit=crop&q=80",
    alt: "Rolling green hills under scattered clouds",
  },
  {
    id: "lake",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=450&fit=crop&q=80",
    alt: "A lake reflecting pine trees and a pink sunset",
  },
  {
    id: "forest",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop&q=80",
    alt: "Sunlight through tall trees on a forest path",
  },
];

// The demo's third photo fails its first load (an empty image, no network call).
const FAILS_FIRST = "hills";
const BROKEN = "data:image/png;base64,";

// Each photo loads in a reserved frame keyed by its ID and attempt: Retry remounts
// only that image, so a stale attempt can't land and the neighbors stay as they are.
function PhotoSlide({
  photo,
  label,
  inert,
}: {
  photo: (typeof PHOTOS)[number];
  label: string;
  inert: boolean;
}) {
  const [attempt, setAttempt] = React.useState(0);
  const [status, setStatus] = React.useState<Status>("loading");
  const slide = React.useRef<HTMLDivElement>(null);
  const retry = React.useRef<HTMLButtonElement>(null);
  const land = React.useRef(false);

  // Retry leaves with the failed message, so the focus it dropped to the page goes on to the slide
  // once the photo is in, or to Retry again if it failed again; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    if (status === "loading" || !land.current) return;
    land.current = false;
    const active = document.activeElement;
    if (!active || active === document.body)
      (status === "ready" ? slide.current : retry.current)?.focus({
        preventScroll: true,
      });
  }, [status]);

  // An image that settled before hydration fires no event; read its state instead.
  const settle = React.useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) {
      setStatus(image.naturalWidth > 0 ? "ready" : "failed");
    }
  }, []);

  return (
    <CarouselItem ref={slide} tabIndex={-1} aria-label={label} inert={inert}>
      <div
        aria-busy={status === "loading"}
        className="relative aspect-video overflow-hidden rounded-lg bg-muted"
      >
        {status !== "failed" && (
          <img
            key={attempt}
            ref={settle}
            src={attempt === 0 && photo.id === FAILS_FIRST ? BROKEN : photo.src}
            alt={photo.alt}
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("failed")}
            className="size-full object-cover"
          />
        )}
        {status === "loading" && (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
            Loading photo…
          </p>
        )}
        {status === "failed" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-sm">
            <p>Couldn&apos;t load this photo.</p>
            <Button
              ref={retry}
              variant="outline"
              size="sm"
              onClick={() => {
                land.current = true;
                setStatus("loading");
                setAttempt((count) => count + 1);
              }}
            >
              Retry
            </Button>
          </div>
        )}
      </div>
    </CarouselItem>
  );
}

function FailedSlideCarousel() {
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
    <div className="mx-auto flex w-full max-w-136 flex-col gap-2 px-12">
      <Carousel aria-label="Trip photos" setApi={setApi}>
        <CarouselContent>
          {PHOTOS.map((photo, index) => (
            <PhotoSlide
              key={photo.id}
              photo={photo}
              label={`${index + 1} of ${PHOTOS.length}`}
              inert={index !== selected}
            />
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
    </div>
  );
}

export { FailedSlideCarousel };
