"use client";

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

// The whole card is one download link (the trigger rendered as an anchor);
// the copy-link action stays clickable above it without starting the download.
function LinkAttachment() {
  return (
    <Attachment>
      <AttachmentMedia>
        <IconPlaceholder
          lucide="FileArchiveIcon"
          hugeicons="FileZipIcon"
          phosphor="FileZipIcon"
          tabler="IconFileZip"
          remixicon="RiFileZipLine"
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>brand-assets.zip</AttachmentTitle>
        <AttachmentDescription>ZIP · 42.8 MB · Download</AttachmentDescription>
      </AttachmentContent>
      <AttachmentTrigger
        render={
          <a
            href="/files/brand-assets.zip"
            download
            aria-label="Download brand-assets.zip"
          />
        }
      />
      <AttachmentActions>
        <AttachmentAction aria-label="Copy link to brand-assets.zip">
          <IconPlaceholder
            lucide="LinkIcon"
            hugeicons="Link01Icon"
            phosphor="LinkIcon"
            tabler="IconLink"
            remixicon="RiLinkM"
          />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  );
}

export { LinkAttachment };
