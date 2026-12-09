import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReadOnlyCombobox } from "@/blocks/combobox/b-combobox-26";

const meta: Meta<typeof ReadOnlyCombobox> = {
  title: "Blocks/Combobox/ReadOnlyCombobox",
  component: ReadOnlyCombobox,
};

export default meta;
type Story = StoryObj<typeof ReadOnlyCombobox>;

export const Default: Story = {};
