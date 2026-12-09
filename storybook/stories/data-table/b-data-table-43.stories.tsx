import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupByTable } from "@/blocks/data-table/b-data-table-43";

const meta: Meta<typeof GroupByTable> = {
  title: "Blocks/DataTable/GroupByTable",
  component: GroupByTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GroupByTable>;

export const Default: Story = {};

// Regions with their totals, each opening on its own toggle.
export const ByRegion: Story = { args: { defaultGrouping: ["region"] } };

// Reps nested inside their regions.
export const ByRegionAndRep: Story = {
  args: { defaultGrouping: ["region", "rep"] },
};
