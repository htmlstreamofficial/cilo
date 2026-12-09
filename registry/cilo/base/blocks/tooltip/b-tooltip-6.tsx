import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function TooltipLongContent() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>
        Show Tooltip
      </TooltipTrigger>
      <TooltipContent>
        To learn more about how this works, check out the docs. If you have any
        questions, please reach out to us.
      </TooltipContent>
    </Tooltip>
  );
}

export { TooltipLongContent };
