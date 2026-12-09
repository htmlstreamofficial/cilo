import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// The line list over a framed panel area: the underline points at the view shown.
function TabsLineWithContent() {
  return (
    <Tabs defaultValue="account">
      <TabsList variant="line">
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

export { TabsLineWithContent };
