import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioGroupFieldset } from "@/blocks/radio-group/b-radio-group-4";

const meta: Meta<typeof RadioGroupFieldset> = {
  title: "Blocks/RadioGroup/RadioGroupFieldset",
  component: RadioGroupFieldset,
};

export default meta;
type Story = StoryObj<typeof RadioGroupFieldset>;

export const Default: Story = {};
