import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultipleNoRemoveCombobox } from "@/blocks/combobox/b-combobox-18";

const meta: Meta<typeof MultipleNoRemoveCombobox> = {
  title: "Blocks/Combobox/MultipleNoRemoveCombobox",
  component: MultipleNoRemoveCombobox,
};

export default meta;
type Story = StoryObj<typeof MultipleNoRemoveCombobox>;

export const Default: Story = {};
