import type { Meta, StoryObj } from "@storybook/react-vite";

import { PinnedIncidentsTable } from "@/blocks/data-table/b-data-table-45";

const meta: Meta<typeof PinnedIncidentsTable> = {
  title: "Blocks/DataTable/PinnedIncidentsTable",
  component: PinnedIncidentsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PinnedIncidentsTable>;

export const Default: Story = {};
