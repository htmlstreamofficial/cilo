import type { Meta, StoryObj } from "@storybook/react-vite";

import { FoldingColumnsTable } from "@/blocks/data-table/b-data-table-21";

const meta: Meta<typeof FoldingColumnsTable> = {
  title: "Blocks/DataTable/FoldingColumnsTable",
  component: FoldingColumnsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FoldingColumnsTable>;

export const Default: Story = {};
