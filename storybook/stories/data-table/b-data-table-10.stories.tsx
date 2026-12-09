import type { Meta, StoryObj } from "@storybook/react-vite";

import { TableWithBadges } from "@/blocks/data-table/b-data-table-10";

const meta: Meta<typeof TableWithBadges> = {
  title: "Blocks/DataTable/TableWithBadges",
  component: TableWithBadges,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableWithBadges>;

export const Default: Story = {};
