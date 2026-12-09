"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const PHOTO =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop&q=80";

// Folded, a thumbnail, title and summary keep the subject; open, the photo shows
// at a fixed crop with its caption and the full text. The image is never the label.
function MediaPanelCollapsible() {
  return (
    <Collapsible className="w-full max-w-sm">
      <div className="flex flex-col gap-2 rounded-lg border p-1">
        <CollapsibleTrigger
          render={
            <Button variant="ghost" className="h-auto w-full justify-start" />
          }
        >
          <img
            src={PHOTO}
            alt=""
            className="size-10 shrink-0 rounded-md object-cover"
          />
          <span className="flex min-w-0 flex-col text-start">
            <span>Ridge walk, day 3</span>
            <span className="truncate text-xs font-normal text-muted-foreground">
              11 km above the clouds, two steep descents
            </span>
          </span>
          <IconPlaceholder
            lucide="ChevronDownIcon"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            tabler="IconChevronDown"
            remixicon="RiArrowDownSLine"
            className="ms-auto transition-transform group-data-panel-open/button:rotate-180"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <figure className="flex flex-col gap-2 px-2 pb-2">
            <img
              src={PHOTO}
              alt="Mountain peaks rising above a sea of cloud at sunrise"
              className="aspect-video w-full rounded-md object-cover"
            />
            <figcaption className="text-xs text-muted-foreground">
              The ridge at first light, from the second summit.
            </figcaption>
            <p className="text-sm">
              The path climbs out of the valley before dawn and keeps to the
              ridge for most of the day. Two descents need hands as well as
              feet; the hut at the far end serves soup until eight.
            </p>
          </figure>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export { MediaPanelCollapsible };
