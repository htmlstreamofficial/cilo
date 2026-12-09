"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentGroup,
  AttachmentMedia,
} from "@/components/ui/attachment";

const PHOTOS = [
  { name: "beach-01.jpg", id: "photo-1507525428034-b723cf961d3e" },
  { name: "beach-02.jpg", id: "photo-1519046904884-53103b34b206" },
  { name: "beach-03.jpg", id: "photo-1473116763249-2faaef81ccda" },
  { name: "beach-04.jpg", id: "photo-1471922694854-ff1b63b20054" },
  { name: "beach-05.jpg", id: "photo-1505142468610-359e7d316be0" },
];

// A strip of photos: vertical cards with no content region are pure tiles,
// the name lives in the alt and the remove action sits on each corner.
function ImageAttachmentStrip() {
  return (
    <AttachmentGroup
      role="group"
      aria-label={`${PHOTOS.length} ${PHOTOS.length === 1 ? "photo" : "photos"}`}
      className="max-w-md"
    >
      {PHOTOS.map((photo) => (
        <Attachment key={photo.name} orientation="vertical" size="sm">
          <AttachmentMedia variant="image">
            <img
              src={`https://images.unsplash.com/${photo.id}?w=200&h=200&dpr=2&q=80`}
              alt={photo.name}
            />
          </AttachmentMedia>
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
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}

export { ImageAttachmentStrip };
