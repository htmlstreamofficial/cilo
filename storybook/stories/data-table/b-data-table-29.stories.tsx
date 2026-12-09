import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterScopedSelectionTable } from "@/blocks/data-table/b-data-table-29";

const meta: Meta<typeof FilterScopedSelectionTable> = {
  title: "Blocks/DataTable/FilterScopedSelectionTable",
  component: FilterScopedSelectionTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FilterScopedSelectionTable>;

export const Default: Story = {};
