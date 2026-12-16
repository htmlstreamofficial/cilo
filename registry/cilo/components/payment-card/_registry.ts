import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The card's five tones (ground, glow, quiet) and the chip's gold, the same in both modes as a picture keeps
// its colours, like the beam's paints; owners override them in globals.css.
const TONES = {
  "payment-card-navy": "oklch(0.2959 0.0585 263.13)",
  "payment-card-navy-glow": "oklch(0.3527 0.0766 262.60)",
  "payment-card-navy-quiet": "oklch(0.6946 0.0474 264.20)",
  "payment-card-sea": "oklch(0.3416 0.0464 190.89)",
  "payment-card-sea-glow": "oklch(0.4066 0.0556 191.75)",
  "payment-card-sea-quiet": "oklch(0.7128 0.0407 188.13)",
  "payment-card-plum": "oklch(0.2981 0.0674 320.14)",
  "payment-card-plum-glow": "oklch(0.3519 0.0786 320.42)",
  "payment-card-plum-quiet": "oklch(0.7147 0.0544 323.03)",
  "payment-card-slate": "oklch(0.3812 0.0262 261.62)",
  "payment-card-slate-glow": "oklch(0.4341 0.0320 264.16)",
  "payment-card-slate-quiet": "oklch(0.7393 0.0221 261.75)",
  "payment-card-rust": "oklch(0.3236 0.0502 34.83)",
  "payment-card-rust-glow": "oklch(0.3767 0.0576 35.53)",
  "payment-card-rust-quiet": "oklch(0.7181 0.0484 36.73)",
  "payment-card-chip": "oklch(0.8067 0.0900 88.10)",
};

// The payment card's core: the face, the mini, the text parts and the brand slot in one file.
export const PAYMENT_CARD_COMPONENT = [
  component("payment-card", {
    title: "Payment Card",
    description:
      "A payment card drawn in CSS: a face with chip, number, holder, expiry and brand, or a 40x26 mini for rows and fields, in five tones or any colour. Use it to show a saved or typed card.",
    files: ["payment-card.tsx"],
    deps: ["utils"],
    npm: ["class-variance-authority"],
    cssVars: { light: TONES, dark: TONES },
  }),
  // The four networks' marks in their own colours; the only file allowed raw colours.
  component("payment-card-brands", {
    title: "Payment Card Brands",
    description:
      "Visa, Mastercard, American Express and Discover marks in their own colours, for a payment card's brand slot or beside a card's name. Use them to name a card's network.",
    files: ["payment-card-brands.tsx"],
    main: "PaymentCardVisa",
    deps: ["@cilo/payment-card", "utils"],
  }),
];
