import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const USAGE = [
  { project: "Storefront", used: "412 GB" },
  { project: "Wholesale portal", used: "96 GB" },
  { project: "Archive", used: "18 GB" },
];

// The card is the frame with the title and the cycle's footer; the rows sit on an
// inset surface and their rules run to its edges, not the frame's.
function FramedInsetRowsCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Usage this month</CardTitle>
        <CardAction>
          <span className="text-sm text-muted-foreground">Oct 1–31</span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="divide-y overflow-hidden rounded-lg border bg-muted/50 text-sm">
          {USAGE.map((row) => (
            <div
              key={row.project}
              className="flex justify-between gap-4 px-3 py-2"
            >
              <dt>{row.project}</dt>
              <dd className="tabular-nums">{row.used}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="justify-between gap-2">
        <span className="text-sm text-muted-foreground">Resets Nov 1</span>
        <a
          href="#invoices"
          className="text-sm underline-offset-4 hover:underline"
        >
          View invoices
        </a>
      </CardFooter>
    </Card>
  );
}

export { FramedInsetRowsCard };
