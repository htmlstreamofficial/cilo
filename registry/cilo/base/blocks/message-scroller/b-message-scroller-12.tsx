"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

type Step =
  | { id: string; kind: "tool"; name: string; detail: string }
  | { id: string; kind: "text"; text: string };

type Phase = "running" | "done" | "stopped" | "idle";

const PROMPT = "The enamel mug turned up cracked. Work out what we owe her.";

const STEPS: Step[] = [
  {
    id: "step-1",
    kind: "tool",
    name: "orders.lookup",
    detail: "HS-4412 · 3 items",
  },
  {
    id: "step-2",
    kind: "text",
    text: "The order has the mug at $24.00 plus $1.98 tax, paid with Apple Pay.",
  },
  {
    id: "step-3",
    kind: "tool",
    name: "photos.inspect",
    detail: "1 image · crack along the rim",
  },
  {
    id: "step-4",
    kind: "tool",
    name: "policy.returns",
    detail: "damaged on arrival",
  },
  {
    id: "step-5",
    kind: "text",
    text: "Damage on arrival is refunded in full without a return, so nothing needs to be shipped back.",
  },
  {
    id: "step-6",
    kind: "tool",
    name: "refunds.draft",
    detail: "$25.98 to Apple Pay",
  },
  {
    id: "step-7",
    kind: "text",
    text: "Drafted a refund of $25.98 to the original Apple Pay payment. It is held for your approval before anything is sent.",
  },
];

// Every label the run button takes; stacked in one grid cell, the widest sets
// its width, so the header never reflows as the label changes.
const LABELS = ["Start run", "Stop", "Resume", "Run again"];

const LABEL: Record<Phase, string> = {
  running: "Stop",
  done: "Run again",
  stopped: "Resume",
  idle: "Start run",
};

function phaseOf(running: boolean, shown: number): Phase {
  if (running) return "running";
  if (shown === STEPS.length) return "done";
  if (shown > 0) return "stopped";

  return "idle";
}

function statusOf(phase: Phase, shown: number) {
  if (phase === "running") return `Step ${shown + 1} of 7`;
  if (phase === "done") return "Finished in 7 steps";
  if (phase === "stopped") return `Stopped · ${shown} of 7`;

  return "Not started";
}

// An agent run, not a two-sided chat: the ask is the one anchored turn and
// the steps follow as plain numbered rows, the scroller tracking the newest.
function MessageScrollerAgentRun() {
  const [shown, setShown] = React.useState(0);
  const [running, setRunning] = React.useState(false);
  // A new run remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined);

  React.useEffect(() => () => clearInterval(timer.current), []);

  function stop() {
    clearInterval(timer.current);
    setRunning(false);
  }

  function start() {
    const from = shown === STEPS.length ? 0 : shown;
    if (from === 0) setSession((value) => value + 1);
    setShown(from);
    setRunning(true);
    let count = from;
    timer.current = setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= STEPS.length) stop();
    }, 700);
  }

  const phase = phaseOf(running, shown);
  const label = LABEL[phase];

  return (
    <Card className="h-120 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Refund review</CardTitle>
        <CardDescription>{statusOf(phase, shown)}</CardDescription>
        <CardAction>
          <Button variant="outline" onClick={running ? stop : start}>
            <span className="grid">
              {LABELS.map((text) => (
                <span
                  key={text}
                  aria-hidden={text !== label || undefined}
                  className={cn(
                    "col-start-1 row-start-1",
                    text !== label && "invisible",
                  )}
                >
                  {text}
                </span>
              ))}
            </span>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="min-h-0 flex-1">
        <MessageScrollerProvider autoScroll>
          <MessageScroller key={session}>
            <MessageScrollerViewport aria-label="Run transcript">
              <MessageScrollerContent aria-busy={running}>
                <MessageScrollerItem messageId="prompt" scrollAnchor>
                  <Message>
                    <MessageContent>
                      <MessageHeader>You · 9:06 AM</MessageHeader>
                      <p>{PROMPT}</p>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
                {STEPS.slice(0, shown).map((step, index) => (
                  <MessageScrollerItem key={step.id} messageId={step.id}>
                    <div className="flex gap-3 text-sm">
                      <span className="font-mono text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {step.kind === "tool" ? (
                        <span className="flex min-w-0 flex-col">
                          <span className="font-mono">{step.name}</span>
                          <span className="text-muted-foreground">
                            {step.detail}
                          </span>
                        </span>
                      ) : (
                        <span>{step.text}</span>
                      )}
                    </div>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
    </Card>
  );
}

export { MessageScrollerAgentRun };
