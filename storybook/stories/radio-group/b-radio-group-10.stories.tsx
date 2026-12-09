import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColorSwatchRadioGroup } from "@/blocks/radio-group/b-radio-group-10";

const meta: Meta<typeof ColorSwatchRadioGroup> = {
  title: "Blocks/RadioGroup/ColorSwatchRadioGroup",
  component: ColorSwatchRadioGroup,
};

export default meta;
type Story = StoryObj<typeof ColorSwatchRadioGroup>;

export const Default: Story = {};
