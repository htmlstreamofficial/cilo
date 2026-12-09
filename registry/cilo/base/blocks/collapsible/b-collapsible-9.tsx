"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// The whole heading toggles the section; Edit beside it is its own action and
// never toggles, and the body's text stays selectable without folding anything.
function HeadingToolCollapsible() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm">
      <div className="rounded-lg border">
        <div className="flex items-center gap-1 p-1">
          <h3 className="min-w-0 flex-1">
            <CollapsibleTrigger
              render={
                <Button variant="ghost" className="w-full justify-start" />
              }
            >
              Shipping address
              <IconPlaceholder
                lucide="ChevronDownIcon"
                hugeicons="ArrowDown01Icon"
                phosphor="CaretDownIcon"
                tabler="IconChevronDown"
                remixicon="RiArrowDownSLine"
                className="ms-auto transition-transform group-data-panel-open/button:rotate-180"
              />
            </CollapsibleTrigger>
          </h3>
          <a
            href="#shipping-address"
            aria-label="Edit shipping address"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Edit
          </a>
        </div>
        <CollapsibleContent>
          <address className="flex flex-col px-3.5 pb-3 text-sm not-italic">
            <span>Kim Tran</span>
            <span className="text-muted-foreground">
              100 Market St, Suite 300
            </span>
            <span className="text-muted-foreground">
              San Francisco, CA 94105
            </span>
          </address>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export { HeadingToolCollapsible };
