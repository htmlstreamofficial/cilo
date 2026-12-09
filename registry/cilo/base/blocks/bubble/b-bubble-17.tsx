"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const MESSAGE = "The checkout fix is merged and the build is green.";

type CopyResult = "idle" | "copied" | "failed";

function copyToClipboard(text: string) {
  return navigator.clipboard.writeText(text);
}

// The actions show on hover, focus or any touch screen and stay in the DOM;
// Copied fades after a moment, a failed copy stays until the next try.
function BubbleActions({
  copy = copyToClipboard,
}: {
  copy?: (text: string) => Promise<void>;
}) {
  const [copyResult, setCopyResult] = React.useState<CopyResult>("idle");
  const [liked, setLiked] = React.useState(false);
  const [replying, setReplying] = React.useState(false);
  const copied = copyResult === "copied";

  React.useEffect(() => {
    if (copyResult !== "copied") return;
    const timer = setTimeout(() => setCopyResult("idle"), 1500);

    return () => clearTimeout(timer);
  }, [copyResult]);

  async function handleCopy() {
    setCopyResult("idle");
    try {
      await copy(MESSAGE);
      setCopyResult("copied");
    } catch {
      setCopyResult("failed");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="group/row flex items-end gap-1">
        <Bubble variant="muted">
          <span className="sr-only">Dana:</span>
          <BubbleContent>{MESSAGE}</BubbleContent>
          {liked ? (
            <BubbleReactions role="img" aria-label="Reaction: thumbs up">
              <span>👍</span>
            </BubbleReactions>
          ) : null}
        </Bubble>
        <div className="opacity-0 transition-opacity group-focus-within/row:opacity-100 group-hover/row:opacity-100 pointer-coarse:opacity-100">
          <ButtonGroup aria-label="Message actions">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Reply"
              aria-pressed={replying}
              onClick={() => setReplying((value) => !value)}
            >
              <IconPlaceholder
                lucide="ReplyIcon"
                hugeicons="ReplyIcon"
                phosphor="ArrowBendUpLeftIcon"
                tabler="IconArrowBackUp"
                remixicon="RiReplyLine"
              />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Copy message"
              onClick={handleCopy}
            >
              {copied ? (
                <IconPlaceholder
                  lucide="CheckIcon"
                  hugeicons="CheckIcon"
                  phosphor="CheckIcon"
                  tabler="IconCheck"
                  remixicon="RiCheckLine"
                />
              ) : (
                <IconPlaceholder
                  lucide="CopyIcon"
                  hugeicons="Copy01Icon"
                  phosphor="CopyIcon"
                  tabler="IconCopy"
                  remixicon="RiFileCopyLine"
                />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Thumbs up"
              aria-pressed={liked}
              onClick={() => setLiked((value) => !value)}
            >
              <IconPlaceholder
                lucide="SmilePlusIcon"
                hugeicons="SmilePlusIcon"
                phosphor="SmileyIcon"
                tabler="IconMoodPlus"
                remixicon="RiEmotionAddLine"
              />
            </Button>
          </ButtonGroup>
        </div>
      </div>
      <p role="status" className="text-xs text-muted-foreground">
        {[
          copied && "Message copied to clipboard",
          copyResult === "failed" && "Couldn't copy — select the text instead.",
          replying && "Replying to this message",
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
    </div>
  );
}

export { BubbleActions };
