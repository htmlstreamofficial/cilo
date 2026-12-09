"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

type BinnedFile = {
  name: string;
  folder: string;
  deletedBy: string;
  deletedOn: string;
  keptUntil: string;
};

const FILE: BinnedFile = {
  name: "Brief v3.pdf",
  folder: "Pitches",
  deletedBy: "Ana Ruiz",
  deletedOn: "21 October",
  keptUntil: "20 November",
};

// A deleted file at its own address: not gone yet, so it says who binned it and how
// long it is kept. Restore swaps in a receipt; focus lands on its button, which reads it.
function FileInTheBin() {
  const id = React.useId();
  const [restored, setRestored] = React.useState(false);
  const moved = React.useRef(false);

  const focusOnArrival = (node: HTMLElement | null) => {
    if (!node || !moved.current) return;
    moved.current = false;
    node.focus();
  };

  return (
    <Card
      size="sm"
      role="region"
      aria-labelledby={`${id}-title`}
      className="w-full max-w-md"
    >
      <CardHeader className="border-b">
        <CardTitle id={`${id}-title`}>{FILE.name}</CardTitle>
        <CardAction>
          <span className="text-sm text-muted-foreground">{FILE.folder}</span>
        </CardAction>
      </CardHeader>
      <CardContent>
        {restored ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="CircleCheckIcon"
                  tabler="IconCircleCheck"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  remixicon="RiCheckboxCircleLine"
                  className="text-success"
                />
              </EmptyMedia>
              <EmptyTitle id={`${id}-receipt`}>
                {FILE.name} is back in {FILE.folder}
              </EmptyTitle>
              <EmptyDescription id={`${id}-receipt-line`}>
                Everyone who could open it before can open it again, at the same
                address.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                ref={focusOnArrival}
                size="sm"
                aria-describedby={`${id}-receipt ${id}-receipt-line`}
              >
                <IconPlaceholder
                  lucide="FolderOpenIcon"
                  tabler="IconFolderOpen"
                  hugeicons="FolderOpenIcon"
                  phosphor="FolderOpenIcon"
                  remixicon="RiFolderOpenLine"
                  data-icon="inline-start"
                />
                Open it
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="Trash2Icon"
                  tabler="IconTrash"
                  hugeicons="Delete02Icon"
                  phosphor="TrashIcon"
                  remixicon="RiDeleteBinLine"
                />
              </EmptyMedia>
              <EmptyTitle>{FILE.name} is in the bin</EmptyTitle>
              <EmptyDescription>
                {FILE.deletedBy} deleted it on {FILE.deletedOn}. It stays in the
                bin until {FILE.keptUntil}, then it&apos;s gone for good.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
              <Button
                size="sm"
                onClick={() => {
                  moved.current = true;
                  setRestored(true);
                }}
              >
                <IconPlaceholder
                  lucide="RotateCcwIcon"
                  tabler="IconRotate"
                  hugeicons="RotateLeft01Icon"
                  phosphor="ArrowCounterClockwiseIcon"
                  remixicon="RiArrowGoBackLine"
                  data-icon="inline-start"
                />
                Restore it
              </Button>
              <Button variant="ghost" size="sm">
                Open the bin
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </CardContent>
    </Card>
  );
}

export { FileInTheBin };
