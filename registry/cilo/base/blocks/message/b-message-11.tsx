import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";

const messages = [
  { id: "m1", text: "Drawings for Level 2 are in the shared folder." },
  { id: "m2", text: "Can everyone confirm before 5 pm?" },
];

// The newest of your messages each person has read; a receipt shows only there.
const lastRead = [
  { name: "Ana", initials: "A", messageId: "m2" },
  { name: "Ben", initials: "B", messageId: "m2" },
  { name: "Lea", initials: "L", messageId: "m2" },
  { name: "Kai", initials: "K", messageId: "m1" },
];

function seenBy(names: string[]) {
  if (names.length === 1) return `Seen by ${names[0]}`;
  if (names.length === 2) return `Seen by ${names[0]} and ${names[1]}`;
  const others = names.length - 2;

  return `Seen by ${names[0]}, ${names[1]} and ${others} ${others === 1 ? "other" : "others"}`;
}

// Read receipts in words beside the readers' faces, never by an icon or color
// alone; moving a receipt changes a footer, never the order of the thread.
function MessageSeenBy() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {messages.map((message) => {
        const readers = lastRead.filter(
          (reader) => reader.messageId === message.id,
        );

        return (
          <Message key={message.id} align="end">
            <MessageContent>
              <Bubble>
                <BubbleContent>{message.text}</BubbleContent>
              </Bubble>
              {readers.length > 0 && (
                <MessageFooter className="gap-2">
                  <AvatarGroup aria-hidden>
                    {readers.slice(0, 3).map((reader) => (
                      <Avatar key={reader.name} size="sm">
                        <AvatarFallback>{reader.initials}</AvatarFallback>
                      </Avatar>
                    ))}
                  </AvatarGroup>
                  <span>{seenBy(readers.map((reader) => reader.name))}</span>
                </MessageFooter>
              )}
            </MessageContent>
          </Message>
        );
      })}
    </div>
  );
}

export { MessageSeenBy };
