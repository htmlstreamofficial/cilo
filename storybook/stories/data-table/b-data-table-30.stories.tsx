import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadRefreshRetryTable } from "@/blocks/data-table/b-data-table-30";

const meta: Meta<typeof LoadRefreshRetryTable> = {
  title: "Blocks/DataTable/LoadRefreshRetryTable",
  component: LoadRefreshRetryTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LoadRefreshRetryTable>;

export const Default: Story = {};
