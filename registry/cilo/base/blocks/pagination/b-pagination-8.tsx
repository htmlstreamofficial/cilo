"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

const TOTAL = 12;

// A typed page past the end stays in the field with an error and the page
// on screen does not change; nothing is silently swapped for another page.
function PageJumpPagination() {
  const id = React.useId();
  const [page, setPage] = React.useState(4);
  const [draft, setDraft] = React.useState("4");
  const [error, setError] = React.useState<string | null>(null);

  const show = (target: number) => {
    setPage(target);
    setDraft(String(target));
    setError(null);
  };

  const jump = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = Number(draft);
    if (Number.isInteger(target) && target >= 1 && target <= TOTAL) {
      show(target);
      return;
    }

    setError(`There are ${TOTAL} pages. Still on page ${page}.`);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => show(page - 1)}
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
            <form onSubmit={jump} className="mx-2">
              <Field
                orientation="horizontal"
                data-invalid={error ? true : undefined}
                className="w-fit"
              >
                <FieldLabel htmlFor={`${id}-page`}>Page</FieldLabel>
                <Input
                  id={`${id}-page`}
                  inputMode="numeric"
                  autoComplete="off"
                  value={draft}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  className="w-14 text-center"
                  onChange={(event) => setDraft(event.target.value)}
                />
                <span className="text-sm text-nowrap">of {TOTAL}</span>
                <Button type="submit" variant="outline" size="sm">
                  Go
                </Button>
              </Field>
            </form>
          </PaginationItem>
          <PaginationItem>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Next page"
              disabled={page === TOTAL}
              onClick={() => show(page + 1)}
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
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

export { PageJumpPagination };
