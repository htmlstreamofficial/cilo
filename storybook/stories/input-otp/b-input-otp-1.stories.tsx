import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPDemo } from "@/blocks/input-otp/b-input-otp-1";

const meta: Meta<typeof InputOTPDemo> = {
  title: "Blocks/InputOtp/InputOTPDemo",
  component: InputOTPDemo,
};

export default meta;
type Story = StoryObj<typeof InputOTPDemo>;

export const Default: Story = {};
