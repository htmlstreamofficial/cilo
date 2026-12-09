import type { Meta, StoryObj } from "@storybook/react-vite";

import { FocusHandoffPagination } from "@/blocks/pagination/b-pagination-5";

const meta: Meta<typeof FocusHandoffPagination> = {
  title: "Blocks/Pagination/FocusHandoffPagination",
  component: FocusHandoffPagination,
};

export default meta;
type Story = StoryObj<typeof FocusHandoffPagination>;

export const Default: Story = {};
