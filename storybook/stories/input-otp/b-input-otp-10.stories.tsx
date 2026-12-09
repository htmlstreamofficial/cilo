import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutoVerifyOnCompletion } from "@/blocks/input-otp/b-input-otp-10";

const meta: Meta<typeof AutoVerifyOnCompletion> = {
  title: "Blocks/InputOtp/AutoVerifyOnCompletion",
  component: AutoVerifyOnCompletion,
};

export default meta;
type Story = StoryObj<typeof AutoVerifyOnCompletion>;

export const Default: Story = {};
