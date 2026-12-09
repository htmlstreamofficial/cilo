import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { ShiftRotaTable } from "@/blocks/data-table/b-data-table-46";

const meta: Meta<typeof ShiftRotaTable> = {
  title: "Blocks/DataTable/ShiftRotaTable",
  component: ShiftRotaTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ShiftRotaTable>;

export const Default: Story = {};

// Filtered to one person: every Day and Ward cell shrinks to its own row.
export const OnePerson: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByPlaceholderText("Filter people..."),
      "Amara",
    );
  },
};
