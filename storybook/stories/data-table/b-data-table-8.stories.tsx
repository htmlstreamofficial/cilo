import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColumnVisibilityTable } from "@/blocks/data-table/b-data-table-8";

const meta: Meta<typeof ColumnVisibilityTable> = {
  title: "Blocks/DataTable/ColumnVisibilityTable",
  component: ColumnVisibilityTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ColumnVisibilityTable>;

export const Default: Story = {};
