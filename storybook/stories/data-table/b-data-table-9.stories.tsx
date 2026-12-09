import type { Meta, StoryObj } from "@storybook/react-vite";

import { BasicTable } from "@/blocks/data-table/b-data-table-9";

const meta: Meta<typeof BasicTable> = {
  title: "Blocks/DataTable/BasicTable",
  component: BasicTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BasicTable>;

export const Default: Story = {};
