import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectWithHints } from "@/blocks/select/b-select-13";

const meta: Meta<typeof SelectWithHints> = {
  title: "Blocks/Select/SelectWithHints",
  component: SelectWithHints,
};

export default meta;
type Story = StoryObj<typeof SelectWithHints>;

export const Default: Story = {};
