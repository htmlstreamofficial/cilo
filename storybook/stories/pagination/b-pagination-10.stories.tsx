import type { Meta, StoryObj } from "@storybook/react-vite";

import { MirroredPagination } from "@/blocks/pagination/b-pagination-10";

const meta: Meta<typeof MirroredPagination> = {
  title: "Blocks/Pagination/MirroredPagination",
  component: MirroredPagination,
};

export default meta;
type Story = StoryObj<typeof MirroredPagination>;

export const Default: Story = {};
