import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPFourDigits } from "@/blocks/input-otp/b-input-otp-7";

const meta: Meta<typeof InputOTPFourDigits> = {
  title: "Blocks/InputOtp/InputOTPFourDigits",
  component: InputOTPFourDigits,
};

export default meta;
type Story = StoryObj<typeof InputOTPFourDigits>;

export const Default: Story = {};
