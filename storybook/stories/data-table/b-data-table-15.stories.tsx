import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExpandableRowsTable } from "@/blocks/data-table/b-data-table-15";

const meta: Meta<typeof ExpandableRowsTable> = {
  title: "Blocks/DataTable/ExpandableRowsTable",
  component: ExpandableRowsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ExpandableRowsTable>;

export const Default: Story = {};
