import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarWeekNumbers } from "@/blocks/calendar/b-calendar-10";

const meta: Meta<typeof CalendarWeekNumbers> = {
  title: "Blocks/Calendar/CalendarWeekNumbers",
  component: CalendarWeekNumbers,
};

export default meta;
type Story = StoryObj<typeof CalendarWeekNumbers>;

export const Default: Story = {};
