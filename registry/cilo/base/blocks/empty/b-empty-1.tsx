"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="FolderCodeIcon"
            hugeicons="FolderCodeIcon"
            phosphor="FolderSimpleIcon"
            tabler="IconFolderCode"
            remixicon="RiFolderLine"
          />
        </EmptyMedia>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating
          your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <Button>Create Project</Button>
        <Button variant="outline">Import Project</Button>
      </EmptyContent>
      <Button
        variant="link"
        render={<a href="#" />}
        className="text-muted-foreground"
        size="sm"
        nativeButton={false}
      >
        Learn More{" "}
        <IconPlaceholder
          lucide="ArrowUpRightIcon"
          hugeicons="ArrowUpRight01Icon"
          phosphor="ArrowUpRightIcon"
          tabler="IconArrowUpRight"
          remixicon="RiArrowRightUpLine"
        />
      </Button>
    </Empty>
  );
}

export { EmptyDemo };
