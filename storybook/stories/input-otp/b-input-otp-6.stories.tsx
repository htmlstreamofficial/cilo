import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPInvalid } from "@/blocks/input-otp/b-input-otp-6";

const meta: Meta<typeof InputOTPInvalid> = {
  title: "Blocks/InputOtp/InputOTPInvalid",
  component: InputOTPInvalid,
};

export default meta;
type Story = StoryObj<typeof InputOTPInvalid>;

export const Default: Story = {};
