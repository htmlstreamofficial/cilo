import type { Meta, StoryObj } from "@storybook/react-vite";

import { DeadlineCellTable } from "@/blocks/data-table/b-data-table-25";

const meta: Meta<typeof DeadlineCellTable> = {
  title: "Blocks/DataTable/DeadlineCellTable",
  component: DeadlineCellTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DeadlineCellTable>;

export const Default: Story = {};
