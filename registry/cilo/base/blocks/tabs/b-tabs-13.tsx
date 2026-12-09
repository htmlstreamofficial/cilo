"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const VIEWS = [
  {
    value: "open",
    label: "Open",
    count: 12,
    summary: "12 open issues, the oldest opened on Sep 28.",
  },
  {
    value: "review",
    label: "In review",
    count: 3,
    summary: "3 issues wait for a reviewer, 1 of them since Monday.",
  },
  {
    value: "blocked",
    label: "Blocked",
    count: 0,
    summary: "Nothing is blocked right now.",
  },
  {
    value: "closed",
    label: "Closed",
    count: 248,
    summary: "248 issues closed, 9 of them this week.",
  },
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

// A muted count after each label says how much each view holds before it is
// opened; it is part of the trigger's name, so it is read with the label.
function TabsWithCounts() {
  // The wrapper scrolls the strip on a narrow screen instead of the page, and
  // brings a tab reached by arrow key into view.
  return (
    <Tabs defaultValue="open">
      <div
        className="overflow-x-auto"
        onFocus={(event) => {
          const strip = event.currentTarget;
          requestAnimationFrame(() => reveal(strip));
        }}
        // Tabs ease their width after activation, so check again once they settle.
        onTransitionEnd={(event) => reveal(event.currentTarget)}
      >
        <TabsList>
          {VIEWS.map((view) => (
            <TabsTrigger key={view.value} value={view.value}>
              {view.label}{" "}
              <span className="text-muted-foreground tabular-nums">
                {view.count}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {VIEWS.map((view) => (
        <TabsContent key={view.value} value={view.value}>
          <p className="text-sm text-muted-foreground">{view.summary}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { TabsWithCounts };
