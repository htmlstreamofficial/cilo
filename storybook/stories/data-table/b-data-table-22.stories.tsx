import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeightKeepingFilterTable } from "@/blocks/data-table/b-data-table-22";

const meta: Meta<typeof HeightKeepingFilterTable> = {
  title: "Blocks/DataTable/HeightKeepingFilterTable",
  component: HeightKeepingFilterTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HeightKeepingFilterTable>;

export const Default: Story = {};
