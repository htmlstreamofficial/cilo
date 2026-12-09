"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Spinner } from "@/components/ui/spinner";

type Stage = "queued" | "generating" | "ready";
type Picture = "loading" | "loaded" | "failed";

// The frame holds the picture's ratio before the picture exists, so nothing
// below it moves; the frame shows the state, the caption announces it.
function GeneratingAspectRatio() {
  const [stage, setStage] = React.useState<Stage>("queued");
  const [picture, setPicture] = React.useState<Picture>("loading");

  React.useEffect(() => {
    const start = setTimeout(() => setStage("generating"), 1500);
    const finish = setTimeout(() => setStage("ready"), 4500);
    return () => {
      clearTimeout(start);
      clearTimeout(finish);
    };
  }, []);

  const ready = stage === "ready";

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <AspectRatio
        ratio={3 / 2}
        aria-busy={!ready || picture === "loading"}
        className="overflow-hidden rounded-lg bg-muted"
      >
        {picture === "loading" ? (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <Spinner aria-hidden="true" />
          </div>
        ) : null}
        {picture === "failed" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
            <IconPlaceholder
              lucide="ImageOffIcon"
              tabler="IconPhotoOff"
              hugeicons="ImageNotFound01Icon"
              phosphor="ImageBrokenIcon"
              remixicon="RiImageLine"
              className="size-5"
            />
            Picture unavailable
          </div>
        ) : null}
        {ready && picture !== "failed" ? (
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
            alt="Snow-capped peaks above a sea of clouds at sunset"
            onLoad={() => setPicture("loaded")}
            onError={() => setPicture("failed")}
            className={cn(
              "absolute inset-0 size-full object-cover",
              picture === "loading" && "invisible",
            )}
          />
        ) : null}
      </AspectRatio>
      <p role="status" className="text-sm text-muted-foreground">
        {stage === "queued" && "Queued"}
        {(stage === "generating" || (ready && picture === "loading")) &&
          "Generating…"}
        {ready &&
          picture === "loaded" &&
          "Mountains at sunset, above the clouds"}
        {ready &&
          picture === "failed" &&
          "Generated, but the picture didn't load"}
      </p>
    </div>
  );
}

export { GeneratingAspectRatio };
