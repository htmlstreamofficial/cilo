import type { Meta, StoryObj } from "@storybook/react-vite";

import { DraggableRowsTable } from "@/blocks/data-table/b-data-table-37";

const meta: Meta<typeof DraggableRowsTable> = {
  title: "Blocks/DataTable/DraggableRowsTable",
  component: DraggableRowsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DraggableRowsTable>;

export const Default: Story = {};
