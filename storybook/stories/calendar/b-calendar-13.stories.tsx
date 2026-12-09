import type { Meta, StoryObj } from "@storybook/react-vite";

import { DataWindowRangeCalendar } from "@/blocks/calendar/b-calendar-13";

const meta: Meta<typeof DataWindowRangeCalendar> = {
  title: "Blocks/Calendar/DataWindowRangeCalendar",
  component: DataWindowRangeCalendar,
};

export default meta;
type Story = StoryObj<typeof DataWindowRangeCalendar>;

export const Default: Story = {};
