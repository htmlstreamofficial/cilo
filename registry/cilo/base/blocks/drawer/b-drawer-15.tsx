"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const orders = [
  { id: "1041", customer: "Ada L.", items: 2, total: "$84.00" },
  { id: "1042", customer: "Grace H.", items: 3, total: "$129.00" },
  { id: "1043", customer: "Alan T.", items: 1, total: "$56.00" },
  { id: "1044", customer: "Linus T.", items: 5, total: "$212.00" },
];

// A non-modal drawer that follows the picked order: the list stays usable,
// and the title, details, note draft and actions change together.
function RecordDetailDrawer() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [shownId, setShownId] = React.useState(orders[0]!.id);
  const [shipped, setShipped] = React.useState<string[]>([]);
  const [notes, setNotes] = React.useState<Record<string, string>>({});
  const lastRow = React.useRef<HTMLButtonElement>(null);
  const order = orders.find((item) => item.id === shownId) ?? orders[0]!;

  return (
    <div className="flex w-full max-w-xs flex-col gap-1">
      {orders.map((item) => (
        <Button
          key={item.id}
          variant={item.id === selectedId ? "secondary" : "ghost"}
          aria-current={item.id === selectedId ? "true" : undefined}
          className="justify-between"
          onClick={(event) => {
            lastRow.current = event.currentTarget;
            setSelectedId(item.id);
            setShownId(item.id);
          }}
        >
          <span>
            #{item.id} · {item.customer}
          </span>
          <span className="text-muted-foreground">
            {shipped.includes(item.id) ? "Shipped" : item.total}
          </span>
        </Button>
      ))}
      <Drawer
        open={selectedId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
          }
        }}
        modal={false}
        disablePointerDismissal
        swipeDirection="right"
      >
        <DrawerContent finalFocus={lastRow}>
          <DrawerHeader className="flex-row items-start">
            <div className="flex flex-1 flex-col gap-1">
              <DrawerTitle>Order #{order.id}</DrawerTitle>
              <DrawerDescription>
                {order.customer} · {order.items}{" "}
                {order.items === 1 ? "item" : "items"} · {order.total}
              </DrawerDescription>
            </div>
            <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
              <IconPlaceholder
                lucide="XIcon"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                tabler="IconX"
                remixicon="RiCloseLine"
              />
              <span className="sr-only">Close order details</span>
            </DrawerClose>
          </DrawerHeader>
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
            <p className="text-sm">
              {shipped.includes(order.id)
                ? "Shipped. The customer has the tracking link."
                : "Paid, waiting to ship."}
            </p>
            <Field>
              <FieldLabel htmlFor={`b-drawer-15-note-${order.id}`}>
                Note for #{order.id}
              </FieldLabel>
              <Textarea
                key={order.id}
                id={`b-drawer-15-note-${order.id}`}
                value={notes[order.id] ?? ""}
                onChange={(event) =>
                  setNotes({ ...notes, [order.id]: event.target.value })
                }
              />
            </Field>
          </div>
          <DrawerFooter>
            <Button
              disabled={shipped.includes(order.id)}
              onClick={() => setShipped([...shipped, order.id])}
            >
              {shipped.includes(order.id) ? "Shipped" : "Mark shipped"}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

export { RecordDetailDrawer };
