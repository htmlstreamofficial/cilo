import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectInvalid } from "@/blocks/select/b-select-6";

const meta: Meta<typeof SelectInvalid> = {
  title: "Blocks/Select/SelectInvalid",
  component: SelectInvalid,
};

export default meta;
type Story = StoryObj<typeof SelectInvalid>;

export const Default: Story = {};
