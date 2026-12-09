import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColumnCalculationTable } from "@/blocks/data-table/b-data-table-27";

const meta: Meta<typeof ColumnCalculationTable> = {
  title: "Blocks/DataTable/ColumnCalculationTable",
  component: ColumnCalculationTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ColumnCalculationTable>;

export const Default: Story = {};
