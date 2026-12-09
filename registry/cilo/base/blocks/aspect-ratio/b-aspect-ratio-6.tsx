import * as React from "react";

import { cn } from "@/lib/utils";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const PHOTO = {
  src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
  alt: "A wooden rowboat on a turquoise mountain lake",
  focal: { x: 36, y: 73 },
};

const FRAMES = [
  { ratio: 16 / 9, label: "16:9" },
  { ratio: 1, label: "1:1" },
  { ratio: 9 / 16, label: "9:16" },
];

// Every frame crops around the photo's focal point, not its center, so the boat
// stays in view; the photo is described once, the other crops are decorative.
function FocalPointAspectRatio() {
  const focal = {
    "--focal": `${PHOTO.focal.x}% ${PHOTO.focal.y}%`,
  } as React.CSSProperties;

  return (
    <figure className="flex flex-col gap-2 text-sm">
      <div className="flex flex-wrap items-start gap-3" style={focal}>
        {FRAMES.map((frame, index) => (
          <div
            key={frame.label}
            className={cn(
              "flex shrink-0 flex-col gap-1",
              frame.label === "16:9" && "w-48",
              frame.label === "1:1" && "w-24",
              frame.label === "9:16" && "w-16",
            )}
          >
            <AspectRatio ratio={frame.ratio} className="rounded-lg bg-muted">
              <img
                src={PHOTO.src}
                alt={index === 0 ? PHOTO.alt : ""}
                className="absolute inset-0 size-full rounded-lg object-cover object-(--focal)"
              />
            </AspectRatio>
            <span className="text-xs text-muted-foreground tabular-nums">
              {frame.label}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="text-muted-foreground">
        Rowboat on a mountain lake, cropped to three frames around the boat.
      </figcaption>
    </figure>
  );
}

export { FocalPointAspectRatio };
