import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxInputGroup } from "@/blocks/combobox/b-combobox-10";

const meta: Meta<typeof ComboboxInputGroup> = {
  title: "Blocks/Combobox/ComboboxInputGroup",
  component: ComboboxInputGroup,
};

export default meta;
type Story = StoryObj<typeof ComboboxInputGroup>;

export const Default: Story = {};
