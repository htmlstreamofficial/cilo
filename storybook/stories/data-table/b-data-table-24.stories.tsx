import type { Meta, StoryObj } from "@storybook/react-vite";

import { DivergingBarTable } from "@/blocks/data-table/b-data-table-24";

const meta: Meta<typeof DivergingBarTable> = {
  title: "Blocks/DataTable/DivergingBarTable",
  component: DivergingBarTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DivergingBarTable>;

export const Default: Story = {};
