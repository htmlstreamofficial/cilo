import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

const runs = [
  {
    sender: "Ana Ruiz",
    initials: "AR",
    align: "start",
    messages: [
      { id: "m1", time: "09:41", text: "Pour moved to Thursday." },
      {
        id: "m2",
        time: "09:42",
        text: "Rain is forecast from 2 pm Wednesday.",
      },
    ],
  },
  {
    sender: "Ben Okafor",
    initials: "BO",
    align: "start",
    messages: [
      { id: "m3", time: "09:43", text: "The crane is booked for Friday too." },
      { id: "m4", time: "09:43", text: "I'll move it to Thursday morning." },
    ],
  },
  {
    sender: "You",
    initials: "ME",
    align: "end",
    messages: [{ id: "m5", time: "09:44", text: "Thanks, both." }],
  },
] as const;

// One MessageGroup per run from one sender: the name and time head the run, the
// face closes it, and every other row names its sender and time in hidden text.
function MessageGroupChatSenders() {
  return (
    <section
      aria-label="Site team chat"
      className="flex w-full max-w-sm flex-col gap-4"
    >
      {runs.map((run) => (
        <MessageGroup key={run.messages[0].id}>
          {run.messages.map((message, index) => {
            const first = index === 0 && run.align === "start";
            const last = index === run.messages.length - 1;

            return (
              <Message key={message.id} align={run.align}>
                <MessageAvatar>
                  {last && (
                    <Avatar aria-hidden>
                      <AvatarFallback>{run.initials}</AvatarFallback>
                    </Avatar>
                  )}
                </MessageAvatar>
                <MessageContent>
                  {first ? (
                    <MessageHeader>
                      <span className="flex items-center gap-1">
                        <bdi className="text-foreground">{run.sender}</bdi>
                        <span aria-hidden>·</span>
                        <time dateTime={`2026-10-12T${message.time}`}>
                          {message.time}
                        </time>
                      </span>
                    </MessageHeader>
                  ) : (
                    <span className="sr-only">
                      <bdi>{run.sender}</bdi>,{" "}
                      <time dateTime={`2026-10-12T${message.time}`}>
                        {message.time}
                      </time>
                      :
                    </span>
                  )}
                  <Bubble variant={run.align === "end" ? "default" : "muted"}>
                    <BubbleContent>{message.text}</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            );
          })}
        </MessageGroup>
      ))}
    </section>
  );
}

export { MessageGroupChatSenders };
