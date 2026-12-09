"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperDone,
  StepperHeading,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  useStepper,
} from "@/components/ui/cilo/stepper/stepper";

type Setting = {
  name: string;
  value: string;
};

// A section on another plan carries only why it is unavailable: it never opens a panel.
type Section = {
  value: string;
  title: string;
  summary?: string;
  settings?: Setting[];
  unavailable?: string;
};

const STORE_DOMAIN = "shop.example.com";
const STORE_URL = `https://${STORE_DOMAIN}`;

const SECTIONS: Section[] = [
  {
    value: "business",
    title: "Business info",
    summary: "How your store appears to customers and on receipts.",
    settings: [
      { name: "Store name", value: "Northwind Goods" },
      { name: "Contact email", value: `hello@${STORE_DOMAIN}` },
      { name: "Address", value: "214 Alder St, Portland, OR" },
    ],
  },
  {
    value: "payments",
    title: "Payments",
    summary: "How customers pay and when you get paid.",
    settings: [
      { name: "Methods", value: "Cards and bank transfers" },
      { name: "Payouts", value: "Every Monday" },
      { name: "Currency", value: "USD" },
    ],
  },
  {
    value: "shipping",
    title: "Shipping",
    summary: "Where you ship and what it costs.",
    settings: [
      { name: "Ships from", value: "Portland, OR" },
      { name: "Zones", value: "United States and Canada" },
      { name: "Rates", value: "Free over $50, otherwise $6.95" },
    ],
  },
  {
    value: "gift-cards",
    title: "Gift cards",
    unavailable: "Available on the Plus plan",
  },
  {
    value: "taxes",
    title: "Taxes",
    summary: "How sales tax is collected at checkout.",
    settings: [
      { name: "Collection", value: "Automatic for US states" },
      { name: "Prices", value: "Tax added at checkout" },
    ],
  },
];

// Only these count toward opening the store; an unavailable section never blocks it.
const OPEN_SECTIONS = SECTIONS.filter((section) => !section.unavailable);

const SECTION_LIST = new Intl.ListFormat("en", {
  style: "long",
  type: "conjunction",
});

// After the current section first, then from the top; the current one never counts.
function nextOpen(from: string, confirmed: Record<string, boolean>) {
  const at = OPEN_SECTIONS.findIndex((section) => section.value === from);
  const order = [...OPEN_SECTIONS.slice(at + 1), ...OPEN_SECTIONS.slice(0, at)];

  return order.find((section) => !confirmed[section.value]);
}

function SectionFooter({
  completed,
  onConfirm,
}: {
  completed: Record<string, boolean>;
  onConfirm: (value: string, last: boolean) => void;
}) {
  const { value, isFirst, isLast, prev, next, setValue } = useStepper();
  const confirmed = !!completed[value];

  return (
    <div className="flex flex-wrap justify-between gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          tabler="IconChevronLeft"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          remixicon="RiArrowLeftSLine"
          data-icon="inline-start"
          className="rtl:rotate-180"
        />
        Back
      </Button>
      <div className="ms-auto flex flex-wrap gap-2">
        <Button
          disabled={confirmed}
          onClick={() => {
            const target = nextOpen(value, { ...completed, [value]: true });
            onConfirm(value, !target);
            if (target) setValue(target.value);
          }}
        >
          {confirmed ? "This step is completed" : "Complete step"}
        </Button>
        <Button variant="outline" disabled={isLast} onClick={() => next()}>
          Next
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
            data-icon="inline-end"
            className="rtl:rotate-180"
          />
        </Button>
      </div>
    </div>
  );
}

function OpenStoreBar({
  left,
  onOpen,
  buttonRef,
}: {
  left: Section[];
  onOpen: () => void;
  buttonRef: React.Ref<HTMLButtonElement>;
}) {
  const reasonId = React.useId();

  return (
    <div className="flex flex-col items-start gap-3 border-t pt-6 md:flex-row md:items-center md:justify-between">
      <p id={reasonId} className="text-sm text-muted-foreground">
        {left.length > 0
          ? `Confirm ${SECTION_LIST.format(left.map((section) => section.title))} to open your store.`
          : "Every section is confirmed. Your store is ready to open."}
      </p>
      <Button
        ref={buttonRef}
        disabled={left.length > 0}
        aria-describedby={reasonId}
        onClick={onOpen}
      >
        Open store
      </Button>
    </div>
  );
}

function GatedFinishStepper() {
  const isMobile = useIsMobile();
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});
  const [done, setDone] = React.useState(false);
  const openStore = React.useRef<HTMLButtonElement>(null);
  const focusOpenStore = React.useRef(false);
  const left = OPEN_SECTIONS.filter((section) => !completed[section.value]);

  // The last confirm moves no step, so the finish it unlocks takes the focus.
  React.useEffect(() => {
    if (!focusOpenStore.current || left.length > 0) return;
    focusOpenStore.current = false;
    openStore.current?.focus();
  }, [left.length]);

  return (
    <Stepper
      defaultValue={SECTIONS[0]!.value}
      navigation="any"
      orientation={isMobile ? "vertical" : "horizontal"}
      done={done}
      className="flex-col"
    >
      <StepperList>
        {SECTIONS.map((section, i) => (
          <StepperItem
            key={section.value}
            value={section.value}
            completed={completed[section.value]}
            disabled={!!section.unavailable}
          >
            <StepperTrigger>
              <StepperIndicator variant="soft" />
              <span className="flex flex-col">
                <StepperTitle>{section.title}</StepperTitle>
                {section.unavailable ? (
                  <StepperDescription>{section.unavailable}</StepperDescription>
                ) : null}
              </span>
            </StepperTrigger>
            {i < SECTIONS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      {OPEN_SECTIONS.map((section) => (
        <StepperContent
          key={section.value}
          value={section.value}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <StepperHeading className="font-medium">
              {section.title}
            </StepperHeading>
            {section.summary ? (
              <p className="text-sm text-muted-foreground">{section.summary}</p>
            ) : null}
          </div>
          <dl className="flex flex-col gap-2 text-sm">
            {section.settings?.map((setting) => (
              <div key={setting.name} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{setting.name}</dt>
                <dd className="text-end font-medium">{setting.value}</dd>
              </div>
            ))}
          </dl>
        </StepperContent>
      ))}
      {done ? null : (
        <>
          <SectionFooter
            completed={completed}
            onConfirm={(value, last) => {
              focusOpenStore.current = last;
              setCompleted((flags) => ({ ...flags, [value]: true }));
            }}
          />
          <OpenStoreBar
            left={left}
            onOpen={() => setDone(true)}
            buttonRef={openStore}
          />
        </>
      )}
      <StepperDone className="flex flex-col items-start gap-3">
        <StepperHeading className="font-medium">
          Your store is open
        </StepperHeading>
        <p className="text-sm text-muted-foreground">
          Customers can now browse and buy at {STORE_DOMAIN}.
        </p>
        <a href={STORE_URL} className={buttonVariants()}>
          View store
        </a>
      </StepperDone>
    </Stepper>
  );
}

export { GatedFinishStepper };
