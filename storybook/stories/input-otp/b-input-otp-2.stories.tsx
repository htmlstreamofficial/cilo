import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPPattern } from "@/blocks/input-otp/b-input-otp-2";

const meta: Meta<typeof InputOTPPattern> = {
  title: "Blocks/InputOtp/InputOTPPattern",
  component: InputOTPPattern,
};

export default meta;
type Story = StoryObj<typeof InputOTPPattern>;

export const Default: Story = {};
