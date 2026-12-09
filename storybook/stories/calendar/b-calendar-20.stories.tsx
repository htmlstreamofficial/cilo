import type { Meta, StoryObj } from "@storybook/react-vite";

import { TimeZoneCalendar } from "@/blocks/calendar/b-calendar-20";

const meta: Meta<typeof TimeZoneCalendar> = {
  title: "Blocks/Calendar/TimeZoneCalendar",
  component: TimeZoneCalendar,
};

export default meta;
type Story = StoryObj<typeof TimeZoneCalendar>;

export const Default: Story = {};
