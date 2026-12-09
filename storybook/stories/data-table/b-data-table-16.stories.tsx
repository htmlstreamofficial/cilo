import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedRowsTable } from "@/blocks/data-table/b-data-table-16";

const meta: Meta<typeof GroupedRowsTable> = {
  title: "Blocks/DataTable/GroupedRowsTable",
  component: GroupedRowsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GroupedRowsTable>;

export const Default: Story = {};
