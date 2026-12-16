import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  PaymentCard,
  PaymentCardBrand,
  PaymentCardExpiry,
  PaymentCardHolder,
  PaymentCardNumber,
} from "@/components/cilo/payment-card/payment-card";
import type { PaymentCardTone } from "@/components/cilo/payment-card/payment-card";
import {
  PaymentCardAmex,
  PaymentCardDiscover,
  PaymentCardMastercard,
  PaymentCardVisa,
} from "@/components/cilo/payment-card/payment-card-brands";

type Network = "visa" | "mastercard" | "amex" | "discover";

const MARKS: Record<Network, React.ComponentType> = {
  visa: PaymentCardVisa,
  mastercard: PaymentCardMastercard,
  amex: PaymentCardAmex,
  discover: PaymentCardDiscover,
};

const NAMES: Record<Network, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "American Express",
  discover: "Discover",
};

const SAVED: {
  tone: PaymentCardTone;
  network: Network;
  last4: string;
  holder: string;
  expiry: string;
}[] = [
  {
    tone: "navy",
    network: "visa",
    last4: "7062",
    holder: "Wren Castellano",
    expiry: "03/30",
  },
  {
    tone: "sea",
    network: "amex",
    last4: "8153",
    holder: "Dario Mbeki",
    expiry: "01/29",
  },
  {
    tone: "plum",
    network: "mastercard",
    last4: "2047",
    holder: "Ines Halvorsen",
    expiry: "12/28",
  },
  {
    tone: "slate",
    network: "visa",
    last4: "7851",
    holder: "Kofi Adair",
    expiry: "06/31",
  },
  {
    tone: "rust",
    network: "discover",
    last4: "9387",
    holder: "Selma Quint",
    expiry: "11/30",
  },
];

// The mini at its own 40x26 and at a few smaller Tailwind sizes set through className.
const MINI_SIZES = [
  { label: "Default, 40x26", className: undefined },
  { label: "h-6 w-9, 36x24", className: "h-6 w-9" },
  { label: "h-5 w-8, 32x20", className: "h-5 w-8" },
  { label: "h-4 w-6, 24x16", className: "h-4 w-6" },
];

const CUSTOM = [
  { label: "Green", color: "oklch(0.42 0.09 155)", ink: "light" },
  { label: "Deep red", color: "#7f1d1d", ink: "light" },
  { label: "White, dark ink", color: "#f4f4f5", ink: "dark" },
] as const;

function Face({
  card,
  ...props
}: React.ComponentProps<typeof PaymentCard> & {
  card: (typeof SAVED)[number];
}) {
  const Mark = MARKS[card.network];

  return (
    <PaymentCard tone={card.tone} {...props}>
      <PaymentCardNumber last4={card.last4} />
      <PaymentCardHolder>{card.holder}</PaymentCardHolder>
      <PaymentCardExpiry>{card.expiry}</PaymentCardExpiry>
      <PaymentCardBrand>
        <Mark />
      </PaymentCardBrand>
    </PaymentCard>
  );
}

// The face fills its column, up to a card's usual width.
function SavedCard() {
  return (
    <div className="w-full max-w-94">
      <Face card={SAVED[0]!} />
    </div>
  );
}

function Tones() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
      {SAVED.map((card) => (
        <Face key={card.tone} card={card} />
      ))}
    </div>
  );
}

// Each mini sits beside its written name, which is what a reader hears: the mini itself is hidden.
function Mini() {
  return (
    <div className="flex w-full max-w-94 flex-col gap-6">
      {MINI_SIZES.map((size) => (
        <div key={size.label} className="flex flex-col gap-2">
          <p className="text-xs text-muted-foreground">{size.label}</p>
          <ul className="flex flex-col gap-2">
            {SAVED.map((card) => {
              const Mark = MARKS[card.network];

              return (
                <li key={card.tone} className="flex items-center gap-3 text-sm">
                  <PaymentCard
                    size="sm"
                    tone={card.tone}
                    className={size.className}
                  >
                    <PaymentCardBrand>
                      <Mark />
                    </PaymentCardBrand>
                  </PaymentCard>
                  {NAMES[card.network]} ending {card.last4}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Blank() {
  return (
    <div className="flex w-full max-w-94 flex-col gap-4">
      <PaymentCard blank>
        <PaymentCardNumber />
        <PaymentCardHolder />
        <PaymentCardExpiry />
      </PaymentCard>
      <div className="flex items-center gap-3 text-sm">
        <PaymentCard size="sm" blank />
        Card not yet read
      </div>
    </div>
  );
}

const TONES_BY_DIGIT: PaymentCardTone[] = [
  "navy",
  "sea",
  "plum",
  "slate",
  "rust",
];

function groupInFours(digits: string) {
  return digits.match(/.{1,4}/g)?.join(" ") ?? "";
}

// A number typed into the field draws itself on the card; its first digit sets the tone.
function LiveTyping() {
  const [digits, setDigits] = React.useState("");

  const tone = digits
    ? TONES_BY_DIGIT[Number(digits[0]) % TONES_BY_DIGIT.length]
    : undefined;
  const complete = digits.length === 16;

  return (
    <div className="flex w-full max-w-94 flex-col gap-6">
      <PaymentCard tone={tone} blank={!tone} className="max-w-65">
        <PaymentCardNumber last4={complete ? digits.slice(-4) : undefined}>
          {complete ? null : groupInFours(digits)}
        </PaymentCardNumber>
        <PaymentCardHolder />
        <PaymentCardExpiry />
      </PaymentCard>
      <Field>
        <FieldLabel htmlFor="story-live-number">Card number</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="story-live-number"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="16 digits"
            value={groupInFours(digits)}
            onChange={(event) =>
              setDigits(event.target.value.replace(/\D/g, "").slice(0, 16))
            }
          />
          <InputGroupAddon align="inline-end">
            <PaymentCard
              size="sm"
              tone={tone}
              blank={!tone}
              className="h-5 w-8"
            />
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Its first digit sets the tone.</FieldDescription>
      </Field>
    </div>
  );
}

// Any CSS colour for the ground; its glow and quiet follow it. A light ground takes ink="dark".
function CustomColour() {
  return (
    <div className="flex w-full max-w-94 flex-col gap-4">
      {CUSTOM.map((card) => (
        <div key={card.label} className="flex flex-col gap-2">
          <p className="text-xs text-muted-foreground">{card.label}</p>
          <PaymentCard color={card.color} ink={card.ink}>
            <PaymentCardNumber last4="7062" />
            <PaymentCardHolder>Wren Castellano</PaymentCardHolder>
            <PaymentCardExpiry>03/30</PaymentCardExpiry>
            <PaymentCardBrand>
              <PaymentCardVisa />
            </PaymentCardBrand>
          </PaymentCard>
          <div className="flex items-center gap-3 text-sm">
            <PaymentCard size="sm" color={card.color} ink={card.ink}>
              <PaymentCardBrand>
                <PaymentCardVisa />
              </PaymentCardBrand>
            </PaymentCard>
            Visa ending 7062
          </div>
        </div>
      ))}
    </div>
  );
}

// The mini at h-5 w-8 in a field addon; the addon's icon sizing leaves a div at its own size.
function InAField() {
  return (
    <Field className="w-full max-w-94">
      <FieldLabel htmlFor="story-saved-card">Card number</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="story-saved-card"
          readOnly
          defaultValue="•••• •••• •••• 7062"
        />
        <InputGroupAddon align="inline-end">
          <PaymentCard size="sm" tone="navy" className="h-5 w-8">
            <PaymentCardBrand>
              <PaymentCardVisa />
            </PaymentCardBrand>
          </PaymentCard>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

// The face takes its parent's width: 360 and 240, the smallest readable one.
function Narrow() {
  return (
    <div className="flex flex-col gap-4">
      <div className="w-90 max-w-full">
        <Face card={SAVED[0]!} />
      </div>
      <div className="w-60">
        <Face card={SAVED[2]!} />
      </div>
    </div>
  );
}

// The picture is physical and keeps its sides on a right-to-left page; a name in any script reads its own way.
function RightToLeft() {
  return (
    <div dir="rtl" className="flex w-full max-w-94 flex-col gap-4">
      <PaymentCard tone="sea">
        <PaymentCardNumber last4="8153" />
        <PaymentCardHolder>نور عبود</PaymentCardHolder>
        <PaymentCardExpiry>01/29</PaymentCardExpiry>
        <PaymentCardBrand>
          <PaymentCardAmex />
        </PaymentCardBrand>
      </PaymentCard>
      <div className="flex items-center gap-3 text-sm">
        <PaymentCard size="sm" tone="sea">
          <PaymentCardBrand>
            <PaymentCardAmex />
          </PaymentCardBrand>
        </PaymentCard>
        أمريكان إكسبريس تنتهي بـ 8153
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Payment Card/Core",
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <SavedCard /> };

export const TonesStory: Story = { name: "Tones", render: () => <Tones /> };

export const MiniStory: Story = { name: "Mini", render: () => <Mini /> };

export const BlankStory: Story = { name: "Blank", render: () => <Blank /> };

export const LiveTypingStory: Story = {
  name: "Live typing",
  render: () => <LiveTyping />,
};

export const CustomColourStory: Story = {
  name: "Custom colour",
  render: () => <CustomColour />,
};

export const InAFieldStory: Story = {
  name: "In a field",
  render: () => <InAField />,
};

export const NarrowStory: Story = { name: "Narrow", render: () => <Narrow /> };

export const RightToLeftStory: Story = {
  name: "Right to left",
  render: () => <RightToLeft />,
};
