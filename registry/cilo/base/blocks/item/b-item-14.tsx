import { cn } from "@/lib/utils";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";

type Tone = "info" | "warning" | "destructive" | "success";

const ORDERS: {
  id: string;
  customer: string;
  detail: string;
  note?: { tone: Tone; text: string };
}[] = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    detail: "3 items · $128.00",
    note: { tone: "info", text: "Asked for gift wrap in the checkout notes." },
  },
  { id: "#1616", customer: "Tom Achebe", detail: "1 item · $64.50" },
  {
    id: "#1615",
    customer: "Priya Nair",
    detail: "5 items · $212.00",
    note: {
      tone: "warning",
      text: "Salad bowl is on backorder; the rest can ship today.",
    },
  },
  {
    id: "#1614",
    customer: "Lena Fischer",
    detail: "2 items · $39.00",
    note: {
      tone: "destructive",
      text: "Card declined twice; payment on hold.",
    },
  },
  {
    id: "#1613",
    customer: "Omar Haddad",
    detail: "1 item · $87.25",
    note: { tone: "success", text: "Refund sent Sep 24." },
  },
];

// A note sits beside the record rather than inside it: a thin toned rule and
// small type, lighter than an Alert, so a list full of them still reads as a list.
function AnnotatedItem() {
  return (
    <ItemGroup className="w-full max-w-md">
      {ORDERS.map((order) => (
        <Item key={order.id} size="sm" role="listitem">
          <ItemContent>
            <ItemTitle>{order.customer}</ItemTitle>
            <ItemDescription>
              {order.id} · {order.detail}
            </ItemDescription>
            {order.note && (
              <p
                className={cn(
                  "mt-1 border-s-2 ps-2 text-xs motion-safe:animate-in motion-safe:fade-in-0",
                  order.note.tone === "info" && "border-info text-info",
                  order.note.tone === "warning" &&
                    "border-warning text-warning",
                  order.note.tone === "destructive" &&
                    "border-destructive text-destructive",
                  order.note.tone === "success" &&
                    "border-success text-success",
                )}
              >
                {order.note.text}
              </p>
            )}
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

export { AnnotatedItem };
