import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineMeasureBarTable } from "@/blocks/data-table/b-data-table-23";

const meta: Meta<typeof InlineMeasureBarTable> = {
  title: "Blocks/DataTable/InlineMeasureBarTable",
  component: InlineMeasureBarTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineMeasureBarTable>;

export const Default: Story = {};
