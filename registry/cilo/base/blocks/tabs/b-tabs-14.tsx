"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Order = {
  id: string;
  customer: string;
  stage: "In flight" | "Delivered";
  total: number;
  wholesale: boolean;
};

const ORDERS: Order[] = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    stage: "In flight",
    total: 128,
    wholesale: false,
  },
  {
    id: "#1616",
    customer: "Kiln & Co",
    stage: "In flight",
    total: 864,
    wholesale: true,
  },
  {
    id: "#1615",
    customer: "Priya Nair",
    stage: "Delivered",
    total: 212,
    wholesale: false,
  },
  {
    id: "#1614",
    customer: "Lena Fischer",
    stage: "Delivered",
    total: 39,
    wholesale: false,
  },
  {
    id: "#1613",
    customer: "Table Supply",
    stage: "Delivered",
    total: 1240,
    wholesale: true,
  },
];

const BUILT_IN = [
  { id: "all", label: "All", test: () => true },
  {
    id: "flight",
    label: "In flight",
    test: (o: Order) => o.stage === "In flight",
  },
  {
    id: "delivered",
    label: "Delivered",
    test: (o: Order) => o.stage === "Delivered",
  },
];

const SAVED = [
  { id: "wholesale", label: "Wholesale", test: (o: Order) => o.wholesale },
  { id: "large", label: "Over $200", test: (o: Order) => o.total > 200 },
];

// Scrolls the strip until its focused tab, focus ring included, is inside it.
function reveal(strip: HTMLElement) {
  const tab = strip.querySelector<HTMLElement>(":focus");
  if (!tab) return;
  const ring = 4;
  const t = tab.getBoundingClientRect();
  const s = strip.getBoundingClientRect();
  if (t.right + ring > s.right) strip.scrollLeft += t.right + ring - s.right;
  else if (t.left - ring < s.left) strip.scrollLeft -= s.left - t.left + ring;
}

// Saved views sit in the same strip as the built-in ones, after a rule, so a
// cut someone made is one tab away; only a saved view can be removed.
function SavedViewsTabs() {
  const [saved, setSaved] = React.useState(SAVED);
  const [view, setView] = React.useState("all");
  const [status, setStatus] = React.useState("");
  const allTab = React.useRef<HTMLButtonElement>(null);
  const refocus = React.useRef(false);
  const views = [...BUILT_IN, ...saved];

  // Removing a view unmounts its panel and the button that was focused; focus goes
  // to the All tab the strip returns to, not to the page.
  React.useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    allTab.current?.focus();
  }, [saved]);

  const remove = (id: string) => {
    const gone = saved.find((v) => v.id === id)!;
    setSaved((current) => current.filter((v) => v.id !== id));
    setView("all");
    setStatus(`Removed the ${gone.label} view`);
    refocus.current = true;
  };

  // The wrapper scrolls the strip on a narrow screen instead of the page, and
  // brings a tab reached by arrow key into view.
  return (
    <Tabs value={view} onValueChange={(value) => setView(value as string)}>
      <div
        className="overflow-x-auto"
        onFocus={(event) => {
          const strip = event.currentTarget;
          requestAnimationFrame(() => reveal(strip));
        }}
        // Tabs ease their width after activation, so check again once they settle.
        onTransitionEnd={(event) => reveal(event.currentTarget)}
      >
        <TabsList variant="line">
          {BUILT_IN.map((v) => (
            <TabsTrigger
              key={v.id}
              value={v.id}
              ref={v.id === "all" ? allTab : undefined}
            >
              {v.label}
            </TabsTrigger>
          ))}
          {saved.length > 0 && (
            <Separator
              orientation="vertical"
              aria-hidden="true"
              className="mx-1 h-4 data-vertical:self-center"
            />
          )}
          {saved.map((v) => (
            <TabsTrigger key={v.id} value={v.id}>
              {v.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {views.map((v) => {
        const rows = ORDERS.filter(v.test);
        const isSaved = saved.some((s) => s.id === v.id);
        return (
          <TabsContent key={v.id} value={v.id}>
            <div className="flex flex-col gap-2">
              <ul className="flex flex-col divide-y text-sm">
                {rows.map((o) => (
                  <li key={o.id} className="flex gap-3 py-2">
                    <span className="text-muted-foreground">{o.id}</span>
                    <span className="flex-1">{o.customer}</span>
                    <span className="tabular-nums">
                      ${o.total.toLocaleString("en-US")}
                    </span>
                  </li>
                ))}
              </ul>
              {isSaved && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="self-start"
                  onClick={() => remove(v.id)}
                >
                  Remove this view
                </Button>
              )}
            </div>
          </TabsContent>
        );
      })}
      <p role="status" className="text-xs text-muted-foreground">
        {status}
      </p>
    </Tabs>
  );
}

export { SavedViewsTabs };
