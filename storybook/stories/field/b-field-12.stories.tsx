import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldResponsive } from "@/blocks/field/b-field-12";

const meta: Meta<typeof FieldResponsive> = {
  title: "Blocks/Field/FieldResponsive",
  component: FieldResponsive,
};

export default meta;
type Story = StoryObj<typeof FieldResponsive>;

export const Default: Story = {};
