import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPAlphanumeric } from "@/blocks/input-otp/b-input-otp-8";

const meta: Meta<typeof InputOTPAlphanumeric> = {
  title: "Blocks/InputOtp/InputOTPAlphanumeric",
  component: InputOTPAlphanumeric,
};

export default meta;
type Story = StoryObj<typeof InputOTPAlphanumeric>;

export const Default: Story = {};
