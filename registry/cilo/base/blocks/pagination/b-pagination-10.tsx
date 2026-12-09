"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";

const RESULTS = [
  "Quarterly report draft",
  "Report template",
  "Board report, Q3",
  "Expense report, March",
  "Annual report 2025",
  "Report sharing settings",
  "Weekly status report",
  "Incident report #112",
  "Report export guide",
  "Sales report, EMEA",
  "Report archive",
  "Audit report checklist",
];
const SIZE = 3;
const PAGES = [1, 2, 3, 4];

// Both pagers read one page state, so they can never disagree; leaving from
// the bottom one sends focus to the heading, where the new page starts.
function MirroredPagination() {
  const [page, setPage] = React.useState(3);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const toHeading = React.useRef(false);
  const shown = RESULTS.slice((page - 1) * SIZE, page * SIZE);

  React.useEffect(() => {
    if (!toHeading.current) return;
    toHeading.current = false;
    heading.current?.focus();
  }, [page]);

  const pager = (bottom: boolean) => (
    <Pagination
      aria-label="Search results pages"
      className={cn(bottom ? "mx-0 justify-end" : "mx-0 w-auto")}
    >
      <PaginationContent>
        {PAGES.map((value) => (
          <PaginationItem key={value}>
            <PaginationLink
              href="#"
              aria-label={`Page ${value}`}
              isActive={value === page}
              onClick={(event) => {
                event.preventDefault();
                toHeading.current = bottom;
                setPage(value);
              }}
            >
              {value}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );

  return (
    <section className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          ref={heading}
          tabIndex={-1}
          className="text-sm font-medium outline-none"
        >
          Search results, page {page}
        </h3>
        {pager(false)}
      </div>
      <ul className="flex flex-col text-sm">
        {shown.map((result) => (
          <li key={result} className="border-b py-2">
            {result}
          </li>
        ))}
      </ul>
      {pager(true)}
    </section>
  );
}

export { MirroredPagination };
