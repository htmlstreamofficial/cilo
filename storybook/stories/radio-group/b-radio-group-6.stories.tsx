import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupInvalid } from "@/blocks/radio-group/b-radio-group-6";

const meta: Meta<typeof RadioGroupInvalid> = {
  title: "Blocks/RadioGroup/RadioGroupInvalid",
  component: RadioGroupInvalid,
};

export default meta;
type Story = StoryObj<typeof RadioGroupInvalid>;

export const Default: Story = {};
