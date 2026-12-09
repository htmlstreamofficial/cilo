import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColumnReorderTable } from "@/blocks/data-table/b-data-table-26";

const meta: Meta<typeof ColumnReorderTable> = {
  title: "Blocks/DataTable/ColumnReorderTable",
  component: ColumnReorderTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ColumnReorderTable>;

export const Default: Story = {};
