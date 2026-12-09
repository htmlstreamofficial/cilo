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
} from "@/components/ui/attachment";

// The baseline: a finished file with its kind in the media tile, the name as
// the title, format and size beneath, and one action that does not open it.
function BasicAttachment() {
  return (
    <Attachment>
      <AttachmentMedia>
        <IconPlaceholder
          lucide="FileTextIcon"
          hugeicons="File02Icon"
          phosphor="FileTextIcon"
          tabler="IconFileText"
          remixicon="RiFileTextLine"
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>homepage-feedback.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Download homepage-feedback.pdf">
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
  );
}

export { BasicAttachment };
