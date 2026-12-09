import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClearAllCombobox } from "@/blocks/combobox/b-combobox-24";

const meta: Meta<typeof ClearAllCombobox> = {
  title: "Blocks/Combobox/ClearAllCombobox",
  component: ClearAllCombobox,
};

export default meta;
type Story = StoryObj<typeof ClearAllCombobox>;

export const Default: Story = {};
