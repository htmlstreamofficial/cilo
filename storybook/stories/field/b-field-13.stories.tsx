import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldValidation } from "@/blocks/field/b-field-13";

const meta: Meta<typeof FieldValidation> = {
  title: "Blocks/Field/FieldValidation",
  component: FieldValidation,
};

export default meta;
type Story = StoryObj<typeof FieldValidation>;

export const Default: Story = {};
