import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// The list shares a toolbar row with a field and an action that are not tabs.
function TabsWithInputAndButton() {
  return (
    <Tabs defaultValue="overview" className="mx-auto w-full max-w-lg">
      <div className="flex items-center gap-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <div className="ms-auto flex items-center gap-2">
          <Input placeholder="Search..." aria-label="Search" className="w-44" />
          <Button>Action</Button>
        </div>
      </div>
      <div className="rounded-lg border p-4">
        <TabsContent value="overview">
          View your dashboard metrics and key performance indicators.
        </TabsContent>
        <TabsContent value="analytics">
          Detailed analytics and insights about your data.
        </TabsContent>
      </div>
    </Tabs>
  );
}

export { TabsWithInputAndButton };
