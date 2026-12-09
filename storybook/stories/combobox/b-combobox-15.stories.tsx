import type { Meta, StoryObj } from "@storybook/react-vite";

import { FormCombobox } from "@/blocks/combobox/b-combobox-15";

const meta: Meta<typeof FormCombobox> = {
  title: "Blocks/Combobox/FormCombobox",
  component: FormCombobox,
};

export default meta;
type Story = StoryObj<typeof FormCombobox>;

export const Default: Story = {};
