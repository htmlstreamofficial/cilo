"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const PEOPLE = ["Ines Moreau", "Kai Tanaka", "Lena Novak"];

// The chooser is a second modal layer: Escape or Cancel closes it alone and
// focus returns to Choose owner…, while the project's own draft stays as typed.
function DependentChooserDialog() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [owner, setOwner] = React.useState(PEOPLE[0]!);
  const [chooserOpen, setChooserOpen] = React.useState(false);
  const [pick, setPick] = React.useState(owner);
  const [status, setStatus] = React.useState("");

  const changeOpen = (next: boolean) => {
    if (next) {
      setName("");
      setOwner(PEOPLE[0]!);
    }
    setOpen(next);
  };

  const changeChooser = (next: boolean) => {
    if (next) setPick(owner);
    setChooserOpen(next);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          New project
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setStatus(`Created ${name.trim()}, owned by ${owner}.`);
              setOpen(false);
            }}
            className="contents"
          >
            <DialogHeader>
              <DialogTitle>New project</DialogTitle>
              <DialogDescription>
                The owner gets every request about it.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
                <Input
                  id={`${id}-name`}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="off"
                />
              </Field>
              <div className="flex items-center justify-between gap-3 text-sm">
                <p id={`${id}-owner`}>
                  <span className="text-muted-foreground">Owner: </span>
                  {owner}
                </p>
                <Dialog open={chooserOpen} onOpenChange={changeChooser}>
                  <DialogTrigger
                    render={
                      <Button type="button" variant="outline" size="sm" />
                    }
                    aria-describedby={`${id}-owner`}
                  >
                    Choose owner…
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-xs">
                    <DialogHeader>
                      <DialogTitle>Choose owner</DialogTitle>
                      <DialogDescription>
                        Only people in this workspace can own a project.
                      </DialogDescription>
                    </DialogHeader>
                    <RadioGroup
                      aria-label="Owner"
                      value={pick}
                      onValueChange={(value) => setPick(value as string)}
                    >
                      {PEOPLE.map((person, index) => (
                        <Field key={person} orientation="horizontal">
                          <RadioGroupItem
                            value={person}
                            id={`${id}-person-${index}`}
                          />
                          <FieldLabel
                            htmlFor={`${id}-person-${index}`}
                            className="font-normal"
                          >
                            {person}
                          </FieldLabel>
                        </Field>
                      ))}
                    </RadioGroup>
                    <DialogFooter>
                      <DialogClose render={<Button variant="outline" />}>
                        Cancel
                      </DialogClose>
                      <Button
                        type="button"
                        onClick={() => {
                          setOwner(pick);
                          setChooserOpen(false);
                        }}
                      >
                        Choose
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit">Create project</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { DependentChooserDialog };
