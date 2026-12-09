import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectSizes } from "@/blocks/select/b-select-11";

const meta: Meta<typeof SelectSizes> = {
  title: "Blocks/Select/SelectSizes",
  component: SelectSizes,
};

export default meta;
type Story = StoryObj<typeof SelectSizes>;

export const Default: Story = {};
