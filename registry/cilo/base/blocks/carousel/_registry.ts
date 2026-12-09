import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const CAROUSEL_BLOCKS = [
  block("b-carousel-1", {
    title: "Carousel Demo",
    description:
      "Five numbered card slides, one per view, with Previous and Next buttons.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    shadcnExample: "CarouselDemo",
    shadcnAdapted: "unused React import dropped",
  }),
  block("b-carousel-2", {
    title: "Carousel Size",
    description:
      "Items sized with basis classes so two or three slides share the view, aligned to the start.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    shadcnExample: "CarouselSize",
    shadcnAdapted: "unused React import dropped",
  }),
  block("b-carousel-3", {
    title: "Carousel Spacing",
    description:
      "A negative start margin on the track and matching item padding set the gap between slides.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    shadcnExample: "CarouselSpacing",
    shadcnAdapted: "unused React import dropped",
  }),
  block("b-carousel-4", {
    title: "Carousel Orientation",
    description:
      "A vertical carousel with a fixed-height track and two slides per view.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    shadcnExample: "CarouselOrientation",
    shadcnAdapted: "unused React import dropped",
  }),
  block("b-carousel-5", {
    title: "Carousel API",
    description:
      "setApi reads the snap list and selection to show Slide N of M under the carousel.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    shadcnExample: "CarouselDApiDemo",
  }),
  block("b-carousel-6", {
    title: "Carousel Plugin",
    description:
      "The Embla autoplay plugin every two seconds, stopped on hover and interaction.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
    npm: ["embla-carousel-autoplay"],
    shadcnExample: "CarouselPlugin",
  }),
  block("b-carousel-7", {
    title: "Looping Photo Carousel",
    description:
      "A looping photo carousel that wraps around through embla's loop option, so neither control disables, with a polite Photo N of 4 readout.",
    categories: ["carousel-examples"],
    deps: ["carousel"],
  }),
  block("b-carousel-8", {
    title: "Autoplay Carousel",
    description:
      "A looping autoplay slideshow with a Pause/Play control that owns the user's choice: hover only suspends rotation, while a press, focus inside or reduced motion pauses it until Play.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card", "button"],
    npm: ["embla-carousel-autoplay"],
  }),
  block("b-carousel-9", {
    title: "Thumbnail Gallery Carousel",
    description:
      "A thumbnail gallery carousel: a row of square thumbnail buttons, the current one ringed, choosing one scrolls the main viewport and announces the photo.",
    categories: ["carousel-examples"],
    deps: ["carousel", "button", "utils"],
  }),
  block("b-carousel-10", {
    title: "Insight Deck Carousel",
    description:
      "A deck of metric cards: one per view in a narrow container, two from its md width, and a '3–4 of 5' readout built from the per-view count; cards embla reports out of view are inert.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card"],
  }),
  block("b-carousel-11", {
    title: "Dot Indicator Carousel",
    description:
      "A row of dot buttons named 'Go to slide 3 of 5', the current one wider and marked with aria-current; choosing one keeps focus on it and a polite readout announces the slide once.",
    categories: ["carousel-examples"],
    deps: ["carousel", "button", "utils"],
  }),
  block("b-carousel-12", {
    title: "Destination-Labeled Steps",
    description:
      "A four-step tour that doesn't loop: Previous and Next name the step they lead to, are disabled at the ends, and a polite 'Step N of 4' stays in place.",
    categories: ["carousel-examples"],
    deps: ["carousel", "button"],
  }),
  block("b-carousel-13", {
    title: "Dismissible Announcements Carousel",
    description:
      "An announcements carousel tracked by ID: dismissing the current card returns to its nearest survivor and moves focus to its Dismiss; after the last, an empty message takes the focus.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card", "button"],
  }),
  block("b-carousel-14", {
    title: "Failed Slide Carousel",
    description:
      "A five-photo carousel where a photo that fails shows 'Couldn't load this photo' with Retry in its own slot, while the position and the other slides stay as they are.",
    categories: ["carousel-examples"],
    deps: ["carousel", "button"],
  }),
  block("b-carousel-15", {
    title: "Peek Cards Carousel",
    description:
      "Project cards with their own links where the next card peeks in; cards in view, peek included, stay readable and cards fully out of view are inert, so Tab never reaches a hidden link.",
    categories: ["carousel-examples"],
    deps: ["carousel", "card", "button"],
  }),
  block("b-carousel-16", {
    title: "Reduced-Motion Fade Carousel",
    description:
      "Slides move by default; when the viewer prefers reduced motion, embla's fade plugin cross-fades them in place, keeping the current slide and controls across the switch.",
    categories: ["carousel-examples"],
    deps: ["carousel"],
    npm: ["embla-carousel-fade"],
  }),
];
