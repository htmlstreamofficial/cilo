"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

// The state union the stock Attachment accepts; stock exports no named type.
type AttachmentState = NonNullable<
  React.ComponentProps<typeof Attachment>["state"]
>;

const PHOTOS: {
  name: string;
  id: string;
  state: AttachmentState;
  note: string;
}[] = [
  {
    name: "01.jpg",
    id: "photo-1507525428034-b723cf961d3e",
    state: "done",
    note: "2.1 MB",
  },
  {
    name: "02.jpg",
    id: "photo-1519046904884-53103b34b206",
    state: "uploading",
    note: "Uploading",
  },
  {
    name: "03.jpg",
    id: "photo-1473116763249-2faaef81ccda",
    state: "error",
    note: "Too large",
  },
  {
    name: "04.jpg",
    id: "photo-1505142468610-359e7d316be0",
    state: "processing",
    note: "Optimizing",
  },
  {
    name: "05.jpg",
    id: "photo-1471922694854-ff1b63b20054",
    state: "idle",
    note: "Queued",
  },
];

// A photo cannot swap its icon for a status, so the thumbnail dims until done and
// the frame and text carry the error; a rejected photo can only be removed.
function ImageAttachmentStates() {
  return (
    <AttachmentGroup
      role="group"
      aria-label={`${PHOTOS.length} ${PHOTOS.length === 1 ? "photo" : "photos"}`}
    >
      {PHOTOS.map((photo) => (
        <Attachment key={photo.name} orientation="vertical" state={photo.state}>
          <AttachmentMedia variant="image">
            <img
              src={`https://images.unsplash.com/${photo.id}?w=240&h=240&dpr=2&q=80`}
              alt=""
            />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{photo.name}</AttachmentTitle>
            <AttachmentDescription>{photo.note}</AttachmentDescription>
          </AttachmentContent>
          {photo.state === "error" && (
            <AttachmentActions>
              <AttachmentAction
                variant="secondary"
                aria-label={`Remove ${photo.name}`}
              >
                <IconPlaceholder
                  lucide="XIcon"
                  hugeicons="Cancel01Icon"
                  phosphor="XIcon"
                  tabler="IconX"
                  remixicon="RiCloseLine"
                />
              </AttachmentAction>
            </AttachmentActions>
          )}
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}

export { ImageAttachmentStates };
