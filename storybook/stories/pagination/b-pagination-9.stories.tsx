import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompactPagination } from "@/blocks/pagination/b-pagination-9";

const meta: Meta<typeof CompactPagination> = {
  title: "Blocks/Pagination/CompactPagination",
  component: CompactPagination,
};

export default meta;
type Story = StoryObj<typeof CompactPagination>;

export const Default: Story = {};
