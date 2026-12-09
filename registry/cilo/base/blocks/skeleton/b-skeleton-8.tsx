"use client";

import * as React from "react";

import { Skeleton } from "@/components/ui/skeleton";

const ARTICLE = {
  title: "Moving a team to new seats",
  summary:
    "How billing seats move between workspaces, and what changes for admins.",
  href: "#",
  image:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  alt: "An open-plan office with rows of desks",
};

type Media = "loading" | "loaded" | "failed";

// The text is ready at once; only the cover waits, in a frame of its final ratio,
// and a failed cover becomes a fallback in that frame without touching the text.
function ImageAfterText() {
  const [media, setMedia] = React.useState<Media>("loading");
  const imageRef = React.useRef<HTMLImageElement>(null);

  // An image that settled before hydration fires no event; read its result instead.
  React.useEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) return;
    setMedia(image.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  return (
    <article className="flex w-full max-w-xs flex-col gap-3 rounded-xl border p-3">
      <div
        aria-busy={media === "loading"}
        className="relative aspect-video overflow-hidden rounded-lg"
      >
        {media === "failed" ? (
          <div className="flex size-full items-center justify-center bg-muted text-sm text-muted-foreground">
            Image unavailable
          </div>
        ) : (
          <img
            ref={imageRef}
            src={ARTICLE.image}
            alt={ARTICLE.alt}
            onLoad={() => setMedia("loaded")}
            onError={() => setMedia("failed")}
            className="size-full object-cover"
          />
        )}
        {media === "loading" && (
          <Skeleton aria-hidden="true" className="absolute inset-0" />
        )}
      </div>
      <div className="flex flex-col gap-1 px-1 pb-1">
        <a
          href={ARTICLE.href}
          className="font-medium underline-offset-4 hover:underline"
        >
          {ARTICLE.title}
        </a>
        <p className="text-sm text-muted-foreground">{ARTICLE.summary}</p>
      </div>
    </article>
  );
}

export { ImageAfterText };
