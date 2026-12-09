import { Badge } from "@/components/ui/badge";

// Status colors on the stock secondary variant: the tokens come from the
// item's cssVars, so the fill and text follow the consumer's theme file.
function BadgeCustomColors() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary" className="bg-success/10 text-success">
        Operational
      </Badge>
      <Badge variant="secondary" className="bg-warning/10 text-warning">
        Degraded
      </Badge>
      <Badge variant="secondary" className="bg-info/10 text-info">
        Maintenance
      </Badge>
      <Badge variant="destructive">Down</Badge>
    </div>
  );
}

export { BadgeCustomColors };
