import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SECTIONS = [
  {
    value: "account",
    label: "Account",
    title: "Account",
    text: "Your name, email and the workspace that opens first.",
  },
  {
    value: "password",
    label: "Password",
    title: "Password",
    text: "Last changed 3 months ago. Use at least 12 characters.",
  },
  {
    value: "notifications",
    label: "Notifications",
    title: "Notifications",
    text: "Email for mentions and replies, a weekly digest on Mondays.",
  },
  {
    value: "sessions",
    label: "Sessions",
    title: "Sessions",
    text: "Signed in on 2 devices: a laptop in Lisbon and a phone.",
  },
];

// On a narrow container the list moves above its panel but stays a vertical list,
// so the arrangement people learned does not flip with the width.
function VerticalPanelTabs() {
  return (
    <div className="@container w-full">
      <Tabs
        defaultValue="account"
        orientation="vertical"
        className="flex-col @md:flex-row"
      >
        <TabsList>
          {SECTIONS.map((section) => (
            <TabsTrigger key={section.value} value={section.value}>
              {section.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {SECTIONS.map((section) => (
          <TabsContent key={section.value} value={section.value}>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium">{section.title}</h3>
              <p className="text-sm text-muted-foreground">{section.text}</p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export { VerticalPanelTabs };
