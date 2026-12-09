import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupDemo } from "@/blocks/radio-group/b-radio-group-1";

const meta: Meta<typeof RadioGroupDemo> = {
  title: "Blocks/RadioGroup/RadioGroupDemo",
  component: RadioGroupDemo,
};

export default meta;
type Story = StoryObj<typeof RadioGroupDemo>;

export const Default: Story = {};
