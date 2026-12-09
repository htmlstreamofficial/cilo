"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const SLIDES = [
  { title: "1", label: "1 of 5" },
  { title: "2", label: "2 of 5" },
  { title: "3", label: "3 of 5" },
  { title: "4", label: "4 of 5" },
  { title: "5", label: "5 of 5" },
];

// The autoplay plugin with a Pause control that owns the user's choice: hover only
// suspends rotation; a press, keyboard focus or reduced motion pauses it until Play.
function AutoplayCarousel() {
  const [plugin] = React.useState(() =>
    Autoplay({ delay: 3000, playOnInit: false }),
  );
  const [api, setApi] = React.useState<CarouselApi>();
  const [paused, setPaused] = React.useState(true);
  const [selected, setSelected] = React.useState(0);
  const hovering = React.useRef(false);

  const pause = React.useCallback(() => {
    setPaused(true);
    plugin.stop();
  }, [plugin]);

  React.useEffect(() => {
    if (!api) return;
    const autoplay = api.plugins().autoplay;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPlay = () => setPaused(false);
    // A stop from hovering is a suspension; any other stop is the user's pause.
    const onStop = () => {
      if (!hovering.current) setPaused(true);
    };
    const onMotion = () => {
      if (motion.matches) pause();
    };
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("autoplay:play", onPlay).on("autoplay:stop", onStop);
    api.on("select", onSelect).on("reInit", onSelect);
    motion.addEventListener("change", onMotion);
    if (!motion.matches) autoplay.play();

    return () => {
      api.off("autoplay:play", onPlay).off("autoplay:stop", onStop);
      api.off("select", onSelect).off("reInit", onSelect);
      motion.removeEventListener("change", onMotion);
    };
  }, [api, pause]);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-3">
      <Button
        variant="outline"
        size="sm"
        disabled={!api}
        onClick={() => {
          setPaused(!paused);
          if (!paused) plugin.stop();
          else if (!hovering.current) plugin.play();
        }}
      >
        {paused ? (
          <IconPlaceholder
            lucide="PlayIcon"
            hugeicons="PlayIcon"
            phosphor="PlayIcon"
            tabler="IconPlayerPlay"
            remixicon="RiPlayFill"
            data-icon="inline-start"
          />
        ) : (
          <IconPlaceholder
            lucide="PauseIcon"
            hugeicons="PauseIcon"
            phosphor="PauseIcon"
            tabler="IconPlayerPause"
            remixicon="RiPauseFill"
            data-icon="inline-start"
          />
        )}
        {paused ? "Play slideshow" : "Pause slideshow"}
      </Button>
      <Carousel
        aria-label="Highlights"
        setApi={setApi}
        opts={{ loop: true }}
        plugins={[plugin]}
        onMouseEnter={() => {
          hovering.current = true;
          plugin.stop();
        }}
        onMouseLeave={() => {
          hovering.current = false;
          if (!paused) plugin.play();
        }}
        onFocus={pause}
        onPointerDown={pause}
        className="w-full max-w-48 sm:max-w-xs"
      >
        <CarouselContent>
          {SLIDES.map((slide, index) => (
            <CarouselItem
              key={slide.title}
              aria-label={slide.label}
              inert={index !== selected}
            >
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">
                      {slide.title}
                    </span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

export { AutoplayCarousel };
