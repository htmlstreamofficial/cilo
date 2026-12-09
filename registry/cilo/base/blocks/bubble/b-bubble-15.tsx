import { Bubble, BubbleContent } from "@/components/ui/bubble";

// A photo rides inside the same surface as text, caption under it; the alt
// text says what a sighted reader gets from the picture.
function MediaBubble() {
  return (
    <div className="flex flex-col gap-4">
      <Bubble variant="muted">
        <span className="sr-only">Maya:</span>
        <BubbleContent>
          Send me the new empty state when it renders.
        </BubbleContent>
      </Bubble>
      <Bubble variant="outline" align="end">
        <span className="sr-only">You:</span>
        <BubbleContent>
          <span className="flex flex-col gap-2">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=640&h=400&dpr=2&q=80"
              alt="A laptop showing the onboarding empty state with the new illustration"
              width={320}
              height={200}
              className="h-auto max-w-full rounded-lg"
            />
            <span className="text-xs text-muted-foreground">
              onboarding-empty-state.png · 1.2 MB
            </span>
          </span>
        </BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <span className="sr-only">Maya:</span>
        <BubbleContent>That&apos;s the one. Ship it.</BubbleContent>
      </Bubble>
    </div>
  );
}

export { MediaBubble };
