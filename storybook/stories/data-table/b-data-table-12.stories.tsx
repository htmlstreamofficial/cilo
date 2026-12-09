import type { Meta, StoryObj } from "@storybook/react-vite";

import { TableWithInput } from "@/blocks/data-table/b-data-table-12";

const meta: Meta<typeof TableWithInput> = {
  title: "Blocks/DataTable/TableWithInput",
  component: TableWithInput,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TableWithInput>;

export const Default: Story = {};
