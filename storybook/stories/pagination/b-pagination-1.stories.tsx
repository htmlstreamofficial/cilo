import type { Meta, StoryObj } from "@storybook/react-vite";

import { PaginationDemo } from "@/blocks/pagination/b-pagination-1";

const meta: Meta<typeof PaginationDemo> = {
  title: "Blocks/Pagination/PaginationDemo",
  component: PaginationDemo,
};

export default meta;
type Story = StoryObj<typeof PaginationDemo>;

export const Default: Story = {};
