import type { Meta, StoryObj } from "@storybook/react-vite";

import { VerifyWithResendCooldown } from "@/blocks/input-otp/b-input-otp-12";

const meta: Meta<typeof VerifyWithResendCooldown> = {
  title: "Blocks/InputOtp/VerifyWithResendCooldown",
  component: VerifyWithResendCooldown,
};

export default meta;
type Story = StoryObj<typeof VerifyWithResendCooldown>;

export const Default: Story = {};
