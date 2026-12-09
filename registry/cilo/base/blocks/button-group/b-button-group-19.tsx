"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";

const TOTAL = 1_284;
const SIZE = 25;

// The group says which rows are showing and turns the page; at either end the
// arrow is disabled rather than wrapping.
function RangePager() {
  const [page, setPage] = React.useState(0);
  const pages = Math.ceil(TOTAL / SIZE);
  const first = page * SIZE + 1;
  const last = Math.min(TOTAL, (page + 1) * SIZE);

  return (
    <ButtonGroup aria-label="Pages">
      <ButtonGroupText aria-live="polite">
        <span className="tabular-nums">
          {first}–{last} of {TOTAL.toLocaleString("en-US")} orders
        </span>
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon"
        aria-label="Previous page"
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
      >
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          tabler="IconChevronLeft"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          remixicon="RiArrowLeftSLine"
        />
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label="Next page"
        disabled={page >= pages - 1}
        onClick={() => setPage(page + 1)}
      >
        <IconPlaceholder
          lucide="ChevronRightIcon"
          tabler="IconChevronRight"
          hugeicons="ArrowRight01Icon"
          phosphor="CaretRightIcon"
          remixicon="RiArrowRightSLine"
        />
      </Button>
    </ButtonGroup>
  );
}

export { RangePager };
