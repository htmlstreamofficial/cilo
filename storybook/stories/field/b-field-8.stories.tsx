import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldRadio } from "@/blocks/field/b-field-8";

const meta: Meta<typeof FieldRadio> = {
  title: "Blocks/Field/FieldRadio",
  component: FieldRadio,
};

export default meta;
type Story = StoryObj<typeof FieldRadio>;

export const Default: Story = {};
