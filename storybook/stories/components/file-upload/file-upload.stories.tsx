import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadList,
  useFileUpload,
} from "@/components/ui/cilo/file-upload/file-upload";
import type {
  FileUploadEntry,
  FileUploadTransfer,
} from "@/components/ui/cilo/file-upload/file-upload";

const TICK_MS = 250;
const PROCESSING_MS = 900;
const STEP = 0.1;

// A draft brought back: one file the server holds, one whose upload failed, so Retry has work.
const RESTORED: FileUploadEntry<string>[] = [
  {
    id: "print-brief",
    name: "print-brief.pdf",
    size: 182_400,
    type: "application/pdf",
    status: "done",
    result: "asset-print-brief",
  },
  {
    id: "price-list",
    file: new File(["Item,Price"], "price-list.csv", { type: "text/csv" }),
    name: "price-list.csv",
    size: 10,
    type: "text/csv",
    status: "error",
    error: { reason: "transfer", message: "The connection dropped" },
  },
];

// A stand-in for the app's upload: a tenth more each tick, then a short processing wait; the
// abort signal stops it. A real one sends the file with fetch or XMLHttpRequest.
function sendFile(
  entry: FileUploadEntry<string> & { file: File },
  { signal, onProgress }: FileUploadTransfer,
) {
  return new Promise<string>((resolve, reject) => {
    let sent = 0;
    let finishing = 0;
    const timer = window.setInterval(() => {
      sent = Math.min(1, sent + STEP);
      onProgress(sent);
      if (sent < 1) return;
      window.clearInterval(timer);
      finishing = window.setTimeout(
        () => resolve(`asset-${entry.id}`),
        PROCESSING_MS,
      );
    }, TICK_MS);
    signal.addEventListener(
      "abort",
      () => {
        window.clearInterval(timer);
        window.clearTimeout(finishing);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

// The block's footer, read off the hook: the tally, what is left, and Retry failed, natively
// disabled while no failed row can be sent again; FileUpload hands its focus to the Trigger.
function QueueFooter() {
  const { counts, busy, labels, retryFailed } = useFileUpload<string>();
  if (counts.total === 0) return null;
  const left = counts.queued + counts.uploading + counts.processing;
  const failed = counts.error - counts.refused;
  const tally = labels.summary.result(counts.done, failed);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        {busy ? `${tally} · ${labels.summary.left(left)}` : tally}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={counts.retryable === 0}
          onClick={() => retryFailed()}
        >
          Retry failed
        </Button>
        <FileUploadClear size="sm" />
      </div>
    </div>
  );
}

function EditionFiles() {
  return (
    <Field>
      <FieldLabel id="edition-files-label" htmlFor="edition-files">
        Edition files
      </FieldLabel>
      <FileUpload<string>
        id="edition-files"
        aria-labelledby="edition-files-label"
        aria-describedby="edition-files-hint"
        multiple
        defaultValue={RESTORED}
        onUpload={sendFile}
      >
        <FileUploadDropzone />
        <FileUploadList />
        <QueueFooter />
      </FileUpload>
      <FieldDescription id="edition-files-hint">
        Proofs and final files for the print run.
      </FieldDescription>
    </Field>
  );
}

const meta: Meta = {
  title: "Components/File Upload/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <EditionFiles /> };

export const NoProps: Story = {
  name: "No Props",
  render: () => <FileUpload />,
};

// Saved files named in two scripts: each name starts at its row's start edge, beside its icon,
// on a page of either direction.
const TWO_SCRIPTS: FileUploadEntry<string>[] = [
  {
    id: "invoice",
    name: "invoice.pdf",
    size: 48_200,
    type: "application/pdf",
    status: "done",
    result: "asset-invoice",
  },
  {
    id: "print-proof",
    name: "عرض-الطباعة.pdf",
    size: 1_204_000,
    type: "application/pdf",
    status: "done",
    result: "asset-print-proof",
  },
];

export const TwoScripts: Story = {
  name: "Names in Two Scripts",
  render: () => (
    <Field>
      <FieldLabel id="proofs-label" htmlFor="proofs">
        Proofs
      </FieldLabel>
      <FileUpload<string>
        id="proofs"
        aria-labelledby="proofs-label"
        multiple
        defaultValue={TWO_SCRIPTS}
      />
    </Field>
  ),
};
