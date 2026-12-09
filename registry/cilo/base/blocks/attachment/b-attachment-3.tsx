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
import { Spinner } from "@/components/ui/spinner";

function AttachmentStates() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-2 py-12">
      <Attachment state="idle" className="w-full">
        <AttachmentMedia>
          <IconPlaceholder
            lucide="ClockIcon"
            hugeicons="Clock01Icon"
            phosphor="ClockIcon"
            tabler="IconClock"
            remixicon="RiTimeLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>selected-file.pdf</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf">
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
      <Attachment state="uploading" className="w-full">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-system.zip</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel upload">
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
      <Attachment state="processing" className="w-full">
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileTextIcon"
            hugeicons="File01Icon"
            phosphor="FileTextIcon"
            tabler="IconFileText"
            remixicon="RiFileTextLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>market-research.pdf</AttachmentTitle>
          <AttachmentDescription>Processing document</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove market-research.pdf">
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
      <Attachment state="error" className="w-full">
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileWarningIcon"
            hugeicons="FileRemoveIcon"
            phosphor="FileXIcon"
            tabler="IconFileAlert"
            remixicon="RiFileWarningLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
          <AttachmentDescription>
            Upload failed. Try again.
          </AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry upload">
            <IconPlaceholder
              lucide="RefreshCwIcon"
              hugeicons="RefreshIcon"
              phosphor="ArrowsClockwiseIcon"
              tabler="IconRefresh"
              remixicon="RiRefreshLine"
            />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove financial-model.xlsx">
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
      <Attachment state="done" className="w-full">
        <AttachmentMedia>
          <IconPlaceholder
            lucide="CheckIcon"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            tabler="IconCheck"
            remixicon="RiCheckLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>uploaded-report.pdf</AttachmentTitle>
          <AttachmentDescription>Uploaded · 1.8 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove uploaded-report.pdf">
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
    </div>
  );
}

export { AttachmentStates };
