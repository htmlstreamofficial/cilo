"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";

const STEPS = [
  {
    id: "create",
    title: "Create a project",
    body: "Name it and choose who can see it.",
  },
  {
    id: "connect",
    title: "Connect your data",
    body: "Pick a source to import from.",
  },
  {
    id: "invite",
    title: "Invite your team",
    body: "Add people by email or share a link.",
  },
  {
    id: "publish",
    title: "Publish a report",
    body: "Share the first dashboard with everyone.",
  },
];

function useSelected() {
  const { api } = useCarousel();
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

  return selected;
}

// Previous and Next name the step they lead to; at an end the control is disabled.
function StepControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();
  const selected = useSelected();
  const previous = STEPS[selected - 1];
  const next = STEPS[selected + 1];

  return (
    <div className="flex flex-col gap-3">
      <p
        aria-live="polite"
        className="text-center text-sm text-muted-foreground tabular-nums"
      >
        Step {selected + 1} of {STEPS.length}
      </p>
      <div className="flex justify-between gap-2">
        <Button
          variant="outline"
          size="sm"
          aria-label={previous ? `Previous: ${previous.title}` : undefined}
          disabled={!canScrollPrev}
          onClick={scrollPrev}
        >
          <IconPlaceholder
            lucide="ChevronLeftIcon"
            hugeicons="ArrowLeft01Icon"
            phosphor="CaretLeftIcon"
            tabler="IconChevronLeft"
            remixicon="RiArrowLeftSLine"
            data-icon="inline-start"
          />
          {previous ? previous.title : "Previous"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-label={next ? `Next: ${next.title}` : undefined}
          disabled={!canScrollNext}
          onClick={scrollNext}
        >
          {next ? next.title : "Next"}
          <IconPlaceholder
            lucide="ChevronRightIcon"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            tabler="IconChevronRight"
            remixicon="RiArrowRightSLine"
            data-icon="inline-end"
          />
        </Button>
      </div>
    </div>
  );
}

function StepSlides() {
  const selected = useSelected();

  return (
    <CarouselContent>
      {STEPS.map((step, index) => (
        <CarouselItem
          key={step.id}
          aria-label={`${index + 1} of ${STEPS.length}`}
          inert={index !== selected}
        >
          <div className="flex flex-col gap-1 rounded-lg border p-6">
            <h3 className="font-medium">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.body}</p>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
  );
}

function DestinationStepsCarousel() {
  return (
    <Carousel aria-label="Getting started" className="mx-auto w-full max-w-sm">
      <div className="flex flex-col gap-3">
        <StepSlides />
        <StepControls />
      </div>
    </Carousel>
  );
}

export { DestinationStepsCarousel };
