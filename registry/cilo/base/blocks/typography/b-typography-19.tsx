import { cn } from "@/lib/utils";

const ORDERS = [
  { id: "HS-4417", customer: "Ines Moreau", total: 128, refunded: false },
  { id: "HS-4416", customer: "Tom Achebe", total: 64.5, refunded: true },
  { id: "HS-4415", customer: "Priya Nair", total: 1212, refunded: false },
  { id: "HS-4414", customer: "Lena Fischer", total: 39.99, refunded: false },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Dollars in full ink, cents a step quieter, so a column of totals is scanned
// by its whole figures; a refunded total is struck through and muted, never deleted.
function Amount({ value, refunded }: { value: number; refunded: boolean }) {
  const parts = money.formatToParts(value);
  const at = parts.findIndex((part) => part.type === "decimal");
  const join = (list: Intl.NumberFormatPart[]) =>
    list.map((part) => part.value).join("");

  // The locale places the separator and symbol; only what follows it is muted.
  const whole = join(at < 0 ? parts : parts.slice(0, at));
  const cents = at < 0 ? "" : join(parts.slice(at));
  return (
    <span
      className={cn(
        refunded
          ? "text-muted-foreground tabular-nums line-through"
          : "tabular-nums",
      )}
    >
      {whole}
      <span className="text-muted-foreground">{cents}</span>
      {refunded && <span className="sr-only"> refunded</span>}
    </span>
  );
}

// Only an ID's digits are tabular, so its letters and hyphen keep their spacing.
function OrderId({ id }: { id: string }) {
  return (
    <span>
      {id.split(/(\d+)/).map((part, i) =>
        /\d/.test(part) ? (
          <span key={i} className="tabular-nums">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}

function AmountTypography() {
  return (
    <ul className="flex w-full max-w-sm flex-col divide-y text-sm">
      {ORDERS.map((order) => (
        <li key={order.id} className="flex items-baseline gap-3 py-2">
          <span className="text-muted-foreground">
            #<OrderId id={order.id} />
          </span>
          <span className="flex-1">{order.customer}</span>
          <Amount value={order.total} refunded={order.refunded} />
        </li>
      ))}
    </ul>
  );
}

export { AmountTypography };
