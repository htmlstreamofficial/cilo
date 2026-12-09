"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const PHOTOS = [
  {
    title: "Harbor at dawn",
    caption: "Harbor at dawn · taken Sep 14",
    alt: "Fishing boats moored in a calm harbor under a pale sky",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Ridge trail",
    caption: "Ridge trail · taken Sep 15",
    alt: "Snow-capped mountain ridge above a band of cloud",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Forest path",
    caption: "Forest path · taken Sep 16",
    alt: "Sunlight falling through tall trees onto a forest floor",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=800&fit=crop&q=80",
  },
];

// The photo needs no heading, so the title is visually hidden but still names
// the dialog; the caption describes it and focus returns to the thumbnail.
function HiddenTitlePreviewDialog() {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const photo = PHOTOS[index]!;

  return (
    <div className="flex gap-2">
      {PHOTOS.map((item, i) => (
        <Button
          key={item.title}
          variant="ghost"
          size="icon-lg"
          className="size-16 overflow-hidden p-0"
          aria-label={`Open ${item.title}`}
          onClick={() => {
            setIndex(i);
            setOpen(true);
          }}
        >
          <img src={item.src} alt="" className="size-full object-cover" />
        </Button>
      ))}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogTitle className="sr-only">Photo: {photo.title}</DialogTitle>
          <DialogDescription className="me-8">
            {photo.caption}
          </DialogDescription>
          <img
            src={photo.src}
            alt={photo.alt}
            width={1200}
            height={800}
            className="h-auto w-full rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { HiddenTitlePreviewDialog };
