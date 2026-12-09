import { Bubble, BubbleContent } from "@/components/ui/bubble";

type Tone = "note" | "budget" | "failure";

const VARIANT = {
  note: "muted",
  budget: "tinted",
  failure: "destructive",
} as const;

const THREAD: (
  { from: "me" | "agent"; text: string } | { tone: Tone; text: string }
)[] = [
  { from: "me", text: "Can we hold Thursday's pour if it rains?" },
  { tone: "note", text: "Read 3 daily logs and the concrete spec, Sep 12–14." },
  {
    tone: "failure",
    text: "The RFI log did not load, so open RFIs are left out.",
  },
  {
    from: "agent",
    text: "Yes. The spec allows a hold when rain is forecast within four hours of placement; the pump can move to Friday.",
  },
  {
    tone: "budget",
    text: "This answer used 4% of September's assistant budget.",
  },
];

// A notice is not a turn: it spans the thread as a note, not a message, and
// its variant carries the tone — a plain note, the budget, a failure.
function NoticeBubbles() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {THREAD.map((entry) =>
        "tone" in entry ? (
          <Bubble
            key={entry.text}
            role="note"
            variant={VARIANT[entry.tone]}
            className="w-full max-w-full"
          >
            <BubbleContent render={<p />} className="w-full">
              {entry.text}
            </BubbleContent>
          </Bubble>
        ) : (
          <Bubble
            key={entry.text}
            variant={entry.from === "me" ? "default" : "ghost"}
            align={entry.from === "me" ? "end" : "start"}
          >
            <span className="sr-only">
              {entry.from === "me" ? "You:" : "Assistant:"}
            </span>
            <BubbleContent>{entry.text}</BubbleContent>
          </Bubble>
        ),
      )}
    </div>
  );
}

export { NoticeBubbles };
