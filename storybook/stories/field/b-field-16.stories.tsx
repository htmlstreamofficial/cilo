import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldEmailList } from "@/blocks/field/b-field-16";

const meta: Meta<typeof FieldEmailList> = {
  title: "Blocks/Field/FieldEmailList",
  component: FieldEmailList,
};

export default meta;
type Story = StoryObj<typeof FieldEmailList>;

export const Default: Story = {};
