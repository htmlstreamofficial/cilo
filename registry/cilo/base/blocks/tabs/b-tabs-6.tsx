import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Both list variants side by side share one height, so they align in a row.
function TabsVariantsAlignment() {
  return (
    <div className="flex gap-4">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}

export { TabsVariantsAlignment };
