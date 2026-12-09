"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

// The media tile identifies the kind of file before the name is read:
// document, spreadsheet, code, archive, audio and video each get their icon.
function FileKindAttachments() {
  return (
    <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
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
          <AttachmentTitle>contract-draft.docx</AttachmentTitle>
          <AttachmentDescription>Document · 96 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileSpreadsheetIcon"
            hugeicons="FileSpreadsheetIcon"
            phosphor="FileXlsIcon"
            tabler="IconFileSpreadsheet"
            remixicon="RiFileExcelLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>forecast-q3.xlsx</AttachmentTitle>
          <AttachmentDescription>Spreadsheet · 412 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileCodeIcon"
            hugeicons="FileCodeIcon"
            phosphor="FileCodeIcon"
            tabler="IconFileCode"
            remixicon="RiFileCodeLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>migrate-users.ts</AttachmentTitle>
          <AttachmentDescription>Code · 4 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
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
          <AttachmentTitle>exports-2026-09.zip</AttachmentTitle>
          <AttachmentDescription>Archive · 128 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileAudioIcon"
            hugeicons="FileAudioIcon"
            phosphor="FileAudioIcon"
            tabler="IconFileMusic"
            remixicon="RiFileMusicLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>standup-recording.m4a</AttachmentTitle>
          <AttachmentDescription>Audio · 14:02 · 9.8 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <IconPlaceholder
            lucide="FileVideoIcon"
            hugeicons="FileVideoIcon"
            phosphor="FileVideoIcon"
            tabler="IconVideo"
            remixicon="RiFileVideoLine"
          />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>demo-final.mp4</AttachmentTitle>
          <AttachmentDescription>Video · 02:31 · 54 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  );
}

export { FileKindAttachments };
