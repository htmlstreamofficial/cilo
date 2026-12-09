import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function TabsLineDisabled() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports" disabled>
          Reports
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export { TabsLineDisabled };
