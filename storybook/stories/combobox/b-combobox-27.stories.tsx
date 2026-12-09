import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeOrNameCombobox } from "@/blocks/combobox/b-combobox-27";

const meta: Meta<typeof CodeOrNameCombobox> = {
  title: "Blocks/Combobox/CodeOrNameCombobox",
  component: CodeOrNameCombobox,
};

export default meta;
type Story = StoryObj<typeof CodeOrNameCombobox>;

export const Default: Story = {};
