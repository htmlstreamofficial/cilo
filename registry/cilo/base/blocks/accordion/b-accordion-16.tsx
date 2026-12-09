"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const PLANS = [
  {
    value: "starter",
    title: "Starter",
    body: "3 projects, 5 GB of storage and email support within two business days.",
  },
  {
    value: "team",
    title: "Team",
    body: "Unlimited projects, 100 GB of storage, an audit log and priority support.",
  },
  {
    value: "enterprise",
    title: "Enterprise",
    body: "Single sign-on, custom retention, a named contact and an uptime SLA.",
  },
];

// The switch changes the expansion rule in place: turning compare on keeps what
// is open, turning it off keeps only the section opened last.
function CompareModeAccordion() {
  const [compare, setCompare] = React.useState(false);
  const [open, setOpen] = React.useState<string[]>(["team"]);
  const last = React.useRef("team");
  const id = React.useId();

  function changeMode(on: boolean) {
    setCompare(on);
    if (on) return;
    setOpen((current) =>
      current.includes(last.current) ? [last.current] : current.slice(-1),
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Switch
          id={id}
          checked={compare}
          onCheckedChange={changeMode}
          aria-describedby={`${id}-rule`}
        />
        <Label htmlFor={id}>Compare plans</Label>
      </div>
      <p id={`${id}-rule`} className="text-xs text-muted-foreground">
        {compare
          ? "Several plans can stay open. Turning this off keeps the one opened last."
          : "One plan opens at a time."}
      </p>
      <Accordion
        multiple={compare}
        value={open}
        onValueChange={(next) => {
          const values = next.map(String);
          const added = values.find((value) => !open.includes(value));
          if (added) last.current = added;
          setOpen(values);
        }}
      >
        {PLANS.map((plan) => (
          <AccordionItem key={plan.value} value={plan.value}>
            <AccordionTrigger>{plan.title}</AccordionTrigger>
            <AccordionContent>
              <div className="text-muted-foreground">{plan.body}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export { CompareModeAccordion };
