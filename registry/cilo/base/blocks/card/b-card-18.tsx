import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PARTS = [
  { label: "Packed", value: 42 },
  { label: "Shipped", value: 37 },
  { label: "Delayed", value: 3 },
  { label: "Returned", value: 1 },
];

// One subject split into parts under one header: 4 across, 2 by 2, or a stack by
// the card's own width, and the hairlines between parts are the grid's gaps.
function DividedSummaryCard() {
  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Today&apos;s shipments</CardTitle>
        <CardDescription>Updated 10:42</CardDescription>
      </CardHeader>
      <CardContent className="@container p-0">
        <dl className="grid gap-px border-y bg-border @xs:grid-cols-2 @xl:grid-cols-4">
          {PARTS.map((part) => (
            <div
              key={part.label}
              className="flex flex-col gap-1 bg-card px-4 py-3"
            >
              <dt className="text-sm text-muted-foreground">{part.label}</dt>
              <dd className="text-2xl font-medium tabular-nums">
                {part.value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}

export { DividedSummaryCard };
