import { cn } from "@/lib/utils";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// A release out carries its figure and which way it leaned against the forecast; one with only
// a forecast is still due, and one with neither (a bond auction) never carries a figure.
const RELEASES: {
  time: string;
  name: string;
  line: string;
  expected?: string;
  actual?: string;
  read?: "better" | "worse";
}[] = [
  {
    time: "8:30 AM",
    name: "Jobless claims",
    line: "People filing for unemployment benefits for the first time last week",
    expected: "225K",
    actual: "219K",
    read: "better",
  },
  {
    time: "10:00 AM",
    name: "Existing home sales",
    line: "Homes that changed hands in September, at a yearly pace",
    expected: "4.10M",
    actual: "4.06M",
    read: "worse",
  },
  {
    time: "11:00 AM",
    name: "Kansas City Fed factories",
    line: "How busy factories in the central plains are",
    expected: "3",
    actual: "6",
    read: "better",
  },
  {
    time: "1:00 PM",
    name: "5-year inflation-protected auction",
    line: "The Treasury sells $24 billion of bonds that pay back with inflation",
  },
];

// The morning's releases at 1:12 PM, one row each: the actual figure toned by its read, the
// forecast under it, and the read said in words as well for a screen reader.
function EconomicReleasesCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="border-b">
        <CardTitle>The economy today</CardTitle>
        <CardAction>
          <span className="text-sm text-muted-foreground">Eastern time</span>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="flex flex-col divide-y">
          {RELEASES.map((release) => (
            <li
              key={release.name}
              className="flex items-start gap-3 px-(--card-spacing) py-2.5 first:pt-0 last:pb-0"
            >
              <span className="w-15 shrink-0 pt-0.5 text-xs text-muted-foreground tabular-nums">
                {release.time}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium">{release.name}</span>
                <span className="text-xs leading-snug text-muted-foreground">
                  {release.line}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end gap-0.5 text-xs">
                {release.actual ? (
                  <span
                    className={cn(
                      "font-medium tabular-nums",
                      release.read === "better" && "text-success",
                      release.read === "worse" && "text-destructive",
                    )}
                  >
                    {release.actual}
                    {release.read && (
                      <span className="sr-only">
                        , {release.read} than expected
                      </span>
                    )}
                  </span>
                ) : (
                  <span className="text-muted-foreground">
                    {release.expected ? "Due" : "No figure"}
                  </span>
                )}
                {release.expected && (
                  <span className="text-muted-foreground tabular-nums">
                    Expected {release.expected}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export { EconomicReleasesCard };
