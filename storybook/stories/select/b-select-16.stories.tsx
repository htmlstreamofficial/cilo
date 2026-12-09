import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectWithDescriptions } from "@/blocks/select/b-select-16";

const meta: Meta<typeof SelectWithDescriptions> = {
  title: "Blocks/Select/SelectWithDescriptions",
  component: SelectWithDescriptions,
};

export default meta;
type Story = StoryObj<typeof SelectWithDescriptions>;

export const Default: Story = {};
