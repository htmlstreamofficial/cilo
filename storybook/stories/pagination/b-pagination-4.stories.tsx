import type { Meta, StoryObj } from "@storybook/react-vite";

import { InPlacePagination } from "@/blocks/pagination/b-pagination-4";

const meta: Meta<typeof InPlacePagination> = {
  title: "Blocks/Pagination/InPlacePagination",
  component: InPlacePagination,
};

export default meta;
type Story = StoryObj<typeof InPlacePagination>;

export const Default: Story = {};
