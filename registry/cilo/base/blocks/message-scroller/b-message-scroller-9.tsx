"use client";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/components/ui/message-scroller";

const messages = [
  { id: "jump-1", role: "user", text: "How do I rotate an API key?" },
  {
    id: "jump-2",
    role: "assistant",
    text: "Create a second key in Settings → API, deploy it everywhere the old key is used, then revoke the old one. Both keys work until you revoke, so there is no downtime.",
  },
  { id: "jump-3", role: "user", text: "Can I limit a key to read-only?" },
  {
    id: "jump-4",
    role: "assistant",
    text: "Yes. When you create a key, choose the Read scope. A read-only key can list and fetch records but any write returns 403, which makes it safe for dashboards and exports.",
  },
  { id: "jump-5", role: "user", text: "What happens when a key leaks?" },
  {
    id: "jump-6",
    role: "assistant",
    text: "Revoke it at once from the same page; revocation takes effect within a minute. Then check the audit log for requests from unfamiliar addresses during the window the key was exposed.",
  },
  { id: "jump-7", role: "user", text: "Where is the audit log?" },
  {
    id: "jump-8",
    role: "assistant",
    text: "Under Settings → Security → Audit log. Filter by key to see every request it made, with the address, the endpoint and the response code.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];

export function MessageScrollerCommands() {
  return (
    <MessageScrollerProvider>
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Commands</CardTitle>
          <CardDescription>Drive the transcript from outside.</CardDescription>
          <CardAction>
            <JumpMenu />
          </CardAction>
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
      </Card>
    </MessageScrollerProvider>
  );
}

function JumpMenu() {
  const { scrollToMessage } = useMessageScroller();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>
        Jump to…
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Questions</DropdownMenuLabel>
          {messages
            .filter((message) => message.role === "user")
            .map((message) => (
              <DropdownMenuItem
                key={message.id}
                onClick={() =>
                  scrollToMessage(message.id, {
                    align: "start",
                    behavior: "smooth",
                  })
                }
              >
                <span className="truncate">{message.text}</span>
              </DropdownMenuItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
