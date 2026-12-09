"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

const ANCESTORS = ["Northwind Traders Holdings", "Infrastructure Program 2026"];

// Long ancestors are cut only visually, so their names stay whole for screen
// readers; Show full path lifts the cut for keyboard and touch, not just hover.
function FullPathBreadcrumb() {
  const [full, setFull] = React.useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          {ANCESTORS.map((name) => (
            <React.Fragment key={name}>
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbLink href="#">
                  <span className={cn(!full && "block max-w-28 truncate")}>
                    {name}
                  </span>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </React.Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>Budget</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Button
        variant="outline"
        size="xs"
        aria-pressed={full}
        onClick={() => setFull((value) => !value)}
      >
        Show full path
      </Button>
    </div>
  );
}

export { FullPathBreadcrumb };
