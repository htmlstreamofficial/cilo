"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// The tab people cannot open says why, in text it points to, so its state does not rest
// on reduced opacity alone; the stock tab never opens while disabled.
function UnavailableReasonTabs() {
  const reasonId = React.useId();

  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="people">People</TabsTrigger>
        <TabsTrigger value="payroll" disabled aria-describedby={reasonId}>
          <IconPlaceholder
            lucide="LockIcon"
            hugeicons="LockIcon"
            phosphor="LockIcon"
            tabler="IconLock"
            remixicon="RiLockLine"
          />
          Payroll
        </TabsTrigger>
      </TabsList>
      <p id={reasonId} className="text-sm text-muted-foreground">
        Payroll needs the Admin role. Ask an admin for access.
      </p>
      <TabsContent value="overview">
        <p className="text-sm">14 people, 2 open roles, next pay run Oct 31.</p>
      </TabsContent>
      <TabsContent value="people">
        <p className="text-sm">
          12 full-time, 2 contractors, 1 starting Nov 3.
        </p>
      </TabsContent>
    </Tabs>
  );
}

export { UnavailableReasonTabs };
