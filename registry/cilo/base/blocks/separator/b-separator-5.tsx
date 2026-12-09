import { Separator } from "@/components/ui/separator";

// A label between two rule segments: the label is read once as text, the
// segments are hidden so no separator is announced around it.
function LabeledSeparator() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Separator aria-hidden="true" className="flex-1" />
      <span className="text-xs text-muted-foreground">Or</span>
      <Separator aria-hidden="true" className="flex-1" />
    </div>
  );
}

export { LabeledSeparator };
