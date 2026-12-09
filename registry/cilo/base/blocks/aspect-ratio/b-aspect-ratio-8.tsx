"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const PHOTOS = [
  {
    id: "lake",
    title: "Rowboat on a mountain lake",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: "valley",
    title: "Fog over a green valley",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
  },
  {
    id: "peaks",
    title: "Peaks above the clouds",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
  },
];

// A new choice takes the frame at once: the old photo is unmounted, caption and
// alt name the new one, and only its own load or error may change the frame.
function SwitchingSourceAspectRatio() {
  const [currentId, setCurrentId] = React.useState(PHOTOS[0]!.id);
  const [loaded, setLoaded] = React.useState<string | null>(null);
  const [failed, setFailed] = React.useState<string | null>(null);
  const photo = PHOTOS.find((item) => item.id === currentId) ?? PHOTOS[0]!;

  return (
    <figure className="flex w-full max-w-sm flex-col gap-2 text-sm">
      <AspectRatio ratio={4 / 3} className="rounded-lg bg-muted">
        {failed === photo.id ? (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            Photo unavailable
          </div>
        ) : (
          <img
            key={photo.id}
            ref={(node) => {
              // A photo already loaded before hydration fires no load event.
              if (node?.complete && node.naturalWidth > 0) setLoaded(photo.id);
            }}
            src={`${photo.src}?w=800&q=80`}
            alt={photo.title}
            onLoad={() => setLoaded(photo.id)}
            onError={() => setFailed(photo.id)}
            className={cn(
              "absolute inset-0 size-full rounded-lg object-cover",
              loaded !== photo.id && "invisible",
            )}
          />
        )}
      </AspectRatio>
      <figcaption>
        {photo.title}
        <span className="text-muted-foreground"> · Photo: Unsplash</span>
      </figcaption>
      <ToggleGroup
        aria-label="Photo"
        variant="outline"
        value={[currentId]}
        onValueChange={(value) => {
          if (value[0]) setCurrentId(value[0]);
        }}
      >
        {PHOTOS.map((item) => (
          <ToggleGroupItem
            key={item.id}
            value={item.id}
            aria-label={item.title}
            className="size-12"
          >
            <img
              src={`${item.src}?w=120&q=60`}
              alt=""
              className="size-8 rounded-sm object-cover"
            />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </figure>
  );
}

export { SwitchingSourceAspectRatio };
