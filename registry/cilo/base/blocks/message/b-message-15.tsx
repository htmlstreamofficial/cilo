"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
} from "@/components/ui/message";

type Result =
  | { kind: "record"; facts: { label: string; value: string }[] }
  | { kind: "passages"; passages: { source: string; text: string }[] };

const calls: {
  name: string;
  args: string;
  duration: string;
  result: Result;
}[] = [
  {
    name: "orders.lookup",
    args: 'order: "HS-4412-HB"',
    duration: "0.4 s",
    result: {
      kind: "record",
      facts: [
        { label: "Item", value: "Harbor mug, set of 2" },
        { label: "Paid", value: "$25.98" },
        { label: "Delivered", value: "Oct 9, left at the door" },
      ],
    },
  },
  {
    name: "policy.search",
    args: 'q: "damaged on arrival", top: 2',
    duration: "0.9 s",
    result: {
      kind: "passages",
      passages: [
        {
          source: "Returns policy §3",
          text: "Items damaged in transit are replaced or refunded without a return.",
        },
        {
          source: "Agent limits",
          text: "The agent settles refunds up to $20 on its own.",
        },
      ],
    },
  },
];

// A call is shown with what came back, not folded away: a record reads as facts,
// passages are numbered so the answer that follows can cite them as [1], [2].
function ToolCallWithResult() {
  return (
    <MessageGroup className="w-full max-w-md">
      {calls.map((call) => (
        <Message key={call.name}>
          <MessageAvatar className="size-8 self-start">
            <IconPlaceholder
              lucide="CircleCheckIcon"
              tabler="IconCircleCheck"
              hugeicons="CheckmarkCircle02Icon"
              phosphor="CheckCircleIcon"
              remixicon="RiCheckboxCircleLine"
            />
          </MessageAvatar>
          <MessageContent>
            <div className="flex min-h-8 flex-wrap items-center gap-x-2">
              <span className="sr-only">Done: </span>
              <code className="shrink-0 font-mono">{call.name}</code>
              <code className="min-w-0 font-mono break-words text-muted-foreground">
                {call.args}
              </code>
              <span className="ms-auto shrink-0 text-muted-foreground tabular-nums">
                {call.duration}
              </span>
            </div>
            {call.result.kind === "record" ? (
              <dl className="mt-2 flex flex-col gap-1 rounded-lg border p-3 text-sm">
                {call.result.facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3">
                    <dt className="flex-1 text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <ol className="mt-2 flex flex-col gap-2 rounded-lg border p-3 text-sm">
                {call.result.passages.map((passage, index) => (
                  <li key={passage.source}>
                    <span className="font-medium">
                      [{index + 1}] {passage.source}
                    </span>{" "}
                    <span className="text-muted-foreground">
                      {passage.text}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </MessageContent>
        </Message>
      ))}
    </MessageGroup>
  );
}

export { ToolCallWithResult };
