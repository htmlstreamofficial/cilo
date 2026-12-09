import type { Meta, StoryObj } from "@storybook/react-vite";

import { PaginatedTable } from "@/blocks/data-table/b-data-table-7";

const meta: Meta<typeof PaginatedTable> = {
  title: "Blocks/DataTable/PaginatedTable",
  component: PaginatedTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PaginatedTable>;

export const Default: Story = {};
