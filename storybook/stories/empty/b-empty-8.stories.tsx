import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterCauseEmpty } from "@/blocks/empty/b-empty-8";

const meta: Meta<typeof FilterCauseEmpty> = {
  title: "Blocks/Empty/FilterCauseEmpty",
  component: FilterCauseEmpty,
};

export default meta;
type Story = StoryObj<typeof FilterCauseEmpty>;

export const Default: Story = {};
