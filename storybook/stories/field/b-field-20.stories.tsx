import type { Meta, StoryObj } from "@storybook/react-vite";

import { ValidationTimingForm } from "@/blocks/field/b-field-20";

const meta: Meta<typeof ValidationTimingForm> = {
  title: "Blocks/Field/ValidationTimingForm",
  component: ValidationTimingForm,
};

export default meta;
type Story = StoryObj<typeof ValidationTimingForm>;

export const Default: Story = {};
