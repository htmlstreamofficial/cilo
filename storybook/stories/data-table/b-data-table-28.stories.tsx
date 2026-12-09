import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrendCellTable } from "@/blocks/data-table/b-data-table-28";

const meta: Meta<typeof TrendCellTable> = {
  title: "Blocks/DataTable/TrendCellTable",
  component: TrendCellTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TrendCellTable>;

export const Default: Story = {};
