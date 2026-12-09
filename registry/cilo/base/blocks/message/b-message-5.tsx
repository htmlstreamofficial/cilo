"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";

function MessageActionsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Message>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>
              The install failure is coming from the workspace package.
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <Button variant="ghost" size="icon" aria-label="Copy" title="Copy">
              <IconPlaceholder
                lucide="CopyIcon"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                tabler="IconCopy"
                remixicon="RiFileCopyLine"
              />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Like" title="Like">
              <IconPlaceholder
                lucide="ThumbsUpIcon"
                hugeicons="ThumbsUpIcon"
                phosphor="ThumbsUpIcon"
                tabler="IconThumbUp"
                remixicon="RiThumbUpLine"
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Dislike"
              title="Dislike"
            >
              <IconPlaceholder
                lucide="ThumbsDownIcon"
                hugeicons="ThumbsDownIcon"
                phosphor="ThumbsDownIcon"
                tabler="IconThumbDown"
                remixicon="RiThumbDownLine"
              />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Okay drop me a link. Taking a look...</BubbleContent>
          </Bubble>
          <MessageFooter className="gap-2">
            <span className="font-normal text-destructive">Failed to send</span>
            <Button
              variant="ghost"
              size="icon-xs"
              title="Retry"
              aria-label="Retry"
            >
              <IconPlaceholder
                lucide="RefreshCcwIcon"
                hugeicons="RefreshIcon"
                phosphor="ArrowCounterClockwiseIcon"
                tabler="IconRefresh"
                remixicon="RiRefreshLine"
              />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>
  );
}

export { MessageActionsDemo };
