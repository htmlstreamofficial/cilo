import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupDisabled } from "@/blocks/radio-group/b-radio-group-5";

const meta: Meta<typeof RadioGroupDisabled> = {
  title: "Blocks/RadioGroup/RadioGroupDisabled",
  component: RadioGroupDisabled,
};

export default meta;
type Story = StoryObj<typeof RadioGroupDisabled>;

export const Default: Story = {};
