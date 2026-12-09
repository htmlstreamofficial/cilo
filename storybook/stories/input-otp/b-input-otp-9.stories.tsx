import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPForm } from "@/blocks/input-otp/b-input-otp-9";

const meta: Meta<typeof InputOTPForm> = {
  title: "Blocks/InputOtp/InputOTPForm",
  component: InputOTPForm,
};

export default meta;
type Story = StoryObj<typeof InputOTPForm>;

export const Default: Story = {};
