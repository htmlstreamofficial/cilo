import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeMultipleMonthsCalendar } from "@/blocks/calendar/b-calendar-12";

const meta: Meta<typeof RangeMultipleMonthsCalendar> = {
  title: "Blocks/Calendar/RangeMultipleMonthsCalendar",
  component: RangeMultipleMonthsCalendar,
};

export default meta;
type Story = StoryObj<typeof RangeMultipleMonthsCalendar>;

export const Default: Story = {};
