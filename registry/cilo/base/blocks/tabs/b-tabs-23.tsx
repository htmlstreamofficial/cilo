import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const METRICS = [
  {
    value: "revenue",
    label: "Revenue",
    figure: "$48,210",
    change: "up 12% on the prior 30 days",
  },
  {
    value: "orders",
    label: "Orders",
    figure: "1,284",
    change: "up 4% on the prior 30 days",
  },
  {
    value: "refunds",
    label: "Refunds",
    figure: "$1,930",
    change: "down 8% on the prior 30 days",
  },
];

// The Card keeps its frame, title and footer; the Tabs root is display:contents so its
// list sits in the header and only the content region changes with the view.
function CardTabs() {
  return (
    <Card className="w-full max-w-sm">
      <Tabs defaultValue="revenue" className="contents">
        <CardHeader>
          <CardTitle>Store performance</CardTitle>
          <CardDescription>Last 30 days</CardDescription>
          <TabsList>
            {METRICS.map((metric) => (
              <TabsTrigger key={metric.value} value={metric.value}>
                {metric.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </CardHeader>
        <CardContent>
          {METRICS.map((metric) => (
            <TabsContent key={metric.value} value={metric.value}>
              <p className="text-2xl font-semibold tabular-nums">
                {metric.figure}
              </p>
              <p className="text-sm text-muted-foreground">{metric.change}</p>
            </TabsContent>
          ))}
        </CardContent>
        <CardFooter className="gap-2">
          <p className="text-sm text-muted-foreground">Updated 5 min ago</p>
          <Button variant="outline" size="sm" className="ms-auto">
            Export
          </Button>
        </CardFooter>
      </Tabs>
    </Card>
  );
}

export { CardTabs };
