"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Returned"];

const ORDERS = [
  { id: "#1041", status: "Shipped", total: "$128.00" },
  { id: "#1042", status: "Pending", total: "$42.50" },
  { id: "#1043", status: "Processing", total: "$86.00" },
  { id: "#1044", status: "Delivered", total: "$310.20" },
  { id: "#1045", status: "Shipped", total: "$64.90" },
  { id: "#1046", status: "Processing", total: "$19.99" },
  { id: "#1047", status: "Pending", total: "$157.40" },
  { id: "#1048", status: "Shipped", total: "$95.00" },
  { id: "#1049", status: "Processing", total: "$230.75" },
];

// Each check applies at once, and the counts come from the orders themselves; a
// zero-count status stays checkable, so a filter that empties the list can be undone.
function FacetedFilterPopover() {
  const id = React.useId();
  const firstRef = React.useRef<HTMLButtonElement>(null);
  const [chosen, setChosen] = React.useState<string[]>([]);
  const shown = chosen.length
    ? ORDERS.filter((o) => chosen.includes(o.status))
    : ORDERS;

  function toggle(status: string, checked: boolean) {
    setChosen(
      checked ? [...chosen, status] : chosen.filter((s) => s !== status),
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" size="sm" />}>
          <IconPlaceholder
            lucide="ListFilterIcon"
            hugeicons="FilterHorizontalIcon"
            phosphor="FunnelSimpleIcon"
            tabler="IconFilter"
            remixicon="RiFilter3Line"
            data-icon="inline-start"
          />
          Status
          {chosen.length > 0 && (
            <>
              <span className="sr-only">,</span>{" "}
              <Badge variant="secondary">
                {chosen.length} <span className="sr-only">selected</span>
              </Badge>
            </>
          )}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-56"
          aria-labelledby={`${id}-legend`}
        >
          <FieldSet>
            <FieldLegend id={`${id}-legend`} variant="label">
              Filter by status
            </FieldLegend>
            <FieldGroup className="gap-3">
              {STATUSES.map((status, index) => (
                <Field key={status} orientation="horizontal">
                  <Checkbox
                    id={`${id}-${status}`}
                    ref={index === 0 ? firstRef : undefined}
                    checked={chosen.includes(status)}
                    onCheckedChange={(checked) => toggle(status, checked)}
                  />
                  <FieldLabel
                    htmlFor={`${id}-${status}`}
                    className="w-full font-normal"
                  >
                    {status}{" "}
                    <span className="ml-auto text-muted-foreground tabular-nums">
                      {ORDERS.filter((o) => o.status === status).length}
                    </span>
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
          {chosen.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => {
                setChosen([]);
                firstRef.current?.focus();
              }}
            >
              Clear filters
            </Button>
          )}
        </PopoverContent>
      </Popover>
      <p role="status" className="text-sm text-muted-foreground">
        {chosen.length
          ? `Showing ${shown.length} of ${ORDERS.length} ${ORDERS.length === 1 ? "order" : "orders"}`
          : `Showing all ${ORDERS.length} ${ORDERS.length === 1 ? "order" : "orders"}`}
      </p>
      {shown.length > 0 ? (
        <ul className="flex w-full flex-col divide-y text-sm">
          {shown.map((o) => (
            <li key={o.id} className="py-2">
              {o.id} · {o.status} · {o.total}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm">No orders match.</p>
      )}
    </div>
  );
}

export { FacetedFilterPopover };
