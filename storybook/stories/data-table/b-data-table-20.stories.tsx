import type { Meta, StoryObj } from "@storybook/react-vite";

import { StagedPriceChangeTable } from "@/blocks/data-table/b-data-table-20";

const meta: Meta<typeof StagedPriceChangeTable> = {
  title: "Blocks/DataTable/StagedPriceChangeTable",
  component: StagedPriceChangeTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StagedPriceChangeTable>;

export const Default: Story = {};
