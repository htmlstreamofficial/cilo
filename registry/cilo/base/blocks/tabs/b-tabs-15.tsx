"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CODES = [
  { code: "AUTUMN15", status: "active" },
  { code: "WELCOME10", status: "active" },
  { code: "FREESHIP", status: "active" },
  { code: "SUMMER20", status: "ended" },
  { code: "SPRING10", status: "ended" },
  { code: "WINTER25", status: "scheduled" },
] as const;

const TABS = [
  { value: "active", label: "Active" },
  { value: "scheduled", label: "Scheduled" },
  { value: "ended", label: "Ended" },
] as const;

// The search cuts every tab at once, so each count is recounted against it:
// a tab that reads 0 says the match is not there before anyone opens it.
function SearchCountTabs() {
  const [query, setQuery] = React.useState("");
  const matches = CODES.filter((c) =>
    c.code.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input
        type="search"
        aria-label="Find a code"
        placeholder="Find a code"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Tabs defaultValue="active">
        <TabsList>
          {TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}{" "}
              <span className="text-muted-foreground tabular-nums">
                {matches.filter((c) => c.status === tab.value).length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((tab) => {
          const rows = matches.filter((c) => c.status === tab.value);
          return (
            <TabsContent key={tab.value} value={tab.value}>
              {rows.length ? (
                <ul className="flex flex-col gap-1 font-mono text-sm">
                  {rows.map((c) => (
                    <li key={c.code}>{c.code}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm wrap-break-word text-muted-foreground">
                  {query.trim()
                    ? `No ${tab.label.toLowerCase()} code matches “${query}”.`
                    : `No ${tab.label.toLowerCase()} codes.`}
                </p>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}

export { SearchCountTabs };
