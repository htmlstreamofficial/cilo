import type { Meta, StoryObj } from "@storybook/react-vite";

import { CellSelectionTable } from "@/blocks/data-table/b-data-table-38";

const meta: Meta<typeof CellSelectionTable> = {
  title: "Blocks/DataTable/CellSelectionTable",
  component: CellSelectionTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CellSelectionTable>;

export const Default: Story = {};
