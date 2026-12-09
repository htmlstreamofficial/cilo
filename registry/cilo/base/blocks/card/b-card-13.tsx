"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";

// The title link stretches over the card; Save is its sibling, never inside it,
// so saving never opens the guide and the summary stays selectable above the link.
function LinkedCardWithSave({ href = "#glazing" }: { href?: string }) {
  const [saved, setSaved] = React.useState(false);

  return (
    <Card className="relative w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <a
            href={href}
            className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            Glazing at cone 6
          </a>
        </CardTitle>
        <CardDescription>Guide · 8 min read · updated Sep 30</CardDescription>
        <CardAction>
          <Toggle
            variant="outline"
            size="sm"
            pressed={saved}
            className="relative"
            onPressedChange={setSaved}
          >
            <IconPlaceholder
              lucide="BookmarkIcon"
              hugeicons="Bookmark01Icon"
              phosphor="BookmarkSimpleIcon"
              tabler="IconBookmark"
              remixicon="RiBookmarkLine"
              data-icon="inline-start"
            />
            Save
          </Toggle>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="relative text-sm text-muted-foreground">
          How a mid-fire glaze behaves through cooling, and what to change when
          it crawls.
        </p>
      </CardContent>
    </Card>
  );
}

export { LinkedCardWithSave };
