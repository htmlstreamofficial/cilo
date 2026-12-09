import type { Meta, StoryObj } from "@storybook/react-vite";

import { PaginationIconsOnly } from "@/blocks/pagination/b-pagination-3";

const meta: Meta<typeof PaginationIconsOnly> = {
  title: "Blocks/Pagination/PaginationIconsOnly",
  component: PaginationIconsOnly,
};

export default meta;
type Story = StoryObj<typeof PaginationIconsOnly>;

export const Default: Story = {};
