import type { Meta, StoryObj } from "@storybook/react-vite";

import { CalendarCustomDays } from "@/blocks/calendar/b-calendar-9";

const meta: Meta<typeof CalendarCustomDays> = {
  title: "Blocks/Calendar/CalendarCustomDays",
  component: CalendarCustomDays,
};

export default meta;
type Story = StoryObj<typeof CalendarCustomDays>;

export const Default: Story = {};
