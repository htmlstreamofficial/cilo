import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShareableViewTable } from "@/blocks/data-table/b-data-table-42";

const meta: Meta<typeof ShareableViewTable> = {
  title: "Blocks/DataTable/ShareableViewTable",
  component: ShareableViewTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ShareableViewTable>;

export const Default: Story = {};
