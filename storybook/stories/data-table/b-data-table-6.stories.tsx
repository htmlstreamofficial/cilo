import type { Meta, StoryObj } from "@storybook/react-vite";

import { RowActionsTable } from "@/blocks/data-table/b-data-table-6";

const meta: Meta<typeof RowActionsTable> = {
  title: "Blocks/DataTable/RowActionsTable",
  component: RowActionsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RowActionsTable>;

export const Default: Story = {};
