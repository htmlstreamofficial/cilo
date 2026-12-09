import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupSubtotalsTable } from "@/blocks/data-table/b-data-table-18";

const meta: Meta<typeof GroupSubtotalsTable> = {
  title: "Blocks/DataTable/GroupSubtotalsTable",
  component: GroupSubtotalsTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GroupSubtotalsTable>;

export const Default: Story = {};
