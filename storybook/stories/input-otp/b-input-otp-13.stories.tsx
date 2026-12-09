import type { Meta, StoryObj } from "@storybook/react-vite";

import { AuthenticatorOrRecoveryCode } from "@/blocks/input-otp/b-input-otp-13";

const meta: Meta<typeof AuthenticatorOrRecoveryCode> = {
  title: "Blocks/InputOtp/AuthenticatorOrRecoveryCode",
  component: AuthenticatorOrRecoveryCode,
};

export default meta;
type Story = StoryObj<typeof AuthenticatorOrRecoveryCode>;

export const Default: Story = {};
