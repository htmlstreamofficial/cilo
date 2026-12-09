"use client";

import * as React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// The confirmation cannot resolve until the required question is answered; focus
// starts on the safe response, and a done refund stays off so it can't go twice.
function AlertDialogRequiredChoice() {
  const [open, setOpen] = React.useState(false);
  const [destination, setDestination] = React.useState<string | null>(null);
  const [refunded, setRefunded] = React.useState(false);
  const notNow = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();

  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setDestination(null);
        }}
      >
        <AlertDialogTrigger
          render={<Button variant="outline" disabled={refunded} />}
        >
          {refunded ? "Refunded $48.00" : "Refund"}
        </AlertDialogTrigger>
        <AlertDialogContent initialFocus={notNow}>
          <AlertDialogHeader>
            <AlertDialogTitle>Refund $48.00?</AlertDialogTitle>
            <AlertDialogDescription>
              Maya Lin · Linen shirt, size M · returned unworn. The refund goes
              to the card that paid for the order.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <FieldSet>
            <FieldLegend variant="label">
              Where does the returned item go?
            </FieldLegend>
            <RadioGroup
              value={destination}
              onValueChange={(value: string) => setDestination(value)}
            >
              <Field orientation="horizontal">
                <RadioGroupItem value="stock" id={`${id}-stock`} />
                <FieldLabel htmlFor={`${id}-stock`}>Back to stock</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="write-off" id={`${id}-write-off`} />
                <FieldLabel htmlFor={`${id}-write-off`}>Write off</FieldLabel>
              </Field>
            </RadioGroup>
          </FieldSet>
          <AlertDialogFooter>
            <AlertDialogCancel ref={notNow}>Not now</AlertDialogCancel>
            <AlertDialogAction
              disabled={destination === null}
              onClick={() => {
                setRefunded(true);
                setOpen(false);
              }}
            >
              Refund $48.00
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p aria-live="polite" className="text-muted-foreground">
        {refunded
          ? `$48.00 refunded to Maya Lin, item ${destination === "stock" ? "back to stock" : "written off"}.`
          : null}
      </p>
    </div>
  );
}

export { AlertDialogRequiredChoice };
