"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function TabsIcons() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">
          <IconPlaceholder
            lucide="AppWindowIcon"
            hugeicons="AppStoreIcon"
            phosphor="AppWindowIcon"
            tabler="IconAppWindow"
            remixicon="RiWindowLine"
          />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <IconPlaceholder
            lucide="CodeIcon"
            hugeicons="CodeIcon"
            phosphor="CodeIcon"
            tabler="IconCode"
            remixicon="RiCodeLine"
          />
          Code
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export { TabsIcons };
