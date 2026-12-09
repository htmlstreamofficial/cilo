import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldTextarea } from "@/blocks/field/b-field-3";

const meta: Meta<typeof FieldTextarea> = {
  title: "Blocks/Field/FieldTextarea",
  component: FieldTextarea,
};

export default meta;
type Story = StoryObj<typeof FieldTextarea>;

export const Default: Story = {};
