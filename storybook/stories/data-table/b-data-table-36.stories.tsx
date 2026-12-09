import type { Meta, StoryObj } from "@storybook/react-vite";

import { RequestLogTable } from "@/blocks/data-table/b-data-table-36";

const meta: Meta<typeof RequestLogTable> = {
  title: "Blocks/DataTable/RequestLogTable",
  component: RequestLogTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RequestLogTable>;

export const Default: Story = {};
