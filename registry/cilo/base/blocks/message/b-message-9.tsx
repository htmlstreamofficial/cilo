"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
} from "@/components/ui/message";
import { Spinner } from "@/components/ui/spinner";

const calls = [
  {
    name: "orders.lookup",
    args: 'id: "HS-4412"',
    status: "done",
    duration: "182 ms",
  },
  {
    name: "delivery.proof",
    args: 'id: "HS-4412", photos: true',
    status: "running",
  },
  {
    name: "policy.search",
    args: 'q: "damaged on arrival, no signature", top: 2',
    status: "pending",
  },
] as const;

const statusLabel = { done: "Done", running: "Running", pending: "Pending" };

// Each tool call is a row whose avatar slot shows its status (the sr-only label
// says it, so the Spinner stays silent); the duration appears once it is done.
function MessageToolCalls() {
  return (
    <MessageGroup className="w-full max-w-md">
      {calls.map((call) => (
        <Message key={call.name}>
          <MessageAvatar className="size-8 self-start">
            {call.status === "done" ? (
              <IconPlaceholder
                lucide="CircleCheckIcon"
                tabler="IconCircleCheck"
                hugeicons="CheckmarkCircle02Icon"
                phosphor="CheckCircleIcon"
                remixicon="RiCheckboxCircleLine"
              />
            ) : call.status === "running" ? (
              <Spinner aria-hidden />
            ) : (
              <IconPlaceholder
                lucide="CircleDashedIcon"
                tabler="IconCircleDashed"
                hugeicons="DashedLineCircleIcon"
                phosphor="CircleDashedIcon"
                remixicon="RiCheckboxBlankCircleLine"
              />
            )}
          </MessageAvatar>
          <MessageContent>
            <div className="flex min-h-8 flex-wrap items-center gap-x-2">
              <span className="sr-only">{statusLabel[call.status]}: </span>
              <code className="shrink-0 font-mono">{call.name}</code>
              <code className="min-w-0 font-mono break-words text-muted-foreground">
                {call.args}
              </code>
              {"duration" in call && (
                <span className="ms-auto shrink-0 text-muted-foreground tabular-nums">
                  {call.duration}
                </span>
              )}
            </div>
          </MessageContent>
        </Message>
      ))}
    </MessageGroup>
  );
}

export { MessageToolCalls };
