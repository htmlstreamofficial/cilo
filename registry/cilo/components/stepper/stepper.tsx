"use client";

import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";

type StepperNavigation = "linear" | "any" | "none";
type StepperOrientation = "horizontal" | "vertical";
type StepperStepState = "current" | "completed" | "skipped" | "upcoming";
type StepperChangeReason = "trigger" | "next" | "prev" | "set" | "removed";

interface StepperLabels {
  list: string;
  current: string;
  completed: string;
  skipped: string;
  invalid: string;
}

interface StepperFacts {
  completed: boolean;
  skipped: boolean;
  optional: boolean;
  invalid: boolean;
  visited: boolean;
  disabled: boolean;
}

interface StepperStep extends StepperFacts {
  value: string;
  index: number;
  current: boolean;
  // null until the steps have registered (the server render and the first paint)
  reachable: boolean | null;
  state: StepperStepState;
}

interface StepperMoveOptions {
  focus?: boolean;
}

// A move the stepper made that landed under the arrival rule; trigger and event are the press
// behind a "trigger" move, so a part can tell the steps inside it.
interface StepperArrival {
  value: string;
  reason: StepperChangeReason;
  trigger: Element | null;
  event: Event | null;
}

// The words the core writes; Stepper's labels prop replaces any of them.
const STEPPER_LABELS: StepperLabels = {
  list: "Steps",
  current: "Current step",
  completed: "Completed",
  skipped: "Skipped",
  invalid: "Needs attention",
};

// A move the parent takes up later than this moves no focus: a declined value set afterwards by
// code must not pull focus, and a slower router leaves it on the trigger, which is harmless.
const ARRIVAL_TIMEOUT_MS = 3000;

const FACT_KEYS = [
  "completed",
  "skipped",
  "optional",
  "invalid",
  "visited",
  "disabled",
] as const;

interface RegisteredStep extends StepperFacts {
  id: string;
  value: string;
}

interface RegistryEntry extends RegisteredStep {
  node: HTMLElement | null;
}

// base: the committed value when it was armed; via: values asked for earlier from that base, which
// a router may commit first; input: the person's input count then; at: when.
type Arrival =
  | (StepperArrival & {
      base: string;
      via: string[];
      input: number;
      at: number;
    })
  | null;

// No input since the move and inside the timeout: the move may still take focus.
function isArrivalLive(armed: NonNullable<Arrival>, inputs: number) {
  return (
    armed.input === inputs && performance.now() - armed.at <= ARRIVAL_TIMEOUT_MS
  );
}

interface StepperActions {
  setValue: (value: string, options?: StepperMoveOptions) => void;
  next: (options?: StepperMoveOptions) => string | undefined;
  prev: (options?: StepperMoveOptions) => string | undefined;
  isReachable: (value: string) => boolean;
  move: (
    value: string,
    reason: StepperChangeReason,
    options?: StepperMoveOptions,
    press?: { trigger: Element; event: Event },
  ) => void;
  subscribe: (listener: (arrival: StepperArrival) => void) => () => void;
  register: (entry: RegistryEntry) => void;
  unregister: (id: string) => void;
  checkOrder: (id: string) => void;
  arrival: React.RefObject<Arrival>;
  inputs: React.RefObject<number>;
  rescue: React.RefObject<"item" | "panel" | "done" | null>;
  doneNode: React.RefObject<HTMLElement | null>;
}

interface StepperState {
  value: string;
  index: number;
  registered: RegisteredStep[];
  steps: StepperStep[];
  navigation: StepperNavigation;
  orientation: StepperOrientation;
  done: boolean;
  labels: StepperLabels;
}

interface StepperLatest {
  value: string;
  registered: RegisteredStep[];
  navigation: StepperNavigation;
  done: boolean;
  controlled: boolean;
  onValueChange: StepperBaseProps["onValueChange"];
}

const StepperActionsContext = React.createContext<StepperActions | null>(null);
const StepperStateContext = React.createContext<StepperState | null>(null);

interface StepperItemContextValue {
  step: StepperStep;
  descriptionIds: string[];
  addDescription: (id: string) => void;
  removeDescription: (id: string) => void;
}

const StepperItemContext = React.createContext<StepperItemContextValue | null>(
  null,
);

// True inside a StepperTrigger, so a description placed there stays out of the trigger's name.
const StepperTriggerContext = React.createContext(false);

const stepperTriggerVariants = cva(
  "flex min-h-11 items-center gap-2 text-start text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring data-locked:cursor-not-allowed data-disabled:cursor-not-allowed data-disabled:opacity-50",
);

const stepperHeadingVariants = cva("outline-none");

// soft fills the upcoming marker and the current one; invalid stacks on current so it wins there.
// ghost draws no frame, only the mark in its state's colour, for a glyph a block draws itself.
const stepperIndicatorVariants = cva(
  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        outline:
          "border data-current:border-primary data-current:outline-2 data-current:outline-offset-2 data-current:outline-primary data-completed:border-primary data-completed:bg-primary data-completed:text-primary-foreground data-invalid:border-destructive data-invalid:text-destructive",
        soft: "border border-transparent bg-muted text-foreground data-current:border-primary data-current:bg-primary data-current:text-primary-foreground data-current:outline-2 data-current:outline-offset-2 data-current:outline-primary data-completed:border-primary data-completed:bg-primary data-completed:text-primary-foreground data-invalid:border-destructive data-invalid:bg-destructive/10 data-invalid:text-destructive data-current:data-invalid:border-destructive data-current:data-invalid:bg-destructive/10 data-current:data-invalid:text-destructive",
        ghost:
          "border-none text-muted-foreground data-current:text-primary data-completed:text-primary data-invalid:text-destructive data-current:data-invalid:text-destructive",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

// status mutes an upcoming step's title and turns an invalid one destructive.
const stepperTitleVariants = cva("font-medium", {
  variants: {
    variant: {
      default: "",
      status:
        "data-[state=upcoming]:not-data-invalid:text-muted-foreground data-invalid:text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

// status turns an invalid step's description destructive; it is muted otherwise.
const stepperDescriptionVariants = cva("text-xs text-muted-foreground", {
  variants: {
    variant: {
      default: "",
      status: "data-invalid:text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

// dashed draws the same line as a dashed border; ghost keeps the place and draws nothing, for a
// line the block draws inside it.
const stepperSeparatorVariants = cva(
  "data-horizontal:min-w-4 data-horizontal:flex-1 data-vertical:ms-3.5 data-vertical:min-h-6",
  {
    variants: {
      variant: {
        solid:
          "bg-border data-resolved:bg-primary data-horizontal:h-px data-vertical:w-px",
        dashed:
          "border-dashed border-border data-resolved:border-primary data-horizontal:h-0 data-horizontal:border-t data-vertical:w-0 data-vertical:border-s",
        ghost: "data-horizontal:h-px data-vertical:w-px",
      },
    },
    defaultVariants: {
      variant: "solid",
    },
  },
);

function useStepperContexts() {
  const actions = React.useContext(StepperActionsContext);
  const state = React.useContext(StepperStateContext);
  if (!actions || !state)
    throw new Error("useStepper must be used within a <Stepper />");

  return { actions, state };
}

function useStepperItemContext() {
  const item = React.useContext(StepperItemContext);
  if (!item)
    throw new Error("useStepperItem must be used within a <StepperItem />");

  return item;
}

// mergeProps never merges refs, and Base UI's own ref merger is not public.
// Returns React 19's ref cleanup, so a consumer ref's own cleanup runs on detach.
function useComposedRef<T>(
  a: React.Ref<T> | undefined,
  b: React.Ref<T> | undefined,
): React.RefCallback<T> {
  return React.useCallback(
    (node: T | null) => {
      const cleanups = [a, b].map((ref) => {
        if (typeof ref === "function") {
          const cleanup = ref(node);

          return typeof cleanup === "function" ? cleanup : () => ref(null);
        }
        if (!ref) return undefined;
        const object = ref as React.RefObject<T | null>;
        object.current = node;

        return () => {
          object.current = null;
        };
      });

      return () => cleanups.forEach((cleanup) => cleanup?.());
    },
    [a, b],
  );
}

function stepState(step: StepperFacts, current: boolean): StepperStepState {
  if (current) return "current";
  if (step.completed) return "completed";
  if (step.skipped) return "skipped";

  return "upcoming";
}

// The access policy: done, disabled and "none" lock everything they touch, linear opens a
// step once every earlier enabled one is completed or skipped; Back is always allowed.
function isStepReachable(
  steps: readonly RegisteredStep[],
  index: number,
  currentIndex: number,
  navigation: StepperNavigation,
  done: boolean,
): boolean {
  const step = steps[index];
  if (!step || done || step.disabled || navigation === "none") return false;
  if (navigation === "any" || index <= currentIndex) return true;

  return steps
    .slice(0, index)
    .every(
      (earlier) => earlier.disabled || earlier.completed || earlier.skipped,
    );
}

function sameSteps(a: readonly RegisteredStep[], b: readonly RegisteredStep[]) {
  return (
    a.length === b.length &&
    a.every(
      (step, i) =>
        step.id === b[i]?.id &&
        step.value === b[i]?.value &&
        FACT_KEYS.every((key) => step[key] === b[i]?.[key]),
    )
  );
}

// Registered items in document order, so a keyed reorder re-numbers the steps.
function orderedSteps(entries: Iterable<RegistryEntry>): RegisteredStep[] {
  return [...entries]
    .sort((a, b) => {
      if (!a.node || !b.node || a.node === b.node) return 0;

      return a.node.compareDocumentPosition(b.node) &
        Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1;
    })
    .map(({ node: _node, ...step }) => step);
}

// The heading a panel or StepperDone owns; one inside a nested stepper's panel is that stepper's.
function ownHeading(container: HTMLElement | null | undefined) {
  if (!container) return undefined;

  return [
    ...container.querySelectorAll<HTMLElement>("[data-slot=stepper-heading]"),
  ].find(
    (heading) =>
      heading.closest(
        "[data-slot=stepper-content], [data-slot=stepper-done]",
      ) === container,
  );
}

// A link, a router Link (href or to), or what a function or a lazy server node may hide.
function mayNavigate(render: unknown): boolean {
  if (!React.isValidElement(render)) return true;
  const props = render.props as {
    href?: unknown;
    to?: unknown;
    render?: unknown;
  };

  return (
    render.type === "a" ||
    props.href !== undefined ||
    props.to !== undefined ||
    (props.render !== undefined && mayNavigate(props.render))
  );
}

type StepperBaseProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  onValueChange?: (
    value: string,
    details: { reason: StepperChangeReason },
  ) => void;
  navigation?: StepperNavigation;
  orientation?: StepperOrientation;
  done?: boolean;
  labels?: Partial<StepperLabels>;
};

type StepperProps = StepperBaseProps &
  (
    | { value: string; defaultValue?: never }
    | { defaultValue: string; value?: never }
  );

// A switch between controlled and uncontrolled is reported once per page.
let reportedMode = false;

function Stepper({
  value: valueProp,
  defaultValue,
  onValueChange,
  navigation = "linear",
  orientation = "horizontal",
  done = false,
  labels: labelsProp,
  className,
  ref,
  ...props
}: StepperProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const [registered, setRegistered] = React.useState<RegisteredStep[]>([]);
  const [, setVersion] = React.useState(0);
  const [controlled] = React.useState(valueProp !== undefined);
  const value = controlled ? (valueProp ?? internal) : internal;
  const switched = controlled !== (valueProp !== undefined);

  React.useEffect(() => {
    if (!switched || reportedMode) return;
    reportedMode = true;
    console.error(
      `Stepper: a stepper changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Its first render decides, as in Base UI: a value other than undefined makes it controlled for good.`,
    );
  }, [switched, controlled]);

  const entries = React.useRef(new Map<string, RegistryEntry>());
  const arrival = React.useRef<Arrival>(null);
  const inputs = React.useRef(0);
  const rescue = React.useRef<"item" | "panel" | "done" | null>(null);
  const lostItem = React.useRef<string | null>(null);
  const pending = React.useRef<{ value: string } | null>(null);
  const doneNode = React.useRef<HTMLElement | null>(null);
  const rootNode = React.useRef<HTMLDivElement | null>(null);
  const order = React.useRef<string[]>([]);
  const seen = React.useRef(new Set<string>());
  const reported = React.useRef(new Set<string>());
  const policyChecked = React.useRef<string | null>(null);
  const listeners = React.useRef(new Set<(arrival: StepperArrival) => void>());
  const staleCheck = React.useRef<{
    value: string;
    timer: ReturnType<typeof setTimeout>;
  } | null>(null);
  const wasDone = React.useRef(done);
  const latest = React.useRef<StepperLatest>({
    value,
    registered,
    navigation,
    done,
    controlled,
    onValueChange,
  });

  React.useLayoutEffect(() => {
    latest.current = {
      value,
      registered,
      navigation,
      done,
      controlled,
      onValueChange,
    };
  });

  const actions = React.useMemo<StepperActions>(() => {
    // The value the next call in this handler starts from, so setValue(x); next() lands after x.
    function current() {
      return pending.current?.value ?? latest.current.value;
    }

    function move(
      target: string,
      reason: StepperChangeReason,
      options?: StepperMoveOptions,
      press?: { trigger: Element; event: Event },
    ) {
      const now = latest.current;
      if (target === current()) return;
      if (options?.focus !== false) {
        const earlier = arrival.current;
        arrival.current = {
          value: target,
          reason,
          trigger: press?.trigger ?? null,
          event: press?.event ?? null,
          base: now.value,
          via:
            earlier?.base === now.value ? [...earlier.via, earlier.value] : [],
          input: inputs.current,
          at: performance.now(),
        };
      }

      // A controlled parent may decline, so its request lasts only until this task's microtasks.
      if (now.controlled) {
        const request = { value: target };
        pending.current = request;
        queueMicrotask(() => {
          if (pending.current === request) pending.current = null;
        });
      } else {
        now.value = target;
        setInternal(target);
      }
      now.onValueChange?.(target, { reason });
    }

    // Nothing while done or from a value no step has: there is no current step to leave.
    function step(direction: 1 | -1, options?: StepperMoveOptions) {
      const steps = latest.current.registered;
      const value = current();
      const index = steps.findIndex((s) => s.value === value);
      if (index < 0 || latest.current.done) return undefined;

      let i = index + direction;
      while (i >= 0 && i < steps.length && steps[i]?.disabled) i += direction;
      const target = steps[i]?.value;
      if (target !== undefined)
        move(target, direction === 1 ? "next" : "prev", options);

      return target;
    }

    return {
      setValue: (target, options) => move(target, "set", options),
      next: (options) => step(1, options),
      prev: (options) => step(-1, options),
      isReachable: (target) => {
        const now = latest.current;
        const index = now.registered.findIndex((s) => s.value === target);
        const currentIndex = now.registered.findIndex(
          (s) => s.value === current(),
        );

        return isStepReachable(
          now.registered,
          index,
          currentIndex,
          now.navigation,
          now.done,
        );
      },
      move,
      subscribe: (listener) => {
        listeners.current.add(listener);

        return () => {
          listeners.current.delete(listener);
        };
      },
      register: (entry) => {
        const previous = entries.current.get(entry.id);
        const changed =
          !previous ||
          previous.value !== entry.value ||
          previous.node !== entry.node ||
          FACT_KEYS.some((key) => previous[key] !== entry[key]);
        if (!changed) return;
        entries.current.set(entry.id, entry);
        setVersion((v) => v + 1);
      },
      unregister: (id) => {
        const entry = entries.current.get(id);
        if (entry?.node?.contains(document.activeElement)) {
          rescue.current = "item";
          lostItem.current = id;
        }
        if (entries.current.delete(id)) setVersion((v) => v + 1);
      },
      // A keyed move inside a child component re-registers nothing, so each item checks its place.
      checkOrder: (id) => {
        const at = order.current.indexOf(id);
        const node = entries.current.get(id)?.node;
        const after = entries.current.get(order.current[at + 1] ?? "")?.node;
        if (at < 0 || !node || !after) return;
        if (
          node.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_PRECEDING
        )
          setVersion((v) => v + 1);
      },
      arrival,
      inputs,
      rescue,
      doneNode,
    };
  }, []);

  // Counts the person's input, so an arrival the parent never took up expires on the next one.
  React.useEffect(() => {
    const count = () => {
      inputs.current += 1;
    };
    document.addEventListener("pointerdown", count, true);
    document.addEventListener("keydown", count, true);

    return () => {
      document.removeEventListener("pointerdown", count, true);
      document.removeEventListener("keydown", count, true);
    };
  }, []);

  // A stale-value report still waiting goes with the stepper.
  React.useEffect(
    () => () => {
      clearTimeout(staleCheck.current?.timer);
      staleCheck.current = null;
    },
    [],
  );

  // After every commit (items' effects have run): order the steps, follow a removed current
  // step, settle arrival and done focus, and report misuse.
  React.useLayoutEffect(() => {
    const next = orderedSteps(entries.current.values());
    const now = latest.current;
    pending.current = null;
    order.current = next.map((s) => s.id);

    // Landed (its panel took it) or moved elsewhere; a router's value still on its base, or on a
    // value asked for before it, may follow.
    const armed = arrival.current;
    if (
      armed &&
      (now.value === armed.value ||
        (now.value !== armed.base && !armed.via.includes(now.value)))
    ) {
      arrival.current = null;
      // The panel took focus in its own effect; the parts hear of it now (the overview closes).
      if (now.value === armed.value && isArrivalLive(armed, inputs.current)) {
        const { value: landed, reason, trigger, event } = armed;
        for (const listener of listeners.current)
          listener({ value: landed, reason, trigger, event });
      }
    }
    const lost = rescue.current;
    rescue.current = null;
    const lostId = lostItem.current;
    lostItem.current = null;

    const root = rootNode.current;
    const shownPanels = [
      ...(root?.querySelectorAll<HTMLElement>(
        "[data-slot=stepper-content]:not([hidden])",
      ) ?? []),
    ].filter((panel) => panel.closest("[data-slot=stepper]") === root);
    const triggerOf = (s: RegisteredStep | undefined) =>
      s
        ? entries.current
            .get(s.id)
            ?.node?.querySelector<HTMLElement>("[data-slot=stepper-trigger]")
        : undefined;
    const survives = (s: RegisteredStep | undefined) =>
      !!s && !s.disabled && next.some((n) => n.id === s.id);
    const neighbour = (at: number) =>
      registered.slice(0, at).reverse().find(survives) ??
      registered.slice(at + 1).find(survives);

    const wasPresent = registered.some((s) => s.value === now.value);
    const isPresent = next.some((s) => s.value === now.value);
    if (wasPresent && !isPresent) {
      const survivor = neighbour(
        registered.findIndex((s) => s.value === now.value),
      );
      // A panel left mounted for the removed value still holds focus until the move hides it.
      const panelFocused = shownPanels.some((panel) =>
        panel.contains(document.activeElement),
      );
      // Focus stays put unless it sat in the removed step: then its panel or trigger takes over.
      if (survivor) {
        actions.move(survivor.value, "removed", {
          focus: lost === "panel" || panelFocused,
        });
        if (lost === "item") triggerOf(survivor)?.focus();
      }
    } else if (lost === "item" && lostId) {
      // A removed step that was not current held focus: its nearest survivor's trigger takes it.
      const at = registered.findIndex((s) => s.id === lostId);
      const current = next.find((s) => s.value === now.value);
      triggerOf((at < 0 ? undefined : neighbour(at)) ?? current)?.focus();
    } else if (lost === "panel" && !now.done) {
      // An outside change hid the panel that held focus (no arrival took it): the shown one does.
      const active = document.activeElement;
      const panel = shownPanels[0];
      if (
        !active ||
        active === document.body ||
        active.closest("[data-slot=stepper-content][hidden]")
      )
        (
          ownHeading(panel) ??
          panel ??
          triggerOf(next.find((s) => s.value === now.value))
        )?.focus();
    }

    const counts = new Map<string, number>();
    for (const s of next) counts.set(s.value, (counts.get(s.value) ?? 0) + 1);
    for (const [v, count] of counts) {
      seen.current.add(v);
      if (count > 1 && !reported.current.has(`duplicate:${v}`)) {
        reported.current.add(`duplicate:${v}`);
        console.error(`Stepper: two steps share the value "${v}"`);
      }
    }

    // Reported once registration settles: a step mounted a commit later is not a stale value.
    const missing =
      next.length > 0 &&
      !isPresent &&
      !seen.current.has(now.value) &&
      !reported.current.has(`stale:${now.value}`);
    if (!missing || staleCheck.current?.value !== now.value) {
      clearTimeout(staleCheck.current?.timer);
      staleCheck.current = null;
    }
    if (missing && !staleCheck.current) {
      const value = now.value;
      const timer = setTimeout(() => {
        staleCheck.current = null;
        if (seen.current.has(value)) return;
        reported.current.add(`stale:${value}`);
        console.error(`Stepper: no step has the value "${value}"`);
      }, 0);
      staleCheck.current = { value, timer };
    }

    // Checked when the value lands on a step, so a block clearing an earlier step's completed
    // from a later one (a revision) is not a skip past a locked step.
    const index = next.findIndex((s) => s.value === now.value);
    if (index >= 0 && !now.done && policyChecked.current !== now.value) {
      policyChecked.current = now.value;
      const unresolved = next
        .slice(0, index)
        .some((s) => !s.disabled && !s.completed && !s.skipped);
      if (now.navigation === "linear" && unresolved)
        console.error(
          `Stepper: current step "${now.value}" is not reachable under linear navigation`,
        );
    }

    if (
      registered.length > 0 &&
      next.length === 0 &&
      !now.done &&
      !reported.current.has("empty")
    ) {
      reported.current.add("empty");
      console.error(
        "Stepper: every step unregistered; keep StepperList mounted and hide it with CSS",
      );
    }

    if (done && !wasDone.current) {
      // From inside the stepper (a Finish, a panel that went away) or nowhere: a done that a load
      // sets while the person works elsewhere leaves their focus alone.
      const active = document.activeElement;
      const node = doneNode.current;
      if (!active || active === document.body || root?.contains(active))
        (ownHeading(node) ?? node)?.focus();
    } else if (!done && wasDone.current && lost === "done") {
      // StepperDone took the focus with it: the current step's heading, panel or trigger takes it.
      const active = document.activeElement;
      const panel = shownPanels[0];
      if (!active || active === document.body)
        (
          ownHeading(panel) ??
          panel ??
          triggerOf(next.find((s) => s.value === now.value))
        )?.focus();
    }
    wasDone.current = done;

    if (!sameSteps(next, registered)) setRegistered(next);
  });

  // Per key, so a wrapper forwarding an unset label keeps the default word.
  const labels = React.useMemo<StepperLabels>(
    () => ({
      list: labelsProp?.list ?? STEPPER_LABELS.list,
      current: labelsProp?.current ?? STEPPER_LABELS.current,
      completed: labelsProp?.completed ?? STEPPER_LABELS.completed,
      skipped: labelsProp?.skipped ?? STEPPER_LABELS.skipped,
      invalid: labelsProp?.invalid ?? STEPPER_LABELS.invalid,
    }),
    [
      labelsProp?.list,
      labelsProp?.current,
      labelsProp?.completed,
      labelsProp?.skipped,
      labelsProp?.invalid,
    ],
  );

  const state = React.useMemo<StepperState>(() => {
    const index = registered.findIndex((s) => s.value === value);
    const steps = registered.map((s, i) => {
      const current = !done && i === index;

      return {
        ...s,
        index: i,
        current,
        reachable: isStepReachable(registered, i, index, navigation, done),
        state: stepState(s, current),
      };
    });

    return {
      value,
      index,
      registered,
      steps: steps.map(({ id: _id, ...s }) => s),
      navigation,
      orientation,
      done,
      labels,
    };
  }, [value, registered, navigation, orientation, done, labels]);

  const composedRef = useComposedRef(ref, rootNode);

  return (
    <StepperActionsContext.Provider value={actions}>
      <StepperStateContext.Provider value={state}>
        <div
          ref={composedRef}
          data-slot="stepper"
          data-orientation={orientation}
          data-navigation={navigation}
          data-done={done ? "" : undefined}
          className={cn(
            "group/stepper flex gap-6 data-horizontal:flex-col",
            className,
          )}
          {...props}
        />
      </StepperStateContext.Provider>
    </StepperActionsContext.Provider>
  );
}

function StepperList({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"ol">) {
  const { state } = useStepperContexts();

  return (
    <ol
      data-slot="stepper-list"
      data-orientation={state.orientation}
      aria-label={ariaLabel ?? state.labels.list}
      className={cn(
        "flex min-w-0 gap-2 data-horizontal:flex-row data-horizontal:items-center data-vertical:flex-col",
        className,
      )}
      {...props}
    />
  );
}

interface StepperItemProps extends React.ComponentProps<"li"> {
  value: string;
  completed?: boolean;
  skipped?: boolean;
  optional?: boolean;
  invalid?: boolean;
  visited?: boolean;
  disabled?: boolean;
}

function StepperItem({
  value,
  completed = false,
  skipped = false,
  optional = false,
  invalid = false,
  visited = false,
  disabled = false,
  className,
  ref,
  ...props
}: StepperItemProps) {
  const { actions, state } = useStepperContexts();
  const id = React.useId();
  const node = React.useRef<HTMLLIElement | null>(null);
  const [descriptionIds, setDescriptionIds] = React.useState<string[]>([]);

  React.useLayoutEffect(() => {
    actions.register({
      id,
      value,
      completed,
      skipped,
      optional,
      invalid,
      visited,
      disabled,
      node: node.current,
    });
  }, [
    actions,
    id,
    value,
    completed,
    skipped,
    optional,
    invalid,
    visited,
    disabled,
  ]);

  React.useLayoutEffect(() => () => actions.unregister(id), [actions, id]);

  React.useLayoutEffect(() => actions.checkOrder(id));

  const index = state.registered.findIndex((s) => s.id === id);
  const current = !state.done && value === state.value;
  const facts = { completed, skipped, optional, invalid, visited, disabled };
  const step: StepperStep = {
    ...facts,
    value,
    index,
    current,
    reachable:
      index < 0
        ? null
        : isStepReachable(
            state.registered,
            index,
            state.index,
            state.navigation,
            state.done,
          ),
    state: stepState(facts, current),
  };
  const locked =
    state.navigation !== "none" && !disabled && step.reachable === false;

  const addDescription = React.useCallback(
    (descriptionId: string) =>
      setDescriptionIds((ids) => [...ids, descriptionId]),
    [],
  );
  const removeDescription = React.useCallback(
    (descriptionId: string) =>
      setDescriptionIds((ids) => ids.filter((d) => d !== descriptionId)),
    [],
  );

  const composedRef = useComposedRef(ref, node);

  return (
    <StepperItemContext.Provider
      value={{ step, descriptionIds, addDescription, removeDescription }}
    >
      <li
        ref={composedRef}
        data-slot="stepper-item"
        data-state={step.state}
        data-current={current ? "" : undefined}
        data-completed={completed ? "" : undefined}
        data-skipped={skipped ? "" : undefined}
        data-optional={optional ? "" : undefined}
        data-invalid={invalid ? "" : undefined}
        data-visited={visited ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        data-locked={locked ? "" : undefined}
        data-orientation={state.orientation}
        className={cn(
          "group/stepper-item flex gap-2 data-horizontal:items-center data-horizontal:not-last:flex-1 data-vertical:flex-col",
          className,
        )}
        {...props}
      />
    </StepperItemContext.Provider>
  );
}

function StepperTrigger({
  className,
  render,
  children,
  ref,
  "aria-describedby": describedBy,
  ...props
}: useRender.ComponentProps<"button">) {
  const { actions, state } = useStepperContexts();
  const { step, descriptionIds } = useStepperItemContext();
  const interactive = state.navigation !== "none";
  // Disabled and done are known before the steps register, so the server markup holds no link.
  const unreachable =
    interactive && (step.disabled || state.done || step.reachable === false);
  const locked = interactive && step.reachable === false && !step.disabled;
  // An unreachable step drops a render that may navigate, and keeps any other without its onClick.
  const ownRender = !interactive
    ? undefined
    : !unreachable
      ? render
      : render && !mayNavigate(render)
        ? React.cloneElement(
            render as React.ReactElement<{ onClick?: unknown }>,
            { onClick: undefined },
          )
        : undefined;
  // Only a button gets type="button"; a function render writes its own, a link takes none.
  const tag =
    ownRender === undefined
      ? interactive && "button"
      : React.isValidElement(ownRender) && ownRender.type;
  // A focused trigger that turns from a link into a locked button (or back) is a new node.
  const held = React.useRef(false);
  const keepFocus = React.useCallback((node: HTMLButtonElement | null) => {
    if (node && held.current) {
      held.current = false;
      const active = document.activeElement;
      if (!active || active === document.body) node.focus();
    }

    return () => {
      held.current = !!node?.contains(document.activeElement);
    };
  }, []);
  const composedRef = useComposedRef(ref, keepFocus);
  const describedByIds = [
    ...new Set([
      ...(describedBy?.split(/\s+/) ?? []),
      ...(interactive ? descriptionIds : []),
    ]),
  ].filter(Boolean);

  const status = [
    !interactive && step.current ? state.labels.current : undefined,
    step.invalid
      ? state.labels.invalid
      : step.completed
        ? state.labels.completed
        : step.skipped
          ? state.labels.skipped
          : undefined,
  ]
    .filter(Boolean)
    .join(", ");

  const element = useRender({
    defaultTagName: interactive ? "button" : "span",
    render: ownRender,
    ref: composedRef,
    props: mergeProps<"button">(
      {
        type: tag === "button" ? "button" : undefined,
        "aria-current": step.current ? "step" : undefined,
        "aria-disabled": unreachable ? true : undefined,
        "aria-describedby":
          describedByIds.length > 0 ? describedByIds.join(" ") : undefined,
        "data-locked": locked ? "" : undefined,
        // Under none nothing announces a disabled step, so it is not dimmed either.
        "data-disabled": interactive && step.disabled ? "" : undefined,
        className: cn(stepperTriggerVariants(), className),
        children: (
          <>
            {children}
            {status ? <span className="sr-only"> {status}</span> : null}
          </>
        ),
      } as React.ComponentProps<"button">,
      props,
      {
        // Rightmost, so it runs first and keeps the consumer's handlers off a locked step.
        onClick: (event) => {
          if (!interactive) return;
          if (!actions.isReachable(step.value)) {
            event.preventDefault();
            event.preventBaseUIHandler();
            return;
          }
          // A modified click or a target opens the link elsewhere; this tab keeps its step.
          const link: Element = event.currentTarget;
          if (
            link instanceof HTMLAnchorElement &&
            link.href &&
            (event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              (link.target !== "" && link.target !== "_self"))
          )
            return;
          if (!step.current)
            actions.move(step.value, "trigger", undefined, {
              trigger: event.currentTarget,
              event: event.nativeEvent,
            });
        },
      },
    ),
    state: { slot: "stepper-trigger" },
  });

  return (
    <StepperTriggerContext.Provider value>
      {element}
    </StepperTriggerContext.Provider>
  );
}

type StepperIndicatorProps = React.ComponentProps<"span"> &
  VariantProps<typeof stepperIndicatorVariants>;

function StepperIndicator({
  className,
  variant = "outline",
  children,
  ...props
}: StepperIndicatorProps) {
  const { step } = useStepperItemContext();
  const invalid = step.invalid;
  const completed = !invalid && step.completed;
  const skipped = !invalid && !completed && step.skipped;

  return (
    <span
      data-slot="stepper-indicator"
      data-variant={variant}
      aria-hidden="true"
      data-invalid={invalid ? "" : undefined}
      data-completed={completed ? "" : undefined}
      data-skipped={skipped ? "" : undefined}
      data-current={step.current ? "" : undefined}
      className={cn(stepperIndicatorVariants({ variant }), className)}
      {...props}
    >
      {children !== undefined && children !== null && children !== false ? (
        children
      ) : invalid ? (
        <IconPlaceholder
          lucide="CircleAlertIcon"
          tabler="IconAlertCircle"
          hugeicons="AlertCircleIcon"
          phosphor="WarningCircleIcon"
          remixicon="RiErrorWarningLine"
        />
      ) : completed ? (
        <IconPlaceholder
          lucide="CheckIcon"
          tabler="IconCheck"
          hugeicons="Tick02Icon"
          phosphor="CheckIcon"
          remixicon="RiCheckLine"
        />
      ) : skipped ? (
        <IconPlaceholder
          lucide="MinusIcon"
          tabler="IconMinus"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          remixicon="RiSubtractLine"
        />
      ) : step.index >= 0 ? (
        step.index + 1
      ) : null}
    </span>
  );
}

type StepperTitleProps = React.ComponentProps<"span"> &
  VariantProps<typeof stepperTitleVariants>;

function StepperTitle({
  className,
  variant = "default",
  ...props
}: StepperTitleProps) {
  // Outside an item (a heading of a block's own) the title carries no step state.
  const step = React.useContext(StepperItemContext)?.step;

  return (
    <span
      data-slot="stepper-title"
      data-variant={variant}
      data-state={step?.state}
      data-invalid={step?.invalid ? "" : undefined}
      className={cn(stepperTitleVariants({ variant }), className)}
      {...props}
    />
  );
}

type StepperDescriptionProps = React.ComponentProps<"span"> &
  VariantProps<typeof stepperDescriptionVariants>;

function StepperDescription({
  className,
  variant = "default",
  id: idProp,
  ...props
}: StepperDescriptionProps) {
  const { state } = useStepperContexts();
  const { step, addDescription, removeDescription } = useStepperItemContext();
  const inTrigger = React.useContext(StepperTriggerContext);
  const generated = React.useId();
  const id = idProp ?? generated;

  React.useLayoutEffect(() => {
    addDescription(id);

    return () => removeDescription(id);
  }, [addDescription, removeDescription, id]);

  // Inside an interactive trigger it would join the name; aria-describedby still reads it.
  return (
    <span
      id={id}
      aria-hidden={inTrigger && state.navigation !== "none" ? true : undefined}
      data-slot="stepper-description"
      data-variant={variant}
      data-invalid={step.invalid ? "" : undefined}
      className={cn(stepperDescriptionVariants({ variant }), className)}
      {...props}
    />
  );
}

type StepperSeparatorProps = React.ComponentProps<"div"> &
  VariantProps<typeof stepperSeparatorVariants>;

function StepperSeparator({
  className,
  variant = "solid",
  ...props
}: StepperSeparatorProps) {
  const { state } = useStepperContexts();
  const { step } = useStepperItemContext();

  return (
    <div
      data-slot="stepper-separator"
      data-variant={variant}
      aria-hidden="true"
      data-orientation={state.orientation}
      data-invalid={step.invalid ? "" : undefined}
      data-resolved={
        !step.invalid && (step.completed || step.skipped) ? "" : undefined
      }
      data-skipped={
        !step.invalid && step.skipped && !step.completed ? "" : undefined
      }
      className={cn(stepperSeparatorVariants({ variant }), className)}
      {...props}
    />
  );
}

interface StepperContentProps extends React.ComponentProps<"div"> {
  value: string;
  keepMounted?: boolean;
}

function StepperContent({
  value,
  keepMounted = false,
  className,
  ref,
  ...props
}: StepperContentProps) {
  const { actions, state } = useStepperContexts();
  const node = React.useRef<HTMLDivElement | null>(null);
  const shown = !state.done && value === state.value;

  // Arrival: only a move the stepper made (a trigger, setValue, next, prev) focuses the panel;
  // the root settles the arrival after this effect.
  React.useLayoutEffect(() => {
    const armed = actions.arrival.current;
    if (!shown || armed?.value !== value) return;
    if (!isArrivalLive(armed, actions.inputs.current)) return;
    (ownHeading(node.current) ?? node.current)?.focus();
  }, [actions, shown, value]);

  // Focus inside the shown panel as it hides: the root hands it to the step shown next.
  React.useLayoutEffect(() => {
    const panel = node.current;

    return () => {
      if (shown && panel?.contains(document.activeElement))
        actions.rescue.current ??= "panel";
    };
  }, [actions, shown]);

  // An unmounting panel leaves the DOM before that cleanup runs; its ref detaches first.
  const watch = React.useCallback(
    (element: HTMLDivElement | null) => () => {
      if (element?.contains(document.activeElement))
        actions.rescue.current ??= "panel";
    },
    [actions],
  );
  const composedRef = useComposedRef(useComposedRef(ref, node), watch);
  if (!shown && !keepMounted) return null;

  return (
    <div
      ref={composedRef}
      data-slot="stepper-content"
      data-state={shown ? "current" : "hidden"}
      tabIndex={-1}
      hidden={!shown}
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

function StepperHeading({
  className,
  render,
  ...props
}: useRender.ComponentProps<"h2">) {
  return useRender({
    defaultTagName: "h2",
    render,
    props: mergeProps<"h2">(
      { tabIndex: -1, className: cn(stepperHeadingVariants(), className) },
      props,
    ),
    state: { slot: "stepper-heading" },
  });
}

function StepperDone({
  className,
  ref,
  ...props
}: React.ComponentProps<"div">) {
  const { actions, state } = useStepperContexts();
  // Detached before the node leaves the DOM: focus inside goes to the current step on un-done.
  const watch = React.useCallback(
    (node: HTMLDivElement | null) => () => {
      if (node?.contains(document.activeElement))
        actions.rescue.current ??= "done";
    },
    [actions],
  );
  const composedRef = useComposedRef(
    useComposedRef(ref, actions.doneNode),
    watch,
  );
  if (!state.done) return null;

  return (
    <div
      ref={composedRef}
      data-slot="stepper-done"
      tabIndex={-1}
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

function useStepper() {
  const { actions, state } = useStepperContexts();
  const count = state.steps.length;
  const enabled = (s: StepperStep) => !s.disabled;
  // Read from this render's state, so a block may call it while rendering.
  const isReachable = React.useCallback(
    (target: string) =>
      isStepReachable(
        state.registered,
        state.registered.findIndex((s) => s.value === target),
        state.index,
        state.navigation,
        state.done,
      ),
    [state],
  );

  return {
    value: state.value,
    index: state.index,
    count,
    steps: state.steps,
    // The ends next() and prev() stop at: disabled steps past them do not count.
    isFirst:
      state.index < 0 || !state.steps.slice(0, state.index).some(enabled),
    isLast: count > 0 && !state.steps.slice(state.index + 1).some(enabled),
    navigation: state.navigation,
    orientation: state.orientation,
    done: state.done,
    setValue: actions.setValue,
    next: actions.next,
    prev: actions.prev,
    isReachable,
  };
}

// For the component's parts and blocks: runs after a move the stepper made lands under the arrival
// rule (no new input, inside the timeout), once the new panel has taken focus.
function useStepperArrival(listener: (arrival: StepperArrival) => void) {
  const { actions } = useStepperContexts();
  const latestListener = React.useRef(listener);

  React.useLayoutEffect(() => {
    latestListener.current = listener;
  });

  React.useLayoutEffect(
    () => actions.subscribe((arrival) => latestListener.current(arrival)),
    [actions],
  );
}

function useStepperItem(): StepperStep & { descriptionIds: string[] } {
  const { step, descriptionIds } = useStepperItemContext();

  return { ...step, descriptionIds };
}

export {
  STEPPER_LABELS,
  Stepper,
  StepperList,
  StepperItem,
  StepperTrigger,
  StepperIndicator,
  stepperIndicatorVariants,
  StepperTitle,
  stepperTitleVariants,
  StepperDescription,
  stepperDescriptionVariants,
  StepperSeparator,
  stepperSeparatorVariants,
  StepperContent,
  StepperHeading,
  StepperDone,
  useStepper,
  useStepperArrival,
  useStepperItem,
};
export type {
  StepperProps,
  StepperItemProps,
  StepperContentProps,
  StepperIndicatorProps,
  StepperTitleProps,
  StepperDescriptionProps,
  StepperSeparatorProps,
  StepperLabels,
  StepperStep,
  StepperStepState,
  StepperNavigation,
  StepperOrientation,
  StepperChangeReason,
  StepperMoveOptions,
  StepperArrival,
};
