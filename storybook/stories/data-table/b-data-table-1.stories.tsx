import type { Meta, StoryObj } from "@storybook/react-vite";

import { PaymentsDataTable } from "@/blocks/data-table/b-data-table-1";

const meta: Meta<typeof PaymentsDataTable> = {
  title: "Blocks/DataTable/PaymentsDataTable",
  component: PaymentsDataTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PaymentsDataTable>;

export const Default: Story = {};
