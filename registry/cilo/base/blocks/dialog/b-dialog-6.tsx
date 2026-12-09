"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const THEMES = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

// The Select's portalled popup layers above the modal and Escape closes the
// picker first; the value lives outside the popup, so reopening keeps it.
function SelectInDialog() {
  const id = React.useId();
  const [theme, setTheme] = React.useState("system");

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Chat Settings
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Chat Settings</DialogTitle>
          <DialogDescription>Customize how the chat looks.</DialogDescription>
        </DialogHeader>
        <Field orientation="horizontal">
          <FieldLabel htmlFor={`${id}-theme`}>Theme</FieldLabel>
          <Select
            items={THEMES}
            value={theme}
            onValueChange={(value) => setTheme(value as string)}
          >
            <SelectTrigger id={`${id}-theme`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                {THEMES.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </DialogContent>
    </Dialog>
  );
}

export { SelectInDialog };
