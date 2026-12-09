import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectScrollable } from "@/blocks/select/b-select-4";

const meta: Meta<typeof SelectScrollable> = {
  title: "Blocks/Select/SelectScrollable",
  component: SelectScrollable,
};

export default meta;
type Story = StoryObj<typeof SelectScrollable>;

export const Default: Story = {};
