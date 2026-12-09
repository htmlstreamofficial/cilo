import type { Meta, StoryObj } from "@storybook/react-vite";

import { PartialBulkOutcomeTable } from "@/blocks/data-table/b-data-table-33";

const meta: Meta<typeof PartialBulkOutcomeTable> = {
  title: "Blocks/DataTable/PartialBulkOutcomeTable",
  component: PartialBulkOutcomeTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PartialBulkOutcomeTable>;

export const Default: Story = {};
