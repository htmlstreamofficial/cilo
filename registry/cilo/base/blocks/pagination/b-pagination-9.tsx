"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";

const ITEMS = 118;
const SIZE = 10;
const TOTAL = Math.ceil(ITEMS / SIZE);

function pageWindow(page: number): Array<number | "gap"> {
  const shown = [1, page - 1, page, page + 1, TOTAL]
    .filter((value) => value >= 1 && value <= TOTAL)
    .filter((value, index, all) => all.indexOf(value) === index)
    .sort((a, b) => a - b);
  const items: Array<number | "gap"> = [];
  shown.forEach((value, index) => {
    const before = shown[index - 1];
    if (before !== undefined && value - before === 2) items.push(before + 1);
    if (before !== undefined && value - before > 2) items.push("gap");
    items.push(value);
  });

  return items;
}

function Arrow({
  direction,
  page,
  onPage,
}: {
  direction: "previous" | "next";
  page: number;
  onPage: (page: number) => void;
}) {
  const previous = direction === "previous";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={previous ? "Previous page" : "Next page"}
      disabled={previous ? page === 1 : page === TOTAL}
      onClick={() => onPage(previous ? page - 1 : page + 1)}
    >
      {previous ? (
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          tabler="IconChevronLeft"
          remixicon="RiArrowLeftSLine"
        />
      ) : (
        <IconPlaceholder
          lucide="ChevronRightIcon"
          hugeicons="ArrowRight01Icon"
          phosphor="CaretRightIcon"
          tabler="IconChevronRight"
          remixicon="RiArrowRightSLine"
        />
      )}
    </Button>
  );
}

// The container, not the screen, picks the arrangement, and it switches as a
// whole: numbers when there is room, "Page 6 of 12" when there is not.
function CompactPagination() {
  const [page, setPage] = React.useState(6);
  const from = (page - 1) * SIZE + 1;
  const to = Math.min(ITEMS, page * SIZE);
  const range = `Items ${from}–${to} of ${ITEMS}`;

  return (
    <div className="@container w-full">
      <div className="flex flex-col gap-2 @lg:hidden">
        <Pagination>
          <PaginationContent className="w-full justify-between">
            <PaginationItem>
              <Arrow direction="previous" page={page} onPage={setPage} />
            </PaginationItem>
            <PaginationItem>
              <span className="text-sm tabular-nums">
                Page {page} of {TOTAL}
              </span>
            </PaginationItem>
            <PaginationItem>
              <Arrow direction="next" page={page} onPage={setPage} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <p
          aria-live="polite"
          className="text-center text-sm text-muted-foreground tabular-nums"
        >
          {range}
        </p>
      </div>
      <div className="hidden items-center justify-between gap-4 @lg:flex">
        <p
          aria-live="polite"
          className="text-sm text-muted-foreground tabular-nums"
        >
          {range}
        </p>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <Arrow direction="previous" page={page} onPage={setPage} />
            </PaginationItem>
            {pageWindow(page).map((value, index) =>
              value === "gap" ? (
                <PaginationItem key={`gap-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={value}>
                  <PaginationLink
                    href="#"
                    aria-label={`Page ${value}`}
                    isActive={value === page}
                    onClick={(event) => {
                      event.preventDefault();
                      setPage(value);
                    }}
                  >
                    {value}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <Arrow direction="next" page={page} onPage={setPage} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export { CompactPagination };
