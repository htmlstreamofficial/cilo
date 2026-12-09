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

const HIDDEN = ["Kitchen", "Drinkware"];

// The ellipsis is an ordinary disclosure, not a menu: it turns into the hidden
// levels as plain links, in place and in order, and focus moves to the first.
function RevealInPlaceBreadcrumb() {
  const [open, setOpen] = React.useState(false);
  const firstRef = React.useRef<HTMLAnchorElement>(null);
  const opened = React.useRef(false);

  React.useEffect(() => {
    if (open && !opened.current) {
      opened.current = true;
      firstRef.current?.focus();
    }
  }, [open]);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {open ? (
          HIDDEN.map((level, index) => (
            <React.Fragment key={level}>
              <BreadcrumbItem>
                <BreadcrumbLink
                  ref={index === 0 ? firstRef : undefined}
                  href="#"
                >
                  {level}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </React.Fragment>
          ))
        ) : (
          <>
            <BreadcrumbItem>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-expanded={false}
                aria-label={`Show ${HIDDEN.length} hidden levels`}
                onClick={() => setOpen(true)}
              >
                <BreadcrumbEllipsis />
              </Button>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Mugs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Enamel mug</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export { RevealInPlaceBreadcrumb };
