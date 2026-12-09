"use client";

import * as React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const TOTAL = 12;

// Both ends and the current page's neighbours; a gap of one page shows that
// page, and only a gap of two or more becomes an ellipsis.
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

// Previous and Next are left out at the ends rather than linking to the page
// on screen; when the one just used goes, focus moves to the current page.
function WindowedPagination() {
  const [page, setPage] = React.useState(6);
  const nav = React.useRef<HTMLElement>(null);
  const moved = React.useRef(false);

  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    if (nav.current?.contains(document.activeElement)) return;
    nav.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
  }, [page]);

  // The links keep shadcn's "#" placeholder; a real app gives each its address.
  const go = (target: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    moved.current = true;
    setPage(target);
  };

  return (
    <Pagination ref={nav}>
      <PaginationContent>
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious href="#" onClick={go(page - 1)} />
          </PaginationItem>
        )}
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
                onClick={go(value)}
              >
                {value}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        {page < TOTAL && (
          <PaginationItem>
            <PaginationNext href="#" onClick={go(page + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}

export { WindowedPagination };
