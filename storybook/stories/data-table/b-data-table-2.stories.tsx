import type { Meta, StoryObj } from "@storybook/react-vite";

import { TableWithFooter } from "@/blocks/data-table/b-data-table-2";

const meta: Meta<typeof TableWithFooter> = {
  title: "Blocks/DataTable/TableWithFooter",
  component: TableWithFooter,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableWithFooter>;

export const Default: Story = {};
