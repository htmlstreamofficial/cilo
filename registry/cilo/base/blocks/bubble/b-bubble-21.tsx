import { Bubble, BubbleContent } from "@/components/ui/bubble";

const THREAD = [
  {
    id: "m1",
    from: "Ana",
    mine: false,
    text: "The handover is moved to Thursday.",
    edited: "14:05",
  },
  { id: "m2", from: "Ana", mine: false, deleted: true },
  { id: "m3", from: "You", mine: true, text: "Thanks, noted." },
];

// An edit is marked with its time; a deletion keeps the message's place as a
// placeholder, so the replies around it still read in order.
function EditedDeletedBubble() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-sm">
      {THREAD.map((message) => (
        <Bubble
          key={message.id}
          variant={
            message.deleted ? "outline" : message.mine ? "default" : "muted"
          }
          align={message.mine ? "end" : "start"}
        >
          <BubbleContent>
            <span className="sr-only">{message.from}: </span>
            {message.deleted ? (
              <span className="text-muted-foreground italic">
                Message deleted
              </span>
            ) : (
              message.text
            )}
          </BubbleContent>
          {message.edited && (
            <span className="text-xs text-muted-foreground">
              Edited {message.edited}
            </span>
          )}
        </Bubble>
      ))}
    </div>
  );
}

export { EditedDeletedBubble };
