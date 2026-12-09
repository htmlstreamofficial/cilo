"use client";

import * as React from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const BATCH_ID = "upload-batch";

const FILES = [
  { name: "invoice-09.pdf", ms: 600 },
  { name: "report.pdf", ms: 900, error: "larger than 10 MB" },
  { name: "notes.txt", ms: 1200 },
  { name: "contract.docx", ms: 1500 },
  { name: "photo.jpg", ms: 1800 },
];

type Status = "Waiting" | "Uploading" | "Uploaded" | "Failed";

// Stand-in for the real upload: each file settles after its own delay.
function uploadFile(file: (typeof FILES)[number]) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(
      () => (file.error ? reject(new Error(file.error)) : resolve()),
      file.ms,
    ),
  );
}

// One toast follows the batch and changes only when a file settles, not on every tick.
function SonnerBatchSummary() {
  const [statuses, setStatuses] = React.useState<Status[]>(() =>
    FILES.map(() => "Waiting"),
  );
  const listRef = React.useRef<HTMLUListElement>(null);
  const uploading = statuses.includes("Uploading");

  function showFailed() {
    listRef.current
      ?.querySelector<HTMLElement>('[data-status="Failed"]')
      ?.focus();
  }

  async function upload() {
    if (uploading) return;
    setStatuses(FILES.map(() => "Uploading"));
    let settled = 0;
    toast.loading(
      `Uploading ${FILES.length} ${FILES.length === 1 ? "file" : "files"}`,
      {
        id: BATCH_ID,
        description: "0 done",
        action: undefined,
      },
    );
    const results = await Promise.allSettled(
      FILES.map((file, index) =>
        uploadFile(file).finally(() => {
          settled += 1;
          setStatuses((current) =>
            current.map((status, i) =>
              i === index ? (file.error ? "Failed" : "Uploaded") : status,
            ),
          );
          if (settled < FILES.length) {
            toast.loading(
              `Uploading ${FILES.length} ${FILES.length === 1 ? "file" : "files"}`,
              {
                id: BATCH_ID,
                description: `${settled} done`,
              },
            );
          }
        }),
      ),
    );
    const failed = FILES.filter((_, i) => results[i]?.status === "rejected");
    if (failed.length === 0) {
      toast.success(
        `${FILES.length} ${FILES.length === 1 ? "file" : "files"} uploaded`,
        {
          id: BATCH_ID,
          description: undefined,
        },
      );
      return;
    }
    toast.error(
      `${FILES.length - failed.length} of ${FILES.length} ${FILES.length === 1 ? "file" : "files"} uploaded`,
      {
        id: BATCH_ID,
        description: failed
          .map((file) => `${file.name} failed: ${file.error}.`)
          .join(" "),
        action: { label: "View", onClick: showFailed },
      },
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <ul
        ref={listRef}
        aria-label="Files"
        className="flex flex-col divide-y rounded-lg border"
      >
        {FILES.map((file, index) => (
          <li
            key={file.name}
            tabIndex={-1}
            data-status={statuses[index]}
            className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
          >
            <span>{file.name}</span>
            <span
              className={cn(
                statuses[index] === "Failed"
                  ? "text-destructive"
                  : "text-muted-foreground",
              )}
            >
              {statuses[index] === "Failed"
                ? `Failed: ${file.error}`
                : statuses[index]}
            </span>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        className="w-fit"
        disabled={uploading}
        onClick={() => void upload()}
      >
        Upload {FILES.length} Files
      </Button>
    </div>
  );
}

export { SonnerBatchSummary };
