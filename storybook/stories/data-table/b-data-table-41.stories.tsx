import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { ProgrammeFiltersTable } from "@/blocks/data-table/b-data-table-41";

const meta: Meta<typeof ProgrammeFiltersTable> = {
  title: "Blocks/DataTable/ProgrammeFiltersTable",
  component: ProgrammeFiltersTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProgrammeFiltersTable>;

export const Default: Story = {};

// 19 and 20 Nov picked: the Day filter writes its range day first, as the Day column does.
export const DayRangePicked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^Day/ }));
    const body = within(canvasElement.ownerDocument.body);
    for (const date of [19, 20]) {
      const [day] = await body.findAllByRole("button", {
        name: new RegExp(`November ${date}th, 2026`),
      });
      await userEvent.click(day!);
    }
    await userEvent.keyboard("{Escape}");
  },
};
