"use client";

import * as React from "react";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const CHOICES = [
  { id: "mentions", name: "Mentions", on: true },
  { id: "comments", name: "Comments on my tasks", on: true },
  { id: "digest", name: "Weekly digest", on: false },
];

// Off, the master pauses its choices without clearing them: each keeps its value,
// disabled, and comes back as it was when email is turned on again.
function MasterSwitchKeptChoices() {
  const id = React.useId();
  const [email, setEmail] = React.useState(true);
  const [choices, setChoices] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(CHOICES.map((choice) => [choice.id, choice.on])),
  );

  return (
    <FieldGroup className="w-full max-w-sm">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor={`${id}-email`}>Email notifications</FieldLabel>
          <FieldDescription id={`${id}-email-description`}>
            {email
              ? "Email me about the choices below."
              : "Off: nothing is emailed. Your choices below come back when you turn this on."}
          </FieldDescription>
        </FieldContent>
        <Switch
          id={`${id}-email`}
          aria-describedby={`${id}-email-description`}
          checked={email}
          onCheckedChange={setEmail}
        />
      </Field>
      <div className="ps-6">
        <FieldGroup>
          {CHOICES.map((choice) => (
            <Field
              key={choice.id}
              orientation="horizontal"
              data-disabled={!email}
            >
              <FieldContent>
                <FieldLabel htmlFor={`${id}-${choice.id}`}>
                  {choice.name}
                </FieldLabel>
              </FieldContent>
              <Switch
                id={`${id}-${choice.id}`}
                aria-describedby={email ? undefined : `${id}-email-description`}
                checked={choices[choice.id]}
                disabled={!email}
                onCheckedChange={(checked) =>
                  setChoices((current) => ({
                    ...current,
                    [choice.id]: checked,
                  }))
                }
              />
            </Field>
          ))}
        </FieldGroup>
      </div>
    </FieldGroup>
  );
}

export { MasterSwitchKeptChoices };
