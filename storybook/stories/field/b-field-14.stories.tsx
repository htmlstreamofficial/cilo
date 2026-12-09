import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldDisabled } from "@/blocks/field/b-field-14";

const meta: Meta<typeof FieldDisabled> = {
  title: "Blocks/Field/FieldDisabled",
  component: FieldDisabled,
};

export default meta;
type Story = StoryObj<typeof FieldDisabled>;

export const Default: Story = {};
