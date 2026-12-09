import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const INPUT_OTP_BLOCKS = [
  block("b-input-otp-1", {
    title: "Input OTP Demo",
    description: "A six-slot one-time-code field in one group.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPDemo",
    shadcnAdapted:
      "controlled: input-otp hands defaultValue to an input it controls",
  }),
  block("b-input-otp-2", {
    title: "Input OTP Pattern",
    description:
      "A digits-only code: REGEXP_ONLY_DIGITS turns away anything else, typed or pasted.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "field"],
    shadcnExample: "InputOTPPattern",
    npm: ["input-otp"],
  }),
  block("b-input-otp-3", {
    title: "Input OTP Separator",
    description: "A six-slot code drawn as groups between separators.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPWithSeparator",
  }),
  block("b-input-otp-4", {
    title: "Disabled Input OTP",
    description:
      "A disabled six-slot code in two groups of three around a separator, prefilled with 123456, that cannot be edited.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPDisabled",
  }),
  block("b-input-otp-5", {
    title: "Controlled Input OTP",
    description: "A code whose value the page owns, read back under the slots.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPControlled",
  }),
  block("b-input-otp-6", {
    title: "Invalid Input OTP",
    description:
      "A six-slot code prefilled with 000000 in three pairs between separators, with every slot marked invalid so the whole code shows the destructive error state.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPInvalid",
  }),
  block("b-input-otp-7", {
    title: "Four Digit Input OTP",
    description:
      "A four-digit code: four slots in one group, with a digits-only pattern that accepts no letters.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPFourDigits",
    npm: ["input-otp"],
  }),
  block("b-input-otp-8", {
    title: "Alphanumeric Input OTP",
    description:
      "A six-character code in two groups of three around a separator, whose pattern accepts letters and digits and turns away anything else.",
    categories: ["input-otp-examples"],
    deps: ["input-otp"],
    shadcnExample: "InputOTPAlphanumeric",
    npm: ["input-otp"],
  }),
  block("b-input-otp-9", {
    title: "Input OTP Form",
    description:
      "A verification card: a labeled code with larger slots, Resend Code and Verify.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "card", "field", "button"],
    shadcnExample: "InputOTPForm",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-input-otp-10", {
    title: "Auto-Verify on Completion",
    description:
      "The last digit starts a check; a wrong code stays selected for retyping with its error tied to the input, and an edit drops a check still running.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "field", "utils"],
    npm: ["input-otp"],
  }),
  block("b-input-otp-11", {
    title: "Paste a Formatted Code",
    description:
      "A pasted code loses its spaces and dashes and is uppercased before it fills the slots; a character outside letters and digits is turned away with a note.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "field"],
  }),
  block("b-input-otp-12", {
    title: "Verify with Resend Cooldown",
    description:
      "Verify checks the code, telling a short, wrong or expired code apart; Resend waits out a cooldown, starts a new challenge and drops answers for the old one.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "field", "button", "utils"],
    npm: ["input-otp"],
  }),
  block("b-input-otp-13", {
    title: "Authenticator or Recovery Code",
    description:
      "One field that switches between a 6-digit app code and a 10-character recovery code; label, help, length and pattern change together and the draft clears.",
    categories: ["input-otp-examples"],
    deps: ["input-otp", "field", "button"],
    npm: ["input-otp"],
  }),
];
