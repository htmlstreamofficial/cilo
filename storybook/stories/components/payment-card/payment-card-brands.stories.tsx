import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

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

const MARKS: {
  name: string;
  Mark: React.ComponentType;
  tone: PaymentCardTone;
  last4: string;
}[] = [
  { name: "Visa", Mark: PaymentCardVisa, tone: "navy", last4: "7062" },
  {
    name: "Mastercard",
    Mark: PaymentCardMastercard,
    tone: "plum",
    last4: "2047",
  },
  {
    name: "American Express",
    Mark: PaymentCardAmex,
    tone: "sea",
    last4: "8153",
  },
  { name: "Discover", Mark: PaymentCardDiscover, tone: "rust", last4: "9387" },
];

// A consumer's own network mark, drawn in the card's text colour.
const OWN_MARK_SRC =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 24"><rect width="40" height="24" rx="4" fill="#0f766e"/><path d="M8 17 14 7l6 10 6-10 6 10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  );

// The marks standalone at h-6, Visa and the Discover letters following the page's mode.
function Standalone() {
  return (
    <ul className="flex flex-wrap items-center gap-8">
      {MARKS.map(({ name, Mark }) => (
        <li key={name}>
          <Mark />
        </li>
      ))}
    </ul>
  );
}

function OnCards() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
      {MARKS.map(({ name, Mark, tone, last4 }) => (
        <div key={name} className="flex flex-col gap-3">
          <PaymentCard tone={tone}>
            <PaymentCardNumber last4={last4} />
            <PaymentCardHolder>Juniper Hale</PaymentCardHolder>
            <PaymentCardExpiry>07/30</PaymentCardExpiry>
            <PaymentCardBrand>
              <Mark />
            </PaymentCardBrand>
          </PaymentCard>
          <div className="flex items-center gap-3 text-sm">
            <PaymentCard size="sm" tone={tone}>
              <PaymentCardBrand>
                <Mark />
              </PaymentCardBrand>
            </PaymentCard>
            {name} ending {last4}
          </div>
        </div>
      ))}
    </div>
  );
}

// Any mark goes in the brand slot and sizes itself to a share of it: an inline svg or an img.
function Custom() {
  return (
    <div className="flex w-full max-w-94 flex-col gap-6">
      <PaymentCard tone="slate">
        <PaymentCardNumber last4="7851" />
        <PaymentCardHolder>Kofi Adair</PaymentCardHolder>
        <PaymentCardExpiry>06/31</PaymentCardExpiry>
        <PaymentCardBrand>
          <svg
            role="img"
            aria-label="Fernway"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
            className="h-3/5 w-auto text-white"
          >
            <path d="M3 18 8.5 6 14 18 19.5 6" />
          </svg>
        </PaymentCardBrand>
      </PaymentCard>
      <PaymentCard color="#e7e5e4" ink="dark">
        <PaymentCardNumber last4="6345" />
        <PaymentCardHolder>Selma Quint</PaymentCardHolder>
        <PaymentCardExpiry>11/30</PaymentCardExpiry>
        <PaymentCardBrand>
          <img src={OWN_MARK_SRC} alt="Quillmark" className="h-3/5 w-auto" />
        </PaymentCardBrand>
      </PaymentCard>
      <div className="flex items-center gap-3 text-sm">
        <PaymentCard size="sm" color="#e7e5e4" ink="dark">
          <PaymentCardBrand>
            <img src={OWN_MARK_SRC} alt="" className="h-full w-auto" />
          </PaymentCardBrand>
        </PaymentCard>
        Quillmark ending 6345
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Payment Card/Brands",
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Standalone /> };

export const OnCardsStory: Story = {
  name: "On cards",
  render: () => <OnCards />,
};

export const CustomStory: Story = { name: "Custom", render: () => <Custom /> };
