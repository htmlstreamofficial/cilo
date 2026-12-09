import type { Meta, StoryObj } from "@storybook/react-vite";

import { RegroupingSortTable } from "@/blocks/data-table/b-data-table-17";

const meta: Meta<typeof RegroupingSortTable> = {
  title: "Blocks/DataTable/RegroupingSortTable",
  component: RegroupingSortTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RegroupingSortTable>;

export const Default: Story = {};
