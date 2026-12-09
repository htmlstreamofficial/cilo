import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColumnHeaderTable } from "@/blocks/data-table/b-data-table-13";

const meta: Meta<typeof ColumnHeaderTable> = {
  title: "Blocks/DataTable/ColumnHeaderTable",
  component: ColumnHeaderTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ColumnHeaderTable>;

export const Default: Story = {};
