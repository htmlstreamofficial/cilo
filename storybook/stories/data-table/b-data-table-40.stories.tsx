import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { ColumnLayoutTable } from "@/blocks/data-table/b-data-table-40";

const meta: Meta<typeof ColumnLayoutTable> = {
  title: "Blocks/DataTable/ColumnLayoutTable",
  component: ColumnLayoutTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ColumnLayoutTable>;

export const Default: Story = {};

// End on Carrier's resize handle takes the column to its widest, 360px.
export const CarrierAtWidest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = canvas.getByRole("separator", { name: "Resize Carrier" });
    handle.focus();
    await userEvent.keyboard("{End}");
  },
};
