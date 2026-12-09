import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type Status = "open" | "attention" | "closed";

const ORDERS: { id: string; status: string; tone: Status; detail?: string }[] =
  [
    { id: "#1617", status: "Packing", tone: "open" },
    {
      id: "#1616",
      status: "Returned",
      tone: "attention",
      detail: "Refund due",
    },
    { id: "#1615", status: "Delivered", tone: "closed" },
    {
      id: "#1614",
      status: "Exchange",
      tone: "attention",
      detail: "Back by Sep 15",
    },
  ];

// The status word is the badge; what it asks of someone goes on a second,
// quieter line under it, so the badge stays one word wide in every row.
function StatusDetailBadge() {
  return (
    <ul className="flex w-full max-w-xs flex-col divide-y text-sm">
      {ORDERS.map((order) => (
        <li key={order.id} className="flex items-start gap-3 py-2.5">
          <span className="flex-1 font-medium">{order.id}</span>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="outline">
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full",
                  order.tone === "open" && "bg-info",
                  order.tone === "attention" && "bg-warning",
                  order.tone === "closed" && "bg-muted-foreground",
                )}
              />
              {order.status}
            </Badge>
            {order.detail && (
              <span className="text-xs text-muted-foreground">
                {order.detail}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export { StatusDetailBadge };
