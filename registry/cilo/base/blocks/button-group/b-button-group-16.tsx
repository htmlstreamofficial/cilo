"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";

// The count is group text, not a target: joined to Like and read as its
// description, so it never takes a Tab stop of its own.
function ButtonGroupWithLike() {
  const countId = React.useId();

  return (
    <ButtonGroup aria-label="Reactions">
      <Button variant="outline" aria-describedby={countId}>
        <IconPlaceholder
          lucide="HeartIcon"
          hugeicons="FavouriteIcon"
          phosphor="HeartIcon"
          tabler="IconHeart"
          remixicon="RiHeartLine"
          data-icon="inline-start"
        />
        Like
      </Button>
      <ButtonGroupText id={countId}>
        <span className="tabular-nums">1.2K</span>
        <span className="sr-only"> likes</span>
      </ButtonGroupText>
    </ButtonGroup>
  );
}

export { ButtonGroupWithLike };
