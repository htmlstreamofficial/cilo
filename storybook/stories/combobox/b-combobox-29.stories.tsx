import type { Meta, StoryObj } from "@storybook/react-vite";

import { FacetFilterCombobox } from "@/blocks/combobox/b-combobox-29";

const meta: Meta<typeof FacetFilterCombobox> = {
  title: "Blocks/Combobox/FacetFilterCombobox",
  component: FacetFilterCombobox,
};

export default meta;
type Story = StoryObj<typeof FacetFilterCombobox>;

export const Default: Story = {};
