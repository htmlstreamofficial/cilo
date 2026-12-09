"use client";

import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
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

type Insight = {
  title: string;
  figure: string;
  delta: string;
};

const INSIGHTS: Insight[] = [
  {
    title: "Labor cost",
    figure: "$48,210",
    delta: "+14.5%",
  },
  {
    title: "Crew hours over capacity",
    figure: "312 h",
    delta: "+9.8%",
  },
  {
    title: "Open RFIs",
    figure: "14",
    delta: "−17.6%",
  },
  {
    title: "Change orders pending",
    figure: "$126,400",
    delta: "+21.1%",
  },
  {
    title: "Concrete placed",
    figure: "412 cy",
    delta: "+8.1%",
  },
];

// With trimmed snaps and one slide per step, slides minus snaps plus one is
// how many are in view: "3 of 5" with one card, "3–4 of 5" with two.
function describeView(api: NonNullable<CarouselApi>) {
  const count = api.slideNodes().length;
  const perView = count - api.scrollSnapList().length + 1;
  const first = api.selectedScrollSnap() + 1;
  const last = first + perView - 1;

  return first === last
    ? `${first} of ${count}`
    : `${first}–${last} of ${count}`;
}

// One card per view in a narrow container, two from its md width; the readout follows
// the per-view count, and cards embla reports out of view are inert.
function InsightDeckCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [position, setPosition] = React.useState("");
  const [inView, setInView] = React.useState<number[] | null>(null);

  React.useEffect(() => {
    if (!api) return;
    const update = () => setPosition(describeView(api));
    const updateInView = () => setInView(api.slidesInView());
    update();
    updateInView();
    api.on("select", update).on("reInit", update);
    api.on("slidesInView", updateInView);

    return () => {
      api.off("select", update).off("reInit", update);
      api.off("slidesInView", updateInView);
    };
  }, [api]);

  return (
    <div className="@container mx-auto w-full max-w-3xl px-12">
      <Carousel aria-label="Insights" opts={{ align: "start" }} setApi={setApi}>
        <CarouselContent>
          {INSIGHTS.map((insight, index) => (
            <CarouselItem
              key={insight.title}
              aria-label={`${index + 1} of ${INSIGHTS.length}`}
              className="@md:basis-1/2"
              inert={inView !== null && !inView.includes(index)}
            >
              <Card>
                <CardHeader>
                  <CardDescription>{insight.title}</CardDescription>
                  <CardTitle>{insight.figure}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {insight.delta} vs last week
                  </p>
                </CardContent>
              </Card>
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
        {position}
      </p>
    </div>
  );
}

export { InsightDeckCarousel };
