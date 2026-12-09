import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputOTPControlled } from "@/blocks/input-otp/b-input-otp-5";

const meta: Meta<typeof InputOTPControlled> = {
  title: "Blocks/InputOtp/InputOTPControlled",
  component: InputOTPControlled,
};

export default meta;
type Story = StoryObj<typeof InputOTPControlled>;

export const Default: Story = {};
