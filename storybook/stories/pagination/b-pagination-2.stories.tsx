import type { Meta, StoryObj } from "@storybook/react-vite";

import { PaginationSimple } from "@/blocks/pagination/b-pagination-2";

const meta: Meta<typeof PaginationSimple> = {
  title: "Blocks/Pagination/PaginationSimple",
  component: PaginationSimple,
};

export default meta;
type Story = StoryObj<typeof PaginationSimple>;

export const Default: Story = {};
