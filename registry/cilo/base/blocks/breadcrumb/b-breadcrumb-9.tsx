"use client";

import * as React from "react";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ROOT = "Lattice Outfitters";
const DISTANT = ["Fulfilment", "Northbridge depot"];
const PARENT = "Returns";

// In a narrow header the middle levels fold into a menu; root, parent and page
// keep their names, and a folded link that had focus hands it to the menu.
function ShrinkingBreadcrumb() {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const active = document.activeElement;
      if (!active || !frame.contains(active)) return;
      if (active.getClientRects().length === 0) triggerRef.current?.focus();
    });
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="@container w-full max-w-md min-w-24 resize-x overflow-hidden rounded-lg border p-3"
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">{ROOT}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {DISTANT.map((crumb) => (
            <React.Fragment key={crumb}>
              <BreadcrumbItem className="hidden @sm:inline-flex">
                <BreadcrumbLink href="#">{crumb}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden @sm:flex" />
            </React.Fragment>
          ))}
          <BreadcrumbItem className="@sm:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                ref={triggerRef}
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <BreadcrumbEllipsis />
                <span className="sr-only">
                  Show {DISTANT.length} hidden ancestors
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  {DISTANT.map((crumb) => (
                    <DropdownMenuItem key={crumb} render={<a href="#" />}>
                      {crumb}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="@sm:hidden" />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">{PARENT}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Refund requests</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}

export { ShrinkingBreadcrumb };
