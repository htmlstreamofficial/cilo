import type { Meta, StoryObj } from "@storybook/react-vite";

import { FoldedErrorField } from "@/blocks/field/b-field-17";

const meta: Meta<typeof FoldedErrorField> = {
  title: "Blocks/Field/FoldedErrorField",
  component: FoldedErrorField,
};

export default meta;
type Story = StoryObj<typeof FoldedErrorField>;

export const Default: Story = {};
