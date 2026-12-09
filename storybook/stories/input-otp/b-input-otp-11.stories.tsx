import type { Meta, StoryObj } from "@storybook/react-vite";

import { PasteFormattedCode } from "@/blocks/input-otp/b-input-otp-11";

const meta: Meta<typeof PasteFormattedCode> = {
  title: "Blocks/InputOtp/PasteFormattedCode",
  component: PasteFormattedCode,
};

export default meta;
type Story = StoryObj<typeof PasteFormattedCode>;

export const Default: Story = {};
