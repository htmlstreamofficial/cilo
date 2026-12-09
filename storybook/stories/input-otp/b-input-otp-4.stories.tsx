import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPDisabled } from "@/blocks/input-otp/b-input-otp-4";

const meta: Meta<typeof InputOTPDisabled> = {
  title: "Blocks/InputOtp/InputOTPDisabled",
  component: InputOTPDisabled,
};

export default meta;
type Story = StoryObj<typeof InputOTPDisabled>;

export const Default: Story = {};
