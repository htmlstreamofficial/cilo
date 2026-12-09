import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupRecommendation } from "@/blocks/radio-group/b-radio-group-7";

const meta: Meta<typeof RadioGroupRecommendation> = {
  title: "Blocks/RadioGroup/RadioGroupRecommendation",
  component: RadioGroupRecommendation,
};

export default meta;
type Story = StoryObj<typeof RadioGroupRecommendation>;

export const Default: Story = {};
