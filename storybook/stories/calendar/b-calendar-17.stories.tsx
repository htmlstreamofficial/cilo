import type { Meta, StoryObj } from "@storybook/react-vite";

import { AsyncAvailabilityCalendar } from "@/blocks/calendar/b-calendar-17";

const meta: Meta<typeof AsyncAvailabilityCalendar> = {
  title: "Blocks/Calendar/AsyncAvailabilityCalendar",
  component: AsyncAvailabilityCalendar,
};

export default meta;
type Story = StoryObj<typeof AsyncAvailabilityCalendar>;

export const Default: Story = {};
