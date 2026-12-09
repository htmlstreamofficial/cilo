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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const NAME =
  "2026-09-22 — customer advisory board — session 3 — consolidated feedback and follow-up actions (final, reviewed).pdf";

function DownloadAction() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<AttachmentAction aria-label={`Download ${NAME}`} />}
      >
        <IconPlaceholder
          lucide="DownloadIcon"
          hugeicons="Download01Icon"
          phosphor="DownloadSimpleIcon"
          tabler="IconDownload"
          remixicon="RiDownloadLine"
        />
      </TooltipTrigger>
      <TooltipContent>{NAME}</TooltipContent>
    </Tooltip>
  );
}

// A long name never widens the card: the title truncates, the extension is in
// the description, and the full name shows on the download action's tooltip.
function TruncatedAttachment() {
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <Attachment className="w-full">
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
          <AttachmentTitle>{NAME}</AttachmentTitle>
          <AttachmentDescription>PDF · 6.7 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <DownloadAction />
        </AttachmentActions>
      </Attachment>
      <Attachment orientation="vertical">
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
          <AttachmentTitle>{NAME}</AttachmentTitle>
          <AttachmentDescription>PDF · 6.7 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <DownloadAction />
        </AttachmentActions>
      </Attachment>
    </div>
  );
}

export { TruncatedAttachment };
