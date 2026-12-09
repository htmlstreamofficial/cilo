import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPWithSeparator } from "@/blocks/input-otp/b-input-otp-3";

const meta: Meta<typeof InputOTPWithSeparator> = {
  title: "Blocks/InputOtp/InputOTPWithSeparator",
  component: InputOTPWithSeparator,
};

export default meta;
type Story = StoryObj<typeof InputOTPWithSeparator>;

export const Default: Story = {};
