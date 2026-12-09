"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

const TOTAL = 62;
const SIZE = 25;
const LAST = Math.ceil(TOTAL / SIZE) - 1;

// A figure space is one tabular digit wide, so the range never changes width
// and the arrows beside it stay put from page to page.
function pad(n: number) {
  return String(n).padStart(String(TOTAL).length, "\u2007");
}

// Reaching the end switches the arrow that was just pressed off; rather than
// leave focus on a dead control, it moves to the other arrow, which still works.
function FocusHandoffPagination() {
  const [page, setPage] = React.useState(0);
  const previous = React.useRef<HTMLButtonElement>(null);
  const next = React.useRef<HTMLButtonElement>(null);
  const from = page * SIZE + 1;
  const to = Math.min(TOTAL, from + SIZE - 1);

  const go = (target: number) => {
    if (target < 0 || target > LAST) return;
    setPage(target);
    if (target === LAST) previous.current?.focus();
    if (target === 0) next.current?.focus();
  };

  return (
    <div className="flex items-center gap-4">
      <p
        aria-live="polite"
        className="text-sm text-muted-foreground tabular-nums"
      >
        {pad(from)}–{pad(to)} of {TOTAL} customers
      </p>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <Button
              ref={previous}
              variant="ghost"
              size="icon"
              aria-label="Previous page"
              disabled={page === 0}
              onClick={() => go(page - 1)}
            >
              <IconPlaceholder
                lucide="ChevronLeftIcon"
                hugeicons="ArrowLeft01Icon"
                phosphor="CaretLeftIcon"
                tabler="IconChevronLeft"
                remixicon="RiArrowLeftSLine"
              />
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button
              ref={next}
              variant="ghost"
              size="icon"
              aria-label="Next page"
              disabled={page === LAST}
              onClick={() => go(page + 1)}
            >
              <IconPlaceholder
                lucide="ChevronRightIcon"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                tabler="IconChevronRight"
                remixicon="RiArrowRightSLine"
              />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}

export { FocusHandoffPagination };
