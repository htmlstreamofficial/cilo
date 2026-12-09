import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// One shared frame holds the panels; only the active view's panel is in it.
function TabsWithContent() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <div className="rounded-lg border p-4">
        <TabsContent value="account">
          Manage your account preferences and profile information.
        </TabsContent>
        <TabsContent value="password">
          Update your password to keep your account secure.
        </TabsContent>
        <TabsContent value="notifications">
          Configure how you receive notifications and alerts.
        </TabsContent>
      </div>
    </Tabs>
  );
}

export { TabsWithContent };
