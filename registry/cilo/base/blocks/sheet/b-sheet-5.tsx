"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Toggle } from "@/components/ui/toggle";

const ARTICLE = {
  title: "Cold-weather slabs",
  meta: "Site guide · 6 min read",
  url: "https://example.com/guides/cold-weather-slabs",
  paragraphs: [
    "Below 5 °C concrete gains strength slowly, and water left in the mix can freeze before the slab sets.",
    "Order a mix with an accelerator, heat the water at the plant and pour in the warmest hours of the day.",
    "Cover the pour as soon as it is finished and keep the curing blankets on for at least three days.",
    "Check the surface temperature twice a day; lift the blankets only when the slab stays above 10 °C overnight.",
  ],
};

// The header carries the article's own tools beside its title, apart from the
// close button. Save applies at once, so closing the sheet keeps it.
function PreviewSheetWithHeaderTools() {
  const [saved, setSaved] = React.useState(false);
  const [copyStatus, setCopyStatus] = React.useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(ARTICLE.url);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Couldn't copy the link. Select it in the address bar.");
    }
  }

  return (
    <div className="flex w-full max-w-md items-center gap-3 rounded-lg border p-4 text-sm">
      <Sheet onOpenChange={(open) => open && setCopyStatus("")}>
        <SheetTrigger render={<Button variant="link" />}>
          {ARTICLE.title}
        </SheetTrigger>
        <span className="ms-auto text-muted-foreground">
          {saved ? "Saved" : "Not saved"}
        </span>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{ARTICLE.title}</SheetTitle>
            <SheetDescription>{ARTICLE.meta}</SheetDescription>
            <div className="flex flex-wrap gap-2 pt-2">
              <Toggle
                variant="outline"
                size="sm"
                pressed={saved}
                onPressedChange={setSaved}
              >
                Save
              </Toggle>
              <Button variant="outline" size="sm" onClick={copyLink}>
                Copy link
              </Button>
            </div>
            <p role="status" className="text-sm text-muted-foreground">
              {copyStatus}
            </p>
          </SheetHeader>
          <div className="flex flex-col gap-3 overflow-y-auto px-4 pb-4 text-sm leading-relaxed">
            {ARTICLE.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export { PreviewSheetWithHeaderTools };
