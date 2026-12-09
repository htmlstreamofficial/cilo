import type { Meta, StoryObj } from "@storybook/react-vite";

import { BulkActionsHeaderTable } from "@/blocks/data-table/b-data-table-19";

const meta: Meta<typeof BulkActionsHeaderTable> = {
  title: "Blocks/DataTable/BulkActionsHeaderTable",
  component: BulkActionsHeaderTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BulkActionsHeaderTable>;

export const Default: Story = {};
