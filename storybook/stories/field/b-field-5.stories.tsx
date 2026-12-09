import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldSlider } from "@/blocks/field/b-field-5";

const meta: Meta<typeof FieldSlider> = {
  title: "Blocks/Field/FieldSlider",
  component: FieldSlider,
};

export default meta;
type Story = StoryObj<typeof FieldSlider>;

export const Default: Story = {};
