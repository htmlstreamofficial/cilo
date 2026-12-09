import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";

const ORDERS = [
  { id: "#1617", customer: "Ines Moreau", total: "$128.00" },
  { id: "#1616", customer: "Tom Achebe", total: "$64.50" },
  { id: "#1615", customer: "Priya Nair", total: "$212.00" },
  { id: "#1614", customer: "Lena Fischer", total: "$39.00" },
  { id: "#1613", customer: "Omar Haddad", total: "$87.25" },
  { id: "#1612", customer: "Grace Kim", total: "$154.00" },
  { id: "#1611", customer: "Mateo Silva", total: "$72.00" },
  { id: "#1610", customer: "Ada Okafor", total: "$45.90" },
  { id: "#1609", customer: "Ines Moreau", total: "$128.00" },
  { id: "#1608", customer: "Tom Achebe", total: "$64.50" },
  { id: "#1607", customer: "Priya Nair", total: "$212.00" },
  { id: "#1606", customer: "Lena Fischer", total: "$39.00" },
  { id: "#1605", customer: "Omar Haddad", total: "$87.25" },
  { id: "#1604", customer: "Grace Kim", total: "$154.00" },
  { id: "#1603", customer: "Mateo Silva", total: "$72.00" },
  { id: "#1602", customer: "Ada Okafor", total: "$45.90" },
];

// At rest the heading needs no rule; once rows pass under it, Base UI marks the
// scroll area data-overflow-y-start and the heading draws its border.
function ScrollRuleScrollArea() {
  const headingId = React.useId();

  // The heading names the section, so the focusable scroll viewport inside it has a name.
  return (
    <section
      aria-labelledby={headingId}
      className="group/list w-full max-w-xs rounded-md border"
    >
      <h3
        id={headingId}
        className="border-b border-transparent px-4 py-2.5 text-sm font-medium transition-colors group-has-[[data-overflow-y-start]]/list:border-border"
      >
        Recent orders
      </h3>
      <ScrollArea className="h-64">
        <ul className="px-4 pb-2 text-sm">
          {ORDERS.map((order) => (
            <li key={order.id} className="flex gap-3 py-1.5">
              <span className="text-muted-foreground">{order.id}</span>
              <span className="flex-1">{order.customer}</span>
              <span className="tabular-nums">{order.total}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </section>
  );
}

export { ScrollRuleScrollArea };
