"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";

// A shared link is one bubble that is the link: the whole surface is the
// anchor, so the title, summary and domain are all inside its hit area.
function LinkBubble() {
  return (
    <div className="flex flex-col gap-4">
      <Bubble align="end">
        <span className="sr-only">You:</span>
        <BubbleContent>Here&apos;s the PR for the checkout fix.</BubbleContent>
      </Bubble>
      <Bubble variant="outline" align="end">
        <span className="sr-only">You:</span>
        <BubbleContent
          render={
            <a
              href="https://github.com/acme/storefront/pull/42"
              target="_blank"
              rel="noreferrer"
            />
          }
        >
          <span className="flex flex-col gap-1">
            <span className="font-medium">
              Checkout: retry a declined card once
            </span>
            <span className="text-muted-foreground">
              Keeps the cart, retries the payment and explains a second decline.
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              github.com
              <span className="sr-only"> (opens in a new tab)</span>
              <IconPlaceholder
                lucide="ArrowUpRightIcon"
                hugeicons="ArrowUpRight01Icon"
                phosphor="ArrowUpRightIcon"
                tabler="IconArrowUpRight"
                remixicon="RiArrowRightUpLine"
                className="size-3"
                aria-hidden="true"
              />
            </span>
          </span>
        </BubbleContent>
      </Bubble>
    </div>
  );
}

export { LinkBubble };
