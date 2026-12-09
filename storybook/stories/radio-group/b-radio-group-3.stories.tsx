import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupChoiceCard } from "@/blocks/radio-group/b-radio-group-3";

const meta: Meta<typeof RadioGroupChoiceCard> = {
  title: "Blocks/RadioGroup/RadioGroupChoiceCard",
  component: RadioGroupChoiceCard,
};

export default meta;
type Story = StoryObj<typeof RadioGroupChoiceCard>;

export const Default: Story = {};
