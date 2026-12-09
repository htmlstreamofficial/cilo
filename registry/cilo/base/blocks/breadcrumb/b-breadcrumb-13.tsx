"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// A level you can't open stays as plain text, never a link that leads nowhere;
// the trail says so in words, and the note under it says why.
function RestrictedAncestorBreadcrumb() {
  return (
    <div className="flex flex-col gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span>
              Finance<span className="sr-only">, no access</span>
            </span>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Q3 invoice 1042</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <p className="text-xs text-muted-foreground">
        You don&apos;t have access to Finance; this invoice was shared with you.
      </p>
    </div>
  );
}

export { RestrictedAncestorBreadcrumb };
