import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilteringTable } from "@/blocks/data-table/b-data-table-4";

const meta: Meta<typeof FilteringTable> = {
  title: "Blocks/DataTable/FilteringTable",
  component: FilteringTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FilteringTable>;

export const Default: Story = {};
