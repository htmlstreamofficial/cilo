import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollRegionTable } from "@/blocks/data-table/b-data-table-32";

const meta: Meta<typeof ScrollRegionTable> = {
  title: "Blocks/DataTable/ScrollRegionTable",
  component: ScrollRegionTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ScrollRegionTable>;

export const Default: Story = {};
