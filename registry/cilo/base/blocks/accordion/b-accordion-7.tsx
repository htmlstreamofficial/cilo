"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// A category icon identifies the subject; the chevron at the far edge still
// identifies the open state. Panels are inset to the title column.
function IconAccordion() {
  return (
    <Accordion defaultValue={["account"]}>
      <AccordionItem value="account">
        <AccordionTrigger className="items-center">
          <span className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
              <IconPlaceholder
                lucide="SettingsIcon"
                hugeicons="Settings01Icon"
                phosphor="GearIcon"
                tabler="IconSettings"
                remixicon="RiSettings3Line"
                className="size-4 text-muted-foreground"
              />
            </span>
            Account settings
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="text-muted-foreground ps-11">
            Preferences, security settings and personal information. Two-factor
            authentication is set up from here as well.
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="privacy">
        <AccordionTrigger className="items-center">
          <span className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
              <IconPlaceholder
                lucide="LockIcon"
                hugeicons="SquareLock01Icon"
                phosphor="LockSimpleIcon"
                tabler="IconLock"
                remixicon="RiLockLine"
                className="size-4 text-muted-foreground"
              />
            </span>
            Privacy and security
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="text-muted-foreground ps-11">
            Control who can see your profile and which data is collected, and
            read the latest audit reports.
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger className="items-center">
          <span className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
              <IconPlaceholder
                lucide="CircleHelpIcon"
                hugeicons="HelpCircleIcon"
                phosphor="QuestionIcon"
                tabler="IconHelpCircle"
                remixicon="RiQuestionLine"
                className="size-4 text-muted-foreground"
              />
            </span>
            Help and support
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="text-muted-foreground ps-11">
            The help center, community forum and a support inbox that answers
            around the clock.
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export { IconAccordion };
