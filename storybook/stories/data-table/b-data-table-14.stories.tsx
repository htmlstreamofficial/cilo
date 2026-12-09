import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusTabsTable } from "@/blocks/data-table/b-data-table-14";

const meta: Meta<typeof StatusTabsTable> = {
  title: "Blocks/DataTable/StatusTabsTable",
  component: StatusTabsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StatusTabsTable>;

export const Default: Story = {};
