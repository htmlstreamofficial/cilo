"use client";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScrollerScrollable,
} from "@/components/ui/message-scroller";

const messages = Array.from({ length: 12 }, (_, index) => ({
  id: `scrollable-${index + 1}`,
  role: index % 2 === 0 ? "user" : "assistant",
  text:
    index % 2 === 0
      ? `Review scroll checkpoint ${index + 1}.`
      : `Checkpoint ${index + 1} is synced. The footer below reads which directions the transcript can still scroll, and updates as the viewport moves.`,
})) satisfies { id: string; role: "user" | "assistant"; text: string }[];

export function MessageScrollerScrollable() {
  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Scroll Status</CardTitle>
        <CardDescription>
          Where the reader can scroll from the current position.
        </CardDescription>
      </CardHeader>
      <MessageScrollerProvider defaultScrollPosition="start">
        <CardContent className="min-h-0 flex-1">
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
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
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </CardContent>
        <ScrollStatus />
      </MessageScrollerProvider>
    </Card>
  );
}

function ScrollStatus() {
  const { start, end } = useMessageScrollerScrollable();

  return (
    <CardFooter className="justify-center border-t">
      <p className="text-muted-foreground">{getScrollStatus(start, end)}</p>
    </CardFooter>
  );
}

// `start`/`end` say whether there is more content in that direction.
function getScrollStatus(start: boolean, end: boolean) {
  if (start && end) return "You can scroll both ways.";
  if (end) return "You are at the top. You can only scroll down.";
  if (start) return "You are at the bottom. You can only scroll up.";

  return "All messages fit in the viewport.";
}
