import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadMoreRows } from "@/blocks/skeleton/b-skeleton-9";

const meta: Meta<typeof LoadMoreRows> = {
  title: "Blocks/Skeleton/LoadMoreRows",
  component: LoadMoreRows,
};

export default meta;
type Story = StoryObj<typeof LoadMoreRows>;

export const Default: Story = {};
