"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

type Trial = {
  panel: string;
  plan: string;
  endsOn: string;
};

const TRIAL: Trial = {
  panel: "Payment method",
  plan: "Trial",
  endsOn: "Friday 6 November",
};

// Nothing is wrong yet, so nothing is toned: the state names the date the card
// is needed by, and the line under the action answers what everyone asks first.
function NoCardOnFile() {
  const id = React.useId();

  return (
    <Card
      size="sm"
      role="region"
      aria-labelledby={`${id}-title`}
      className="w-full max-w-sm"
    >
      <CardHeader className="border-b">
        <CardTitle id={`${id}-title`}>{TRIAL.panel}</CardTitle>
        <CardAction>
          <span className="text-xs text-muted-foreground">{TRIAL.plan}</span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="CreditCardIcon"
                hugeicons="CreditCardIcon"
                phosphor="CreditCardIcon"
                tabler="IconCreditCard"
                remixicon="RiBankCardLine"
              />
            </EmptyMedia>
            <EmptyTitle>No card on file</EmptyTitle>
            <EmptyDescription>
              Your trial ends on {TRIAL.endsOn}. Add a card before then to keep
              your projects open.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">
              <IconPlaceholder
                lucide="CreditCardIcon"
                hugeicons="CreditCardIcon"
                phosphor="CreditCardIcon"
                tabler="IconCreditCard"
                remixicon="RiBankCardLine"
                data-icon="inline-start"
              />
              Add a card
            </Button>
            <p className="text-xs text-muted-foreground">
              Nothing is charged until the trial ends.
            </p>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}

export { NoCardOnFile };
