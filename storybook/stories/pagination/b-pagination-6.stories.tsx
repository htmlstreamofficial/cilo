import type { Meta, StoryObj } from "@storybook/react-vite";

import { WindowedPagination } from "@/blocks/pagination/b-pagination-6";

const meta: Meta<typeof WindowedPagination> = {
  title: "Blocks/Pagination/WindowedPagination",
  component: WindowedPagination,
};

export default meta;
type Story = StoryObj<typeof WindowedPagination>;

export const Default: Story = {};
