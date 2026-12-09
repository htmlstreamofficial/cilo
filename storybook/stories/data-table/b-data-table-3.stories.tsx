import type { Meta, StoryObj } from "@storybook/react-vite";

import { SortableHeadersTable } from "@/blocks/data-table/b-data-table-3";

const meta: Meta<typeof SortableHeadersTable> = {
  title: "Blocks/DataTable/SortableHeadersTable",
  component: SortableHeadersTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SortableHeadersTable>;

export const Default: Story = {};
