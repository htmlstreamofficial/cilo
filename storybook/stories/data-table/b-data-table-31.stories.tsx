import type { Meta, StoryObj } from "@storybook/react-vite";

import { CrossPageSelectionTable } from "@/blocks/data-table/b-data-table-31";

const meta: Meta<typeof CrossPageSelectionTable> = {
  title: "Blocks/DataTable/CrossPageSelectionTable",
  component: CrossPageSelectionTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CrossPageSelectionTable>;

export const Default: Story = {};
