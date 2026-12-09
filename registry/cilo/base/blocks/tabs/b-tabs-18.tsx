import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DETAILS = [
  {
    value: "description",
    label: "Description",
    text: "A packable rain shell with taped seams and a hood that rolls into the collar.",
  },
  {
    value: "materials",
    label: "Materials",
    text: "Shell 100% recycled nylon. Lining organic cotton. Buttons corozo nut.",
  },
  {
    value: "care",
    label: "Care",
    text: "Machine wash cold, hang to dry. Re-proof the shell once a season.",
  },
  {
    value: "shipping",
    label: "Shipping",
    text: "Ships in 2 business days. Free returns within 30 days.",
  },
];

// The panels are short local text that shows at once, so an arrow key opens each view
// as it reaches it; a panel that loads or costs work keeps the default manual activation.
function AutomaticActivationTabs() {
  return (
    <Tabs defaultValue="description" className="w-full max-w-md">
      <TabsList activateOnFocus>
        {DETAILS.map((detail) => (
          <TabsTrigger key={detail.value} value={detail.value}>
            {detail.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {DETAILS.map((detail) => (
        <TabsContent key={detail.value} value={detail.value}>
          <p className="text-sm text-muted-foreground">{detail.text}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { AutomaticActivationTabs };
