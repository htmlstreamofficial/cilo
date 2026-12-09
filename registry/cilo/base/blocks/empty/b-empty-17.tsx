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

type MovedFolder = {
  name: string;
  workspace: string;
  movedBy: string;
  movedInto: string;
  movedOn: string;
};

const FOLDER: MovedFolder = {
  name: "Pitches",
  workspace: "Hatch & Field",
  movedBy: "Ana Ruiz",
  movedInto: "Archive, 2025",
  movedOn: "3 October",
};

// A folder that lives somewhere else now: where, who moved it and when, and the
// way there. Nothing is lost, so nothing is toned.
function FolderMoved() {
  const id = React.useId();

  return (
    <Card
      size="sm"
      role="region"
      aria-labelledby={`${id}-title`}
      className="w-full max-w-sm"
    >
      <CardHeader className="border-b">
        <CardTitle id={`${id}-title`}>{FOLDER.name}</CardTitle>
        <CardAction>
          <span className="text-sm text-muted-foreground">
            {FOLDER.workspace}
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="FolderInputIcon"
                tabler="IconFolderShare"
                hugeicons="FolderTransferIcon"
                phosphor="FolderSimpleIcon"
                remixicon="RiFolderTransferLine"
              />
            </EmptyMedia>
            <EmptyTitle>{FOLDER.name} has moved</EmptyTitle>
            <EmptyDescription>
              {FOLDER.movedBy} moved it into {FOLDER.movedInto} on{" "}
              {FOLDER.movedOn}. Everything in it came along.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">
              Go to it
              <IconPlaceholder
                lucide="ArrowRightIcon"
                tabler="IconArrowRight"
                hugeicons="ArrowRight01Icon"
                phosphor="ArrowRightIcon"
                remixicon="RiArrowRightLine"
                data-icon="inline-end"
              />
            </Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}

export { FolderMoved };
