"use client";

import * as React from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Detail = { plan: string; seats: string };

const ACCOUNTS = [
  { id: "acme", name: "Acme", delay: 1600 },
  { id: "globex", name: "Globex", delay: 700 },
  { id: "initech", name: "Initech", delay: 1100 },
];

const DETAILS: Record<string, Detail> = {
  acme: { plan: "Team", seats: "12 of 15" },
  globex: { plan: "Business", seats: "42 of 50" },
  initech: { plan: "Starter", seats: "3 of 5" },
};

// A stand-in request whose replies come back at different speeds.
function loadDetail(id: string, done: (detail: Detail) => void) {
  const delay = ACCOUNTS.find((account) => account.id === id)?.delay ?? 900;

  return setTimeout(() => done(DETAILS[id]!), delay);
}

// Another account would make the old numbers wrong, so only its panel turns back
// into shapes; a reply for an account you have left never fills the current one.
function SwitchingSubject() {
  const [account, setAccount] = React.useState(ACCOUNTS[0]!.id);
  const [loaded, setLoaded] = React.useState<{
    id: string;
    detail: Detail;
  } | null>(null);

  // Leaving an account drops its request, and a result shows only for its own id.
  React.useEffect(() => {
    const timer = loadDetail(account, (detail) =>
      setLoaded({ id: account, detail }),
    );

    return () => clearTimeout(timer);
  }, [account]);

  const name = ACCOUNTS.find((item) => item.id === account)?.name;
  const detail = loaded?.id === account ? loaded.detail : null;

  return (
    <Tabs
      value={account}
      onValueChange={(value) => setAccount(String(value))}
      className="w-full max-w-xs"
    >
      <TabsList>
        {ACCOUNTS.map((item) => (
          <TabsTrigger key={item.id} value={item.id}>
            {item.name}
          </TabsTrigger>
        ))}
      </TabsList>
      <p role="status" className="sr-only">
        {detail ? `${name} loaded` : `Loading ${name}`}
      </p>
      {ACCOUNTS.map((item) => (
        <TabsContent key={item.id} value={item.id}>
          <dl aria-busy={!detail} className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">Plan</dt>
              <dd className="h-7 text-lg font-semibold">
                {detail ? (
                  detail.plan
                ) : (
                  <Skeleton aria-hidden="true" className="h-7 w-20" />
                )}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">Seats used</dt>
              <dd className="h-7 text-lg font-semibold tabular-nums">
                {detail ? (
                  detail.seats
                ) : (
                  <Skeleton aria-hidden="true" className="h-7 w-16" />
                )}
              </dd>
            </div>
          </dl>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { SwitchingSubject };
