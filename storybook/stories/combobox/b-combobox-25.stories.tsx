import type { Meta, StoryObj } from "@storybook/react-vite";

import { ApplyCombobox } from "@/blocks/combobox/b-combobox-25";

const meta: Meta<typeof ApplyCombobox> = {
  title: "Blocks/Combobox/ApplyCombobox",
  component: ApplyCombobox,
};

export default meta;
type Story = StoryObj<typeof ApplyCombobox>;

export const Default: Story = {};
