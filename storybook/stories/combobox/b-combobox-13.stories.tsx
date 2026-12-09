import type { Meta, StoryObj } from "@storybook/react-vite";

import { SidesCombobox } from "@/blocks/combobox/b-combobox-13";

const meta: Meta<typeof SidesCombobox> = {
  title: "Blocks/Combobox/SidesCombobox",
  component: SidesCombobox,
};

export default meta;
type Story = StoryObj<typeof SidesCombobox>;

export const Default: Story = {};
