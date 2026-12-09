import type { Meta, StoryObj } from "@storybook/react-vite";

import { GradeConsequenceRadioGroup } from "@/blocks/radio-group/b-radio-group-8";

const meta: Meta<typeof GradeConsequenceRadioGroup> = {
  title: "Blocks/RadioGroup/GradeConsequenceRadioGroup",
  component: GradeConsequenceRadioGroup,
};

export default meta;
type Story = StoryObj<typeof GradeConsequenceRadioGroup>;

export const Default: Story = {};
