import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// The trigger is the link itself: the hint explains it, activation still navigates.
function TooltipOnLink() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href="https://ui.shadcn.com/docs/components/base/tooltip"
            className="text-sm text-primary underline-offset-4 hover:underline"
          />
        }
      >
        Learn more
      </TooltipTrigger>
      <TooltipContent>
        <p>Click to read the documentation</p>
      </TooltipContent>
    </Tooltip>
  );
}

export { TooltipOnLink };
