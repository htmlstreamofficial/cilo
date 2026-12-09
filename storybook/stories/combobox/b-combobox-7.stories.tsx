import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxDisabled } from "@/blocks/combobox/b-combobox-7";

const meta: Meta<typeof ComboboxDisabled> = {
  title: "Blocks/Combobox/ComboboxDisabled",
  component: ComboboxDisabled,
};

export default meta;
type Story = StoryObj<typeof ComboboxDisabled>;

export const Default: Story = {};
