import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarBookedDates } from "@/blocks/calendar/b-calendar-8";

const meta: Meta<typeof CalendarBookedDates> = {
  title: "Blocks/Calendar/CalendarBookedDates",
  component: CalendarBookedDates,
};

export default meta;
type Story = StoryObj<typeof CalendarBookedDates>;

export const Default: Story = {};
