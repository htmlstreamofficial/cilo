"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const IMAGE =
  "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=960&h=640&dpr=2&q=80";

// The card's trigger is a button that opens a preview in place; it states
// what it controls and whether it is open, and the download stays separate.
function PreviewAttachment() {
  const [open, setOpen] = React.useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="flex flex-col items-start gap-2"
    >
      <Attachment>
        <AttachmentMedia variant="image">
          <img src={IMAGE} alt="" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>lake-panorama.jpg</AttachmentTitle>
          <AttachmentDescription>JPG · 2.9 MB</AttachmentDescription>
        </AttachmentContent>
        <CollapsibleTrigger
          render={<AttachmentTrigger />}
          aria-label={`${open ? "Hide" : "Preview"} lake-panorama.jpg`}
        />
        <AttachmentActions>
          <AttachmentAction aria-label="Download lake-panorama.jpg">
            <IconPlaceholder
              lucide="DownloadIcon"
              hugeicons="Download01Icon"
              phosphor="DownloadSimpleIcon"
              tabler="IconDownload"
              remixicon="RiDownloadLine"
            />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <CollapsibleContent>
        <figure className="flex max-w-md flex-col gap-2">
          <img
            src={IMAGE}
            alt="A still lake at dawn, mountains mirrored in the water"
            className="rounded-lg"
          />
          <figcaption className="text-xs text-muted-foreground">
            lake-panorama.jpg · 3000 × 2000
          </figcaption>
        </figure>
      </CollapsibleContent>
    </Collapsible>
  );
}

export { PreviewAttachment };
