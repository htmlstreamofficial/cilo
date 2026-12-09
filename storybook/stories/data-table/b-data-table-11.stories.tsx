import type { Meta, StoryObj } from "@storybook/react-vite";

import { TableWithSelect } from "@/blocks/data-table/b-data-table-11";

const meta: Meta<typeof TableWithSelect> = {
  title: "Blocks/DataTable/TableWithSelect",
  component: TableWithSelect,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableWithSelect>;

export const Default: Story = {};
