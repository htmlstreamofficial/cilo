import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogCombobox } from "@/blocks/combobox/b-combobox-19";

const meta: Meta<typeof DialogCombobox> = {
  title: "Blocks/Combobox/DialogCombobox",
  component: DialogCombobox,
};

export default meta;
type Story = StoryObj<typeof DialogCombobox>;

export const Default: Story = {};
