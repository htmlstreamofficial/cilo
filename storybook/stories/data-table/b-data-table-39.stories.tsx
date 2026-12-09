import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineEditTable } from "@/blocks/data-table/b-data-table-39";

const meta: Meta<typeof InlineEditTable> = {
  title: "Blocks/DataTable/InlineEditTable",
  component: InlineEditTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineEditTable>;

export const Default: Story = {};
