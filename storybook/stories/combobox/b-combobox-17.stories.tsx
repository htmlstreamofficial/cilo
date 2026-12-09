import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultipleInvalidCombobox } from "@/blocks/combobox/b-combobox-17";

const meta: Meta<typeof MultipleInvalidCombobox> = {
  title: "Blocks/Combobox/MultipleInvalidCombobox",
  component: MultipleInvalidCombobox,
};

export default meta;
type Story = StoryObj<typeof MultipleInvalidCombobox>;

export const Default: Story = {};
