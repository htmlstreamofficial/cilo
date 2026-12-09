import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";

const command =
  "pnpm export --project=level-2-deck --from=2026-10-01 --to=2026-10-12 --format=csv";

// A long link and file name wrap inside the reply; the command scrolls sideways
// in its own focusable region, so the thread itself never scrolls sideways.
function MessageLongContent() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Where is the RFI export?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="ghost">
            <BubbleContent>
              It is at{" "}
              <a
                href="https://files.example.com/exports/2026-10/level-2-deck-rfi-log-final-v3.csv"
                className="font-medium underline underline-offset-4"
              >
                https://files.example.com/exports/2026-10/level-2-deck-rfi-log-final-v3.csv
              </a>{" "}
              as{" "}
              <code className="font-mono">
                level-2-deck-rfi-log-final-v3-reviewed-by-structural.csv
              </code>
              . Rebuild it with:
            </BubbleContent>
          </Bubble>
          <div
            role="region"
            aria-label="Export command"
            tabIndex={0}
            className="overflow-x-auto rounded-md border bg-muted p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <pre className="font-mono text-xs">
              <code>{command}</code>
            </pre>
          </div>
        </MessageContent>
      </Message>
    </div>
  );
}

export { MessageLongContent };
