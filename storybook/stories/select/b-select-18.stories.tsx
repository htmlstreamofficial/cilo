import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectWithLoadedOptions } from "@/blocks/select/b-select-18";

const meta: Meta<typeof SelectWithLoadedOptions> = {
  title: "Blocks/Select/SelectWithLoadedOptions",
  component: SelectWithLoadedOptions,
};

export default meta;
type Story = StoryObj<typeof SelectWithLoadedOptions>;

export const Default: Story = {};
