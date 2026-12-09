"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PREVIEW = 3;

const GROUPS = [
  {
    value: "running",
    label: "Running",
    count: 5,
    showAll: "Show all 5 running",
    codes: [
      { code: "AUTUMN20", terms: "20% off orders over $60" },
      { code: "FREESHIP", terms: "Free shipping on every order" },
      { code: "WELCOME10", terms: "10% off a first order" },
      { code: "BUNDLE15", terms: "15% off three or more items" },
      { code: "LOYAL5", terms: "$5 off for returning customers" },
    ],
  },
  {
    value: "scheduled",
    label: "Scheduled",
    count: 2,
    codes: [
      { code: "BLACKFRI", terms: "30% off sitewide, Nov 28" },
      { code: "GIFTWRAP", terms: "Free gift wrap, Dec 1–24" },
    ],
  },
  {
    value: "ended",
    label: "Ended",
    count: 6,
    showAll: "Show all 6 ended",
    codes: [
      { code: "SUMMER25", terms: "25% off swimwear" },
      { code: "FLASH40", terms: "40% off for 24 hours" },
      { code: "SPRING15", terms: "15% off new arrivals" },
      { code: "VIP50", terms: "$50 off orders over $300" },
      { code: "EARLYBIRD", terms: "10% off pre-orders" },
      { code: "STUDENT", terms: "12% off with a student ID" },
    ],
  },
];

const TOTAL = GROUPS.reduce((sum, group) => sum + group.codes.length, 0);

function CodeList({ codes }: { codes: (typeof GROUPS)[number]["codes"] }) {
  return (
    <ul className="flex flex-col divide-y text-sm">
      {codes.map((c) => (
        <li key={c.code} className="flex gap-3 py-2">
          <span className="font-mono">{c.code}</span>
          <span className="text-muted-foreground">{c.terms}</span>
        </li>
      ))}
    </ul>
  );
}

// The All tab previews each group; Show all selects that group's own tab and
// moves focus to it, since the button leaves with the All panel.
function ShowAllTabs() {
  const [value, setValue] = React.useState("all");
  const triggers = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const id = React.useId();

  // The tab exists before and after the change, so focus moves right away.
  const show = (group: string) => {
    setValue(group);
    triggers.current[group]?.focus();
  };

  return (
    <Tabs value={value} onValueChange={(next) => setValue(next as string)}>
      <TabsList>
        <TabsTrigger value="all">
          All{" "}
          <span className="text-muted-foreground tabular-nums">{TOTAL}</span>
        </TabsTrigger>
        {GROUPS.map((group) => (
          <TabsTrigger
            key={group.value}
            value={group.value}
            ref={(node) => {
              triggers.current[group.value] = node;
            }}
          >
            {group.label}{" "}
            <span className="text-muted-foreground tabular-nums">
              {group.count}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="all">
        <div className="flex flex-col gap-4">
          {GROUPS.map((group) => (
            <section
              key={group.value}
              aria-labelledby={`${id}-${group.value}`}
              className="flex flex-col gap-1"
            >
              <h3 id={`${id}-${group.value}`} className="text-sm font-medium">
                {group.label}
              </h3>
              <CodeList codes={group.codes.slice(0, PREVIEW)} />
              {group.codes.length > PREVIEW && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="self-start"
                  onClick={() => show(group.value)}
                >
                  {group.showAll}
                </Button>
              )}
            </section>
          ))}
        </div>
      </TabsContent>
      {GROUPS.map((group) => (
        <TabsContent key={group.value} value={group.value}>
          <CodeList codes={group.codes} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { ShowAllTabs };
