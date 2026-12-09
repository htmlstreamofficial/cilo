import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageJumpPagination } from "@/blocks/pagination/b-pagination-8";

const meta: Meta<typeof PageJumpPagination> = {
  title: "Blocks/Pagination/PageJumpPagination",
  component: PageJumpPagination,
};

export default meta;
type Story = StoryObj<typeof PageJumpPagination>;

export const Default: Story = {};
