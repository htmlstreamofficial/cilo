import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { cn } from "@/lib/utils";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { WorkingArc } from "@/components/ui/cilo/working-arc/working-arc";

// Each token as the disc's ground, its foreground for the letter and the arc's ink.
const TOKENS = [
  {
    name: "warning",
    disc: "bg-warning text-warning-foreground",
    arc: <WorkingArc className="text-warning" />,
  },
  {
    name: "info",
    disc: "bg-info text-info-foreground",
    arc: <WorkingArc className="text-info" />,
  },
  {
    name: "success",
    disc: "bg-success text-success-foreground",
    arc: <WorkingArc className="text-success" />,
  },
  {
    name: "primary",
    disc: "bg-primary text-primary-foreground",
    arc: <WorkingArc className="text-primary" />,
  },
];

type Token = (typeof TOKENS)[number];

const PRIMARY = TOKENS[3]!;

// An assistant's mark: a positioned disc, the arc laid round it while it works.
function Mark({
  token,
  size,
  working = true,
}: {
  token: Token;
  size: "size-6" | "size-7";
  working?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full text-xs font-medium",
        size,
        token.disc,
      )}
    >
      A{working && token.arc}
    </span>
  );
}

function Marks() {
  return (
    <div className="flex flex-col gap-6">
      {(["size-6", "size-7"] as const).map((size) => (
        <div key={size} className="flex items-center gap-6">
          <span className="w-12 text-sm text-muted-foreground">
            {size === "size-6" ? "24px" : "28px"}
          </span>
          {TOKENS.map((token) => (
            <Mark key={token.name} token={token} size={size} />
          ))}
        </div>
      ))}
    </div>
  );
}

// working off removes the arc; the mark stays where it was.
function Toggle() {
  const [working, setWorking] = React.useState(true);

  return (
    <div className="flex items-center gap-4">
      <Mark token={PRIMARY} size="size-7" working={working} />
      <span className="flex-1 text-sm">{working ? "Working" : "Idle"}</span>
      <Button variant="outline" onClick={() => setWorking(!working)}>
        {working ? "Stop" : "Start"}
      </Button>
    </div>
  );
}

const THREAD = [
  { id: "q1", role: "user", text: "Which tasks are due today?" },
  {
    id: "a1",
    role: "assistant",
    text: "Two: the invoice run and the client call.",
  },
  { id: "q2", role: "user", text: "Can you move the client call to Friday?" },
] as const;

// A short thread: the scroller clips each item at its box, so the working item is 4px larger all round
// than the others (its content back in place by p-1), and the gutter sits inside the scroller.
function InAThread() {
  return (
    <div className="h-72 w-full max-w-sm rounded-xl border">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {THREAD.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  className="mx-4 mt-4"
                >
                  <Message align={message.role === "user" ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        variant={message.role === "user" ? "muted" : "ghost"}
                      >
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
              <MessageScrollerItem messageId="working" className="mx-3 my-3">
                <div
                  role="status"
                  className="flex items-center gap-2 p-1 text-sm text-muted-foreground"
                >
                  <Mark token={PRIMARY} size="size-6" />
                  Looking through the rota
                </div>
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Working Arc/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Marks /> };

export const ToggleStory: Story = {
  name: "Working and idle",
  render: () => <Toggle />,
};

export const ThreadStory: Story = {
  name: "In a thread",
  render: () => <InAThread />,
};
