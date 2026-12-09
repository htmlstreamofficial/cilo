"use client";

import * as React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";

const TOTAL = 50;
const SIZE = 10;
const PAGES = [1, 2, 3, 4, 5];

// In-place paging with no URL per page: without an href each page renders as a
// button that requests its slice, and the status names the slice now shown.
function InPlacePagination() {
  const [page, setPage] = React.useState(1);
  const from = (page - 1) * SIZE + 1;
  const to = Math.min(TOTAL, page * SIZE);

  return (
    <div className="flex flex-col items-center gap-2">
      <Pagination>
        <PaginationContent>
          {PAGES.map((value) => (
            <PaginationItem key={value}>
              <PaginationLink
                aria-label={`Page ${value}`}
                isActive={value === page}
                onClick={() => setPage(value)}
              >
                {value}
              </PaginationLink>
            </PaginationItem>
          ))}
        </PaginationContent>
      </Pagination>
      <p
        aria-live="polite"
        className="text-sm text-muted-foreground tabular-nums"
      >
        Items {from}–{to} of {TOTAL}
      </p>
    </div>
  );
}

export { InPlacePagination };
