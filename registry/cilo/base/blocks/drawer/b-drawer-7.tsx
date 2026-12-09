"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// One task, two surfaces: a centered Dialog on wide screens and a bottom
// Drawer on phones, sharing the open state and the form inside.
function DrawerDialog() {
  const [open, setOpen] = React.useState(false);
  const isMobile = useIsMobile();

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(false);
  }

  if (!isMobile) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          Edit Profile
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <ProfileForm onSubmit={save} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Edit Profile
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DrawerDescription>
        </DrawerHeader>
        <ProfileForm className="px-4" onSubmit={save} />
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function ProfileForm({ className, ...props }: React.ComponentProps<"form">) {
  return (
    <form className={cn("grid items-start gap-6", className)} {...props}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="b-drawer-7-email">Email</FieldLabel>
          <Input
            type="email"
            id="b-drawer-7-email"
            defaultValue="cilo@example.com"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="b-drawer-7-username">Username</FieldLabel>
          <Input id="b-drawer-7-username" defaultValue="@cilo" />
        </Field>
      </FieldGroup>
      <Button type="submit">Save changes</Button>
    </form>
  );
}

export { DrawerDialog };
