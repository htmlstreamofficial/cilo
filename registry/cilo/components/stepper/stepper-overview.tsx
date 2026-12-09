"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  useStepper,
  useStepperArrival,
} from "@/components/ui/cilo/stepper/stepper";

type CollapsibleProps = React.ComponentProps<typeof Collapsible>;

// Base UI's reason for a press on the overview's trigger, or item-press for a step chosen inside.
interface StepperOverviewOpenChangeDetails {
  reason:
    | Parameters<NonNullable<CollapsibleProps["onOpenChange"]>>[1]["reason"]
    | "item-press";
  event: Event;
}

interface StepperOverviewProps extends Omit<CollapsibleProps, "onOpenChange"> {
  onOpenChange?: (
    open: boolean,
    details: StepperOverviewOpenChangeDetails,
  ) => void;
  // A step chosen inside the panel closes it once the move lands; false keeps it open.
  closeOnSelect?: boolean;
}

interface StepperOverviewTriggerProps extends React.ComponentProps<
  typeof CollapsibleTrigger
> {
  // The position after the current step's title; English by default, as the core's labels.
  countLabel?: (position: number, count: number) => React.ReactNode;
}

type StepperOverviewContentProps = Omit<
  React.ComponentProps<typeof CollapsibleContent>,
  "keepMounted"
>;

interface StepperOverviewNodes {
  trigger: React.RefObject<HTMLButtonElement | null>;
  panel: React.RefObject<HTMLDivElement | null>;
}

const StepperOverviewContext = React.createContext<StepperOverviewNodes | null>(
  null,
);

function useStepperOverviewNodes() {
  const nodes = React.useContext(StepperOverviewContext);
  if (!nodes)
    throw new Error(
      "StepperOverviewTrigger and StepperOverviewContent must be used within a <StepperOverview />",
    );

  return nodes;
}

// Writes a node into a ref object or calls a ref callback, outside render.
function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
}

// The part's own node beside a consumer ref; returns React 19's ref cleanup.
function useNodeRef<T>(
  own: React.RefObject<T | null>,
  ref: React.Ref<T> | undefined,
): React.RefCallback<T> {
  return React.useCallback(
    (node: T | null) => {
      assignRef(own, node);
      const cleanup = assignRef(ref, node);

      return () => {
        assignRef(own, null);
        if (typeof cleanup === "function") cleanup();
        else assignRef(ref, null);
      };
    },
    [own, ref],
  );
}

function defaultCountLabel(position: number, count: number) {
  return `Step ${position} of ${count}`;
}

// A switch between controlled and uncontrolled is reported once per page.
let reportedMode = false;

function StepperOverview({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  className,
  ...props
}: StepperOverviewProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const [controlled] = React.useState(openProp !== undefined);
  const open = controlled ? (openProp ?? internal) : internal;
  const switched = controlled !== (openProp !== undefined);

  React.useEffect(() => {
    if (!switched || reportedMode) return;
    reportedMode = true;
    console.error(
      `StepperOverview: open changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Its first render decides, as in Base UI: a value other than undefined makes it controlled for good.`,
    );
  }, [switched, controlled]);
  const trigger = React.useRef<HTMLButtonElement | null>(null);
  const panel = React.useRef<HTMLDivElement | null>(null);
  const nodes = React.useMemo(() => ({ trigger, panel }), []);

  function setOpen(next: boolean, details: StepperOverviewOpenChangeDetails) {
    onOpenChange?.(next, details);
    if (!controlled) setInternal(next);
  }

  // A step chosen inside the panel has landed and its panel took focus: the overview steps aside.
  useStepperArrival(({ reason, trigger: pressed, event }) => {
    if (!closeOnSelect || !open || reason !== "trigger") return;
    if (!pressed || !event || !panel.current?.contains(pressed)) return;
    setOpen(false, { reason: "item-press", event });
  });

  // Focus left in the closed panel (no step panel took it, a parent closed it, a responsive
  // layout stopped holding it open) goes to the overview trigger.
  React.useLayoutEffect(() => {
    if (open || !panel.current?.contains(document.activeElement)) return;
    trigger.current?.focus();
  }, [open]);

  return (
    <StepperOverviewContext.Provider value={nodes}>
      <Collapsible
        data-slot="stepper-overview"
        open={open}
        onOpenChange={(next, details) =>
          setOpen(next, { reason: details.reason, event: details.event })
        }
        className={cn("flex flex-col gap-2", className)}
        {...props}
      />
    </StepperOverviewContext.Provider>
  );
}

// A ghost Button, as shadcn's collapsible examples do, its title wrapping; a render prop replaces
// it, takes className through Base UI's merge, and the chevron turns on the trigger's own state.
function StepperOverviewTrigger({
  className,
  children,
  render,
  countLabel = defaultCountLabel,
  ref,
  ...props
}: StepperOverviewTriggerProps) {
  const { index, count, done } = useStepper();
  const nodeRef = useNodeRef(useStepperOverviewNodes().trigger, ref);

  return (
    <CollapsibleTrigger
      ref={nodeRef}
      data-slot="stepper-overview-trigger"
      render={
        render ?? (
          <Button
            variant="ghost"
            className={cn(
              "h-auto min-h-11 w-full justify-start text-start whitespace-normal",
              className,
            )}
          />
        )
      }
      className={
        render
          ? cn("[&_svg:not([class*='size-'])]:size-4", className)
          : undefined
      }
      {...props}
    >
      <span className="min-w-0 flex-1">{children}</span>{" "}
      {!done && count > 0 && index >= 0 ? (
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {countLabel(index + 1, count)}
        </span>
      ) : null}
      <IconPlaceholder
        lucide="ChevronDownIcon"
        tabler="IconChevronDown"
        hugeicons="ArrowDown01Icon"
        phosphor="CaretDownIcon"
        remixicon="RiArrowDownSLine"
        className="in-data-panel-open:rotate-180"
      />
    </CollapsibleTrigger>
  );
}

// Always mounted, so the one StepperList inside registers its steps while the panel is closed.
function StepperOverviewContent({
  ref,
  ...props
}: StepperOverviewContentProps) {
  const nodeRef = useNodeRef(useStepperOverviewNodes().panel, ref);

  return (
    <CollapsibleContent
      ref={nodeRef}
      data-slot="stepper-overview-content"
      {...props}
      keepMounted
    />
  );
}

export { StepperOverview, StepperOverviewTrigger, StepperOverviewContent };
export type {
  StepperOverviewProps,
  StepperOverviewTriggerProps,
  StepperOverviewContentProps,
  StepperOverviewOpenChangeDetails,
};
