import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const INPUT = 24108;
const OUTPUT = 3204;

function count(value: number) {
  return value.toLocaleString("en-US");
}

// The total is the trigger's own button, so the keyboard reaches its parts too;
// they are also in its name, visually hidden, for anyone who never sees the popup.
function NumberBreakdownTooltip() {
  const total = count(INPUT + OUTPUT);
  const parts = `${count(INPUT)} in · ${count(OUTPUT)} out`;

  return (
    <p className="text-sm text-muted-foreground">
      This thread used{" "}
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              className="rounded-sm font-medium text-foreground tabular-nums underline decoration-dotted underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          }
        >
          {total}
          <span className="sr-only"> ({parts})</span>
        </TooltipTrigger>
        <TooltipContent>
          <span className="tabular-nums">{parts}</span>
        </TooltipContent>
      </Tooltip>{" "}
      tokens.
    </p>
  );
}

export { NumberBreakdownTooltip };
