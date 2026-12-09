"use client";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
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
  useMessageScroller,
  useMessageScrollerVisibility,
} from "@/components/ui/message-scroller";

const messages = [
  { id: "turn-1", role: "user", text: "Plan" },
  {
    id: "turn-2",
    role: "assistant",
    text: "Week one covers the data model and the import. Week two builds the editor, and week three is reserved for review, fixes and the migration of existing projects. Each week ends with a demo to the design team.",
  },
  { id: "turn-3", role: "user", text: "Risks" },
  {
    id: "turn-4",
    role: "assistant",
    text: "The import is the biggest risk: older projects use a format nobody has documented. A spike on day one decides whether we convert them or keep a read-only viewer for the old format.",
  },
  { id: "turn-5", role: "user", text: "Staffing" },
  {
    id: "turn-6",
    role: "assistant",
    text: "Two engineers full time and a designer for half of week two. Support joins the demo at the end of week three to prepare the help articles before launch.",
  },
  { id: "turn-7", role: "user", text: "Launch" },
  {
    id: "turn-8",
    role: "assistant",
    text: "Launch goes to ten percent of workspaces first, then everyone a week later if the error rate and support volume stay flat. The old editor stays available behind a setting for one month.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];

export function MessageScrollerVisibility() {
  return (
    <MessageScrollerProvider scrollMargin={12}>
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Transcript Outline</CardTitle>
          <CardDescription>Track the current anchored turn.</CardDescription>
        </CardHeader>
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
        <CardFooter className="border-t">
          <TranscriptOutline />
        </CardFooter>
      </Card>
    </MessageScrollerProvider>
  );
}

function TranscriptOutline() {
  const { scrollToMessage } = useMessageScroller();
  const { currentAnchorId } = useMessageScrollerVisibility();

  return (
    <nav aria-label="Transcript outline" className="flex w-full gap-1">
      {messages
        .filter((message) => message.role === "user")
        .map((message) => (
          <Button
            key={message.id}
            size="sm"
            className="flex-1"
            variant={message.id === currentAnchorId ? "secondary" : "ghost"}
            aria-current={
              message.id === currentAnchorId ? "location" : undefined
            }
            onClick={() =>
              scrollToMessage(message.id, {
                align: "start",
                behavior: "smooth",
              })
            }
          >
            {message.text}
          </Button>
        ))}
    </nav>
  );
}
