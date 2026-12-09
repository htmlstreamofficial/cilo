"use client";

import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

type NumberFieldStepperOrientation = "vertical" | "horizontal";
type NumberFieldStepperAlign = "inline-end" | "inline-start";
type StepperLook = Pick<
  React.ComponentProps<typeof InputGroupButton>,
  "variant" | "size"
>;

interface NumberFieldLabels {
  increment: string;
  decrement: string;
  roleDescription: string;
}

type NumberFieldProps = NumberFieldPrimitive.Root.Props & {
  labels?: Partial<NumberFieldLabels>;
};
type NumberFieldDecrementProps = NumberFieldPrimitive.Decrement.Props &
  StepperLook;
type NumberFieldIncrementProps = NumberFieldPrimitive.Increment.Props &
  StepperLook;
type NumberFieldStepperProps = useRender.ComponentProps<"div"> & {
  orientation?: NumberFieldStepperOrientation;
  align?: NumberFieldStepperAlign;
};

interface NumberFieldContextValue {
  labels: NumberFieldLabels;
}

// The words the component writes; NumberField's labels prop replaces any of them.
const NUMBER_FIELD_LABELS: NumberFieldLabels = {
  increment: "Increase",
  decrement: "Decrease",
  roleDescription: "Number field",
};

const NumberFieldContext = React.createContext<NumberFieldContextValue>({
  labels: NUMBER_FIELD_LABELS,
});
// The enclosing stepper column's orientation; undefined for a stepper outside one.
const NumberFieldStepperContext = React.createContext<
  NumberFieldStepperOrientation | undefined
>(undefined);

// The steppers draw the column's divider themselves, so it beats the stock Button's own border.
const numberFieldButtonVariants = cva("aria-disabled:opacity-50", {
  variants: {
    orientation: {
      vertical:
        "h-auto flex-1 rounded-none border-0 not-last:border-b border-inherit [&_svg:not([class*='size-'])]:size-3",
      horizontal:
        "h-auto rounded-none border-0 not-last:border-e border-inherit [&_svg:not([class*='size-'])]:size-3",
    },
  },
});

// The column's line faces the input, so it follows the column's align.
const numberFieldStepperVariants = cva("flex self-stretch border-inherit", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row",
    },
    align: {
      "inline-end": "order-last border-s",
      "inline-start": "order-first border-e",
    },
  },
  defaultVariants: {
    orientation: "vertical",
    align: "inline-end",
  },
});

function NumberField({
  className,
  labels: labelsProp,
  ...props
}: NumberFieldProps) {
  // Per key, so a wrapper forwarding an unset label keeps the default word.
  const context = React.useMemo<NumberFieldContextValue>(
    () => ({
      labels: {
        increment: labelsProp?.increment ?? NUMBER_FIELD_LABELS.increment,
        decrement: labelsProp?.decrement ?? NUMBER_FIELD_LABELS.decrement,
        roleDescription:
          labelsProp?.roleDescription ?? NUMBER_FIELD_LABELS.roleDescription,
      },
    }),
    [labelsProp?.increment, labelsProp?.decrement, labelsProp?.roleDescription],
  );

  // A field nested in another's stepper column starts outside any column.
  return (
    <NumberFieldContext.Provider value={context}>
      <NumberFieldStepperContext.Provider value={undefined}>
        <NumberFieldPrimitive.Root
          data-slot="number-field"
          className={cn(className)}
          {...props}
        />
      </NumberFieldStepperContext.Provider>
    </NumberFieldContext.Provider>
  );
}

// Base UI marks a group disabled by the field, a Field or a Fieldset data-disabled="",
// which the styles' addon dim ([data-disabled=true]) never matches, so it becomes "true".
function NumberFieldGroupFrame({
  render,
  state,
  ref,
  "data-disabled": dataDisabled,
  ...props
}: useRender.ComponentProps<"div", NumberFieldPrimitive.Group.State> & {
  state: NumberFieldPrimitive.Group.State;
  "data-disabled"?: string;
}) {
  return useRender({
    render:
      typeof render === "function"
        ? (renderProps) => render(renderProps, state)
        : render,
    ref,
    props: {
      ...props,
      "data-disabled": dataDisabled === "" ? "true" : dataDisabled,
    },
  });
}

function NumberFieldGroup({
  className,
  render = <InputGroup />,
  ...props
}: NumberFieldPrimitive.Group.Props) {
  return (
    <NumberFieldPrimitive.Group
      render={(groupProps, state) => (
        <NumberFieldGroupFrame render={render} state={state} {...groupProps} />
      )}
      className={cn(
        "has-[>[data-slot=number-field-stepper]]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}

function NumberFieldInput({
  className,
  render = <InputGroupInput />,
  ...props
}: NumberFieldPrimitive.Input.Props) {
  const { labels } = React.useContext(NumberFieldContext);

  return (
    <NumberFieldPrimitive.Input
      render={render}
      aria-roledescription={labels.roleDescription}
      className={cn("tabular-nums", className)}
      {...props}
    />
  );
}

// focusableWhenDisabled keeps a stepper at its bound aria-disabled, not natively
// disabled, which would dim the whole group in the styles that read has-disabled.
function NumberFieldDecrement({
  className,
  children,
  variant = "ghost",
  size = "icon-xs",
  render,
  "aria-label": ariaLabel,
  ...props
}: NumberFieldDecrementProps) {
  const { labels } = React.useContext(NumberFieldContext);
  const orientation = React.useContext(NumberFieldStepperContext);

  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-field-decrement"
      aria-label={ariaLabel ?? labels.decrement}
      render={
        render ?? (
          <InputGroupButton
            variant={variant}
            size={size}
            focusableWhenDisabled
          />
        )
      }
      className={cn(numberFieldButtonVariants({ orientation }), className)}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="MinusIcon"
          tabler="IconMinus"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          remixicon="RiSubtractLine"
        />
      )}
    </NumberFieldPrimitive.Decrement>
  );
}

function NumberFieldIncrement({
  className,
  children,
  variant = "ghost",
  size = "icon-xs",
  render,
  "aria-label": ariaLabel,
  ...props
}: NumberFieldIncrementProps) {
  const { labels } = React.useContext(NumberFieldContext);
  const orientation = React.useContext(NumberFieldStepperContext);

  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-field-increment"
      aria-label={ariaLabel ?? labels.increment}
      render={
        render ?? (
          <InputGroupButton
            variant={variant}
            size={size}
            focusableWhenDisabled
          />
        )
      }
      className={cn(numberFieldButtonVariants({ orientation }), className)}
      {...props}
    >
      {children ?? (
        <IconPlaceholder
          lucide="PlusIcon"
          tabler="IconPlus"
          hugeicons="PlusSignIcon"
          phosphor="PlusIcon"
          remixicon="RiAddLine"
        />
      )}
    </NumberFieldPrimitive.Increment>
  );
}

// A flush column of steppers at one inline edge of the group; its borders inherit the group's colour.
function NumberFieldStepper({
  className,
  orientation = "vertical",
  align = "inline-end",
  render,
  ...props
}: NumberFieldStepperProps) {
  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          numberFieldStepperVariants({ orientation, align }),
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "number-field-stepper",
      orientation,
      align,
    },
  });

  return (
    <NumberFieldStepperContext.Provider value={orientation}>
      {element}
    </NumberFieldStepperContext.Provider>
  );
}

export {
  NUMBER_FIELD_LABELS,
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  numberFieldButtonVariants,
  NumberFieldStepper,
  numberFieldStepperVariants,
};
export type {
  NumberFieldProps,
  NumberFieldDecrementProps,
  NumberFieldIncrementProps,
  NumberFieldStepperProps,
  NumberFieldLabels,
  NumberFieldStepperOrientation,
  NumberFieldStepperAlign,
};
