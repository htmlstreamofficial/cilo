import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderLinesTable } from "@/blocks/data-table/b-data-table-47";

const meta: Meta<typeof OrderLinesTable> = {
  title: "Blocks/DataTable/OrderLinesTable",
  component: OrderLinesTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OrderLinesTable>;

export const Default: Story = {};
