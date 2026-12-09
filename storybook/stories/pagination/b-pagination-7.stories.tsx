import type { Meta, StoryObj } from "@storybook/react-vite";

import { CursorPagination } from "@/blocks/pagination/b-pagination-7";

const meta: Meta<typeof CursorPagination> = {
  title: "Blocks/Pagination/CursorPagination",
  component: CursorPagination,
};

export default meta;
type Story = StoryObj<typeof CursorPagination>;

export const Default: Story = {};
