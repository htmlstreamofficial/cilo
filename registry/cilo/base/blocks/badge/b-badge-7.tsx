import { Badge } from "@/components/ui/badge";

const CAPABILITIES = [
  "jobcost.by_phase",
  "payapps.open",
  "rfi.search",
  "submittals.status",
  "schedule.lookahead",
  "budget.variance",
  "vendors.list",
];

const SHOWN = 4;

// A collection shows a few badges and counts the rest; the count comes from
// the list itself, so it can never drift from what is hidden.
function BadgeOverflowCount() {
  const rest = CAPABILITIES.length - SHOWN;

  return (
    <div className="flex max-w-sm flex-wrap items-center gap-1.5">
      {CAPABILITIES.slice(0, SHOWN).map((name) => (
        <Badge key={name} variant="secondary">
          {name}
        </Badge>
      ))}
      {rest > 0 ? (
        <span className="text-sm text-muted-foreground">and {rest} more</span>
      ) : null}
    </div>
  );
}

export { BadgeOverflowCount };
