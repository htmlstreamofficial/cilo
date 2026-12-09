import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelledScaleRadioGroup } from "@/blocks/radio-group/b-radio-group-11";

const meta: Meta<typeof LabelledScaleRadioGroup> = {
  title: "Blocks/RadioGroup/LabelledScaleRadioGroup",
  component: LabelledScaleRadioGroup,
};

export default meta;
type Story = StoryObj<typeof LabelledScaleRadioGroup>;

export const Default: Story = {};
