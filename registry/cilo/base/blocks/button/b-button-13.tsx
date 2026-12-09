"use client";

import { buttonVariants } from "@/components/ui/button";

// Navigation keeps Link's behavior under a button surface: a plain <a href>
// styled by buttonVariants, so it is announced as a link and history works.
function LinkButton({ href = "/docs" }: { href?: string }) {
  return (
    <a href={href} className={buttonVariants({ variant: "outline" })}>
      Back to docs
    </a>
  );
}

export { LinkButton };
