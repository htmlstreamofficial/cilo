import { Progress } from "@/components/ui/progress";

// An empty track at zero is a valid start, not a missing bar.
function ProgressValues() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={0} aria-label="Not started" />
      <Progress value={25} aria-label="A quarter done" />
      <Progress value={50} aria-label="Half done" />
      <Progress value={75} aria-label="Three quarters done" />
      <Progress value={100} aria-label="Complete" />
    </div>
  );
}

export { ProgressValues };
