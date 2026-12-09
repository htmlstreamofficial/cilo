"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// With no visible text, each trigger carries its view's name for assistive tech.
function TabsIconOnly() {
  return (
    <Tabs defaultValue="home">
      <TabsList>
        <TabsTrigger value="home" aria-label="Home">
          <IconPlaceholder
            lucide="HomeIcon"
            hugeicons="HomeIcon"
            phosphor="HouseIcon"
            tabler="IconHome"
            remixicon="RiHomeLine"
          />
        </TabsTrigger>
        <TabsTrigger value="search" aria-label="Search">
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
          />
        </TabsTrigger>
        <TabsTrigger value="settings" aria-label="Settings">
          <IconPlaceholder
            lucide="SettingsIcon"
            hugeicons="SettingsIcon"
            phosphor="GearIcon"
            tabler="IconSettings"
            remixicon="RiSettingsLine"
          />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export { TabsIconOnly };
