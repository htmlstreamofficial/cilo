import type { Meta, StoryObj } from "@storybook/react-vite";

import { RowSelectionTable } from "@/blocks/data-table/b-data-table-5";

const meta: Meta<typeof RowSelectionTable> = {
  title: "Blocks/DataTable/RowSelectionTable",
  component: RowSelectionTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RowSelectionTable>;

export const Default: Story = {};
