import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupDescription } from "@/blocks/radio-group/b-radio-group-2";

const meta: Meta<typeof RadioGroupDescription> = {
  title: "Blocks/RadioGroup/RadioGroupDescription",
  component: RadioGroupDescription,
};

export default meta;
type Story = StoryObj<typeof RadioGroupDescription>;

export const Default: Story = {};
