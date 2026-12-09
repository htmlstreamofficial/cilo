"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Mode = "allow" | "ask" | "deny";

const TOOLS: { id: string; name: string; description: string; mode: Mode }[] = [
  {
    id: "lookup",
    name: "orders.lookup",
    description: "Reads an order by number",
    mode: "allow",
  },
  {
    id: "refund",
    name: "orders.refund",
    description: "Refunds all or part of an order",
    mode: "ask",
  },
  {
    id: "delete",
    name: "customers.delete",
    description: "Deletes a customer record",
    mode: "deny",
  },
];

// One group per row, named by the row's tool. A mode always stays chosen;
// below sm the group drops under the name and keeps its words.
function ToggleGroupPermissions() {
  const id = React.useId();
  const [modes, setModes] = React.useState<Record<string, Mode>>(() =>
    Object.fromEntries(TOOLS.map((tool) => [tool.id, tool.mode])),
  );

  return (
    <ul className="flex w-full max-w-lg flex-col divide-y">
      {TOOLS.map((tool) => {
        const nameId = `${id}-${tool.id}`;
        return (
          <li
            key={tool.id}
            className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <span id={nameId} className="font-mono text-sm sm:truncate">
                {tool.name}
              </span>
              <span className="text-sm text-muted-foreground sm:truncate">
                {tool.description}
              </span>
            </div>
            <ToggleGroup
              variant="outline"
              size="sm"
              value={[modes[tool.id]!]}
              onValueChange={(value) => {
                const next = value[0] as Mode | undefined;
                if (next)
                  setModes((current) => ({ ...current, [tool.id]: next }));
              }}
              aria-labelledby={nameId}
            >
              <ToggleGroupItem value="allow">
                <IconPlaceholder
                  data-icon="inline-start"
                  lucide="CircleCheckIcon"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  tabler="IconCircleCheck"
                  remixicon="RiCheckboxCircleLine"
                />
                Allow
              </ToggleGroupItem>
              <ToggleGroupItem value="ask">
                <IconPlaceholder
                  data-icon="inline-start"
                  lucide="CircleHelpIcon"
                  hugeicons="HelpCircleIcon"
                  phosphor="QuestionIcon"
                  tabler="IconHelpCircle"
                  remixicon="RiQuestionLine"
                />
                Ask
              </ToggleGroupItem>
              <ToggleGroupItem value="deny">
                <IconPlaceholder
                  data-icon="inline-start"
                  lucide="BanIcon"
                  hugeicons="UnavailableIcon"
                  phosphor="ProhibitIcon"
                  tabler="IconBan"
                  remixicon="RiForbidLine"
                />
                Deny
              </ToggleGroupItem>
            </ToggleGroup>
          </li>
        );
      })}
    </ul>
  );
}

export { ToggleGroupPermissions };
